import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

type Stage = "Received" | "Awaiting sampling" | "Sample taken" | "Stored" | "Picked" | "Dispatched";
type Tab = "Record" | "Monitor" | "Dashboard" | "SAP";
type Role = "Operator" | "Supervisor" | "Manager";
type IssueCategory = "Damaged packaging" | "Missing/unreadable label" | "Temperature concern" | "Documentation mismatch" | "Other";
type SyncStatus = "sent" | "sending" | "failed";
type EventKind = "stage" | "issue" | "resolution";

type ActivityEvent = {
  id: string;
  kind: EventKind;
  stage?: Stage;
  issueId?: string;
  category?: IssueCategory;
  description?: string;
  note?: string;
  time: string;
  role: Role;
  syncStatus: SyncStatus;
};

type Shipment = {
  id: string;
  product: string;
  temperature?: string;
  events: ActivityEvent[];
};

const stages: Stage[] = ["Received", "Awaiting sampling", "Sample taken", "Stored", "Picked", "Dispatched"];
const issueCategories: IssueCategory[] = ["Damaged packaging", "Missing/unreadable label", "Temperature concern", "Documentation mismatch", "Other"];
const icons: Record<Stage, string> = {
  Received: "🚚",
  "Awaiting sampling": "🧪",
  "Sample taken": "🔬",
  Stored: "📦",
  Picked: "🛒",
  Dispatched: "✅"
};
const roleColor: Record<Role, string> = { Operator: "blue", Supervisor: "teal", Manager: "pink" };
const nowMinus = (hours: number, days = 0) => new Date(Date.now() - hours * 3600000 - days * 86400000).toISOString();
const event = (id: string, stage: Stage, hours: number, days = 0): ActivityEvent => ({
  id, kind: "stage", stage, time: nowMinus(hours, days), role: "Operator", syncStatus: "sent"
});

const seed: Shipment[] = [
  { id: "SHP-1040", product: "Product A · vials", temperature: "2–8 °C", events: [event("1040-1", "Received", 1), event("1040-2", "Awaiting sampling", 0.5)] },
  { id: "SHP-1041", product: "Product B · cartons", events: [event("1041-1", "Received", 7), event("1041-2", "Awaiting sampling", 6)] },
  { id: "SHP-1042", product: "Product C · vials", temperature: "2–8 °C", events: [event("1042-1", "Received", 32, 2), event("1042-2", "Awaiting sampling", 2)] },
  { id: "SHP-1043", product: "Product D · syringes", events: [event("1043-1", "Received", 30, 2), event("1043-2", "Awaiting sampling", 22, 1), event("1043-3", "Sample taken", 1)] },
  { id: "SHP-1044", product: "Product E · packs", events: [event("1044-1", "Received", 56, 3), event("1044-2", "Awaiting sampling", 48, 2), event("1044-3", "Sample taken", 30, 2), event("1044-4", "Stored", 3)] },
  { id: "SHP-1045", product: "Product F · vials", temperature: "2–8 °C", events: [event("1045-1", "Received", 80, 4), event("1045-2", "Awaiting sampling", 72, 3), event("1045-3", "Sample taken", 60, 2), event("1045-4", "Stored", 45, 1), event("1045-5", "Picked", 1)] },
  { id: "SHP-1046", product: "Product G · cartons", events: [event("1046-1", "Received", 120, 6), event("1046-2", "Awaiting sampling", 112, 5), event("1046-3", "Sample taken", 96, 4), event("1046-4", "Stored", 72, 3), event("1046-5", "Picked", 48, 2), event("1046-6", "Dispatched", 24, 1)] },
  { id: "SHP-1047", product: "Product H · vials", temperature: "2–8 °C", events: [event("1047-1", "Received", 5)] }
];

const makeId = (prefix: string) => prefix + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
const latestStage = (shipment: Shipment): Stage => {
  const stagesSeen = shipment.events.filter(e => e.kind === "stage" && e.stage);
  return stagesSeen.length ? stagesSeen[stagesSeen.length - 1].stage! : "Received";
};
const lastStageEvent = (shipment: Shipment) => [...shipment.events].reverse().find(e => e.kind === "stage");
const waitingHours = (shipment: Shipment) => {
  const last = lastStageEvent(shipment);
  return last ? Math.max(0, (Date.now() - new Date(last.time).getTime()) / 3600000) : 0;
};
const areaFor = (stage: Stage) => stage === "Stored" ? "Storage" : ["Picked", "Dispatched"].includes(stage) ? "Outbound" : "Inbound";
const isDelayed = (shipment: Shipment) => latestStage(shipment) !== "Dispatched" && waitingHours(shipment) > 4;
const openIssues = (shipment: Shipment) => shipment.events.filter(e => e.kind === "issue" && e.issueId).filter(issue => !shipment.events.some(e => e.kind === "resolution" && e.issueId === issue.issueId));
const isToday = (iso: string) => {
  const d = new Date(iso);
  const n = new Date();
  return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
};
const nextStage = (stage: Stage) => stages[Math.min(stages.indexOf(stage) + 1, stages.length - 1)];
const areaLabel = (count: number, capacity: number) => count / capacity >= 0.9 ? "Congested" : count / capacity >= 0.75 ? "Nearly full" : "Normal";
const syncLabel = (status: SyncStatus) => status === "sent" ? "Sent to SAP" : status === "sending" ? "Sending…" : "Not sent · Retry";

function App() {
  const [data, setData] = useState<Shipment[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("trackit-functional-v3") || "null");
      return Array.isArray(saved) && saved[0]?.events ? saved : seed;
    } catch { return seed; }
  });
  const [tab, setTab] = useState<Tab>("Record");
  const [role, setRole] = useState<Role>("Operator");
  const [selectedId, setSelectedId] = useState("SHP-1042");
  const [selectedStage, setSelectedStage] = useState<Stage>("Sample taken");
  const [offline, setOffline] = useState(false);
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<Stage | "All">("All");
  const [delayedOnly, setDelayedOnly] = useState(false);
  const [issuesOnly, setIssuesOnly] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [issueCategory, setIssueCategory] = useState<IssueCategory>("Damaged packaging");
  const [issueDescription, setIssueDescription] = useState("");
  const [resolveNote, setResolveNote] = useState("");
  const [period, setPeriod] = useState<"Today" | "7 days">("7 days");
  const [scanState, setScanState] = useState<"idle" | "scanning">("idle");
  const roleHome: Record<Role, Tab> = { Operator: "Record", Supervisor: "Monitor", Manager: "Dashboard" };

  const current = data.find(s => s.id === selectedId) || data[0];
  useEffect(() => localStorage.setItem("trackit-functional-v3", JSON.stringify(data)), [data]);
  useEffect(() => { if (current) setSelectedStage(nextStage(latestStage(current))); }, [selectedId]);
  useEffect(() => { setTab(roleHome[role]); }, [role]);
  useEffect(() => { const timer = window.setInterval(() => setData(xs => [...xs]), 60000); return () => window.clearInterval(timer); }, []);
  const flash = (text: string) => { setMessage(text); window.setTimeout(() => setMessage(""), 2800); };
  const updateShipment = (id: string, updater: (s: Shipment) => Shipment) => setData(xs => xs.map(s => s.id === id ? updater(s) : s));
  const addEvent = (shipmentId: string, next: Omit<ActivityEvent, "id" | "time" | "role" | "syncStatus">) => {
    const syncStatus: SyncStatus = offline ? "failed" : "sending";
    const createdId = makeId(next.kind);
    const created: ActivityEvent = { ...next, id: createdId, time: new Date().toISOString(), role, syncStatus };
    updateShipment(shipmentId, s => ({ ...s, events: [...s.events, created] }));
    if (!offline) window.setTimeout(() => updateShipment(shipmentId, s => ({ ...s, events: s.events.map(e => e.id === createdId ? { ...e, syncStatus: "sent" } : e) })), 1000);
    return createdId;
  };
  const saveStage = () => {
    if (!current) return;
    const currentIndex = stages.indexOf(latestStage(current));
    const chosenIndex = stages.indexOf(selectedStage);
    if (latestStage(current) === "Dispatched") return flash("Dispatched shipments are complete and cannot be recorded.");
    if (selectedStage === latestStage(current) && !window.confirm("This records the same stage again. Save anyway?")) return;
    if (chosenIndex !== currentIndex + 1 && !window.confirm("This skips or moves backward in the process. Save anyway?")) return;
    addEvent(current.id, { kind: "stage", stage: selectedStage });
    flash(offline ? "Activity saved locally · Not sent to SAP" : "Activity recorded · Sending to SAP…");
  };
  const reportIssue = () => {
    if (issueCategory === "Other" && !issueDescription.trim()) return flash("Please describe the issue.");
    const issueId = makeId("issue");
    addEvent(current.id, { kind: "issue", issueId, category: issueCategory, description: issueDescription.trim() || issueCategory });
    setIssueDescription("");
    flash(offline ? "Issue saved locally · Not sent to SAP" : "Issue reported · visible on Monitor");
  };
  const resolveIssue = (shipmentId: string, issueId: string, note: string) => {
    if (!note.trim()) return flash("Add a short follow-up note before resolving.");
    addEvent(shipmentId, { kind: "resolution", issueId, note: note.trim() });
    setResolveNote("");
    flash(offline ? "Resolution saved locally · Not sent to SAP" : "Issue resolved · note recorded");
  };
  const reset = () => { setData(seed); localStorage.removeItem("trackit-functional-v3"); setSelectedId("SHP-1042"); flash("Demo data reset"); };
  const simulateScan = () => {
    setScanState("scanning");
    window.setTimeout(() => { setScanState("idle"); setSelectedId("SHP-1042"); flash("Shipment identified · Scanned SHP-1042"); }, 650);
  };
  const retry = (shipmentId: string, eventId: string) => {
    if (offline) return flash("SAP is offline · item remains Not sent");
    updateShipment(shipmentId, s => ({ ...s, events: s.events.map(e => e.id === eventId ? { ...e, syncStatus: "sending" } : e) }));
    window.setTimeout(() => updateShipment(shipmentId, s => ({ ...s, events: s.events.map(e => e.id === eventId ? { ...e, syncStatus: "sent" } : e) })), 1000);
    flash("Retry started · Sending to SAP…");
  };
  const retryAll = () => {
    if (offline) return flash("SAP is offline · failed items remain Not sent");
    data.forEach(s => s.events.filter(e => e.syncStatus === "failed").forEach(e => retry(s.id, e.id)));
  };

  const monitorList = data.filter(s => {
    const matchesSearch = s.id.toLowerCase().includes(query.toLowerCase()) || s.product.toLowerCase().includes(query.toLowerCase());
    return matchesSearch && (stageFilter === "All" || latestStage(s) === stageFilter) && (!delayedOnly || isDelayed(s)) && (!issuesOnly || openIssues(s).length > 0);
  });
  const selectedDetail = detailId ? data.find(s => s.id === detailId) : null;
  const allEvents = data.flatMap(s => s.events);
  const visibleEvents = allEvents.filter(e => period === "Today" ? isToday(e.time) : Date.now() - new Date(e.time).getTime() <= 7 * 86400000);
  const delayedCount = data.filter(isDelayed).length;
  const openIssueCount = data.reduce((sum, s) => sum + openIssues(s).length, 0);
  const inboundCount = data.filter(s => areaFor(latestStage(s)) === "Inbound").length;
  const outboundCount = data.filter(s => areaFor(latestStage(s)) === "Outbound").length;

  return <div className={"app role-" + roleColor[role]}>
    <header>
      <div className="brand-mark" aria-label="TrackIt logo">◉</div>
      <div className="brand"><b>TrackIt</b><small>Warehouse visibility</small></div>
      <span className="pill">Prototype · fictional data</span>
      <span className="role-label">{role}</span>
      <select value={role} onChange={e => setRole(e.currentTarget.value as Role)} aria-label="Current role">
        <option>Operator</option><option>Supervisor</option><option>Manager</option>
      </select>
      <button className="text-button" onClick={reset}>Reset</button>
    </header>
    <main>
      {message && <div className="toast" role="status">{message}</div>}
      {detailId && selectedDetail
        ? <Detail shipment={selectedDetail} onBack={() => setDetailId(null)} onResolve={resolveIssue} resolveNote={resolveNote} setResolveNote={setResolveNote} />
        : tab === "Record"
          ? <Record current={current} data={data} selectedId={selectedId} setSelectedId={setSelectedId} selectedStage={selectedStage} setSelectedStage={setSelectedStage} save={saveStage} report={reportIssue} category={issueCategory} setCategory={setIssueCategory} description={issueDescription} setDescription={setIssueDescription} scan={simulateScan} scanState={scanState} />
          : tab === "Monitor"
            ? <Monitor data={monitorList} query={query} setQuery={setQuery} stageFilter={stageFilter} setStageFilter={setStageFilter} delayedOnly={delayedOnly} setDelayedOnly={setDelayedOnly} issuesOnly={issuesOnly} setIssuesOnly={setIssuesOnly} onOpen={setDetailId} onResolve={resolveIssue} />
            : tab === "Dashboard"
              ? <Dashboard data={data} period={period} setPeriod={setPeriod} visibleEvents={visibleEvents} delayedCount={delayedCount} openIssueCount={openIssueCount} />
              : <SAP data={data} offline={offline} setOffline={setOffline} retry={retry} retryAll={retryAll} />
      }
    </main>
    <nav>{(["Record", "Monitor", "Dashboard", "SAP"] as Tab[]).map(x => <button className={tab === x && !detailId ? "active" : ""} onClick={() => { setDetailId(null); setTab(x); }} key={x}>{x === "Record" ? "📝" : x === "Monitor" ? "👁" : x === "Dashboard" ? "📊" : "🔗"}<span>{x}</span></button>)}</nav>
    <footer>Simulated SAP · no real connection · operational estimates only</footer>
  </div>;
}

type RecordProps = { current: Shipment; data: Shipment[]; selectedId: string; setSelectedId: (v: string) => void; selectedStage: Stage; setSelectedStage: (v: Stage) => void; save: () => void; report: () => void; category: IssueCategory; setCategory: (v: IssueCategory) => void; description: string; setDescription: (v: string) => void; scan: () => void; scanState: "idle" | "scanning" };
function Record(p: RecordProps) {
  const currentStage = latestStage(p.current);
  return <><div className="eyebrow">Operator workspace · {new Date().toLocaleDateString()}</div><h1>Record activity</h1><p>Capture the next operational step for a fictional shipment.</p>
    <section className="card">
      <label>Shipment<select value={p.selectedId} onChange={e => p.setSelectedId(e.target.value)}>{p.data.map(s => <option key={s.id}>{s.id}</option>)}</select></label>
      <div className="shipment-hero"><div className="shipment-icon">{icons[currentStage]}</div><div><b>{p.current.id}</b><span>{p.current.product} {p.current.temperature && <label className="cold-badge">🌡 {p.current.temperature}</label>}</span><em>{currentStage} · waiting {waitingHours(p.current).toFixed(1)} h</em></div></div>
      <button className={"secondary scan-button " + (p.scanState === "scanning" ? "is-scanning" : "")} onClick={p.scan}>{p.scanState === "scanning" ? "⟳ Scanning…" : "▣ Simulate scan shipment"}</button>
      <h3>Choose next stage</h3><div className="progress">{stages.map(s => <i className={stages.indexOf(s) <= stages.indexOf(currentStage) ? "done" : ""} key={s} />)}</div>
      <div className="stages">{stages.map(s => <button key={s} className={s === p.selectedStage ? "chosen" : ""} onClick={() => p.setSelectedStage(s)} disabled={currentStage === "Dispatched"}><span>{icons[s]}</span>{s}{s === nextStage(currentStage) && <small>Suggested next</small>}</button>)}</div>
      <button className="primary" onClick={p.save}>Save activity</button>
      <div className="issue-form"><h3>Report an issue</h3><div className="chips">{issueCategories.map(c => <button className={p.category === c ? "chip selected" : "chip"} key={c} onClick={() => p.setCategory(c)}>{c}</button>)}</div><textarea placeholder={p.category === "Other" ? "Please describe the issue." : "Optional description"} value={p.description} onChange={e => p.setDescription(e.target.value)} /><button className="secondary" onClick={p.report}>Report issue</button></div>
    </section></>;
}

function Metric({ n, t, icon }: { n: string | number; t: string; icon?: string }) { return <div className="metric"><span className="metric-icon">{icon}</span><strong>{n}</strong><span>{t}</span></div>; }
type MonitorProps = { data: Shipment[]; query: string; setQuery: (v: string) => void; stageFilter: Stage | "All"; setStageFilter: (v: Stage | "All") => void; delayedOnly: boolean; setDelayedOnly: (v: boolean) => void; issuesOnly: boolean; setIssuesOnly: (v: boolean) => void; onOpen: (id: string) => void; onResolve: (shipmentId: string, issueId: string, note: string) => void };
function Monitor(p: MonitorProps) {
  const inbound = p.data.filter(s => areaFor(latestStage(s)) === "Inbound").length;
  const outbound = p.data.filter(s => areaFor(latestStage(s)) === "Outbound").length;
  return <><div className="eyebrow">Supervisor workspace · live operational view</div><h1>Monitor shipments</h1><p>Find delays, resolve issues and watch warehouse congestion.</p>
    <div className="metrics"><Metric n={p.data.filter(isDelayed).length} t="Delayed after 4 h" icon="⏱" /><Metric n={p.data.reduce((n, s) => n + openIssues(s).length, 0)} t="Open issues" icon="⚠" /><Metric n={inbound + "/12"} t="Inbound fill" icon="↓" /><Metric n={outbound + "/10"} t="Outbound fill" icon="↑" /></div>
    <div className="zone-grid"><Zone name="Inbound" count={inbound} capacity={12} /><Zone name="Storage" count={p.data.filter(s => areaFor(latestStage(s)) === "Storage").length} capacity={12} /><Zone name="Outbound" count={outbound} capacity={10} /></div>
    <section className="card filters"><input className="search" placeholder="Search shipment or product" value={p.query} onChange={e => p.setQuery(e.target.value)} /><div className="filter-row"><select value={p.stageFilter} onChange={e => p.setStageFilter(e.target.value as Stage | "All")}><option>All</option>{stages.map(s => <option key={s}>{s}</option>)}</select><label><input type="checkbox" checked={p.delayedOnly} onChange={e => p.setDelayedOnly(e.target.checked)} /> Delayed only</label><label><input type="checkbox" checked={p.issuesOnly} onChange={e => p.setIssuesOnly(e.target.checked)} /> Issues only</label></div></section>
    <section className="card">{p.data.length === 0 ? <div className="empty">🔎<b>No shipments match these filters</b><button className="secondary" onClick={() => { p.setQuery(""); p.setStageFilter("All"); p.setDelayedOnly(false); p.setIssuesOnly(false); }}>Clear filters</button></div> : p.data.map(s => <ShipmentRow key={s.id} shipment={s} onOpen={p.onOpen} />)}</section>
  </>;
}
function Zone({ name, count, capacity }: { name: string; count: number; capacity: number }) { const pct = Math.min(100, count / capacity * 100); return <section className="zone card"><b>{name} zone</b><strong>{count}/{capacity}</strong><div className="fill"><i className={areaLabel(count, capacity).toLowerCase().replace(" ", "-")} style={{ width: pct + "%" }} /></div><small>{areaLabel(count, capacity)}</small></section>; }
function ShipmentRow({ shipment, onOpen }: { shipment: Shipment; onOpen: (id: string) => void }) { const stage = latestStage(shipment); const stageIndex = stages.indexOf(stage); return <button className="shipment-row" onClick={() => onOpen(shipment.id)}><div className="shipment-title"><span className="row-icon">{icons[stage]}</span><span><b>{shipment.id}</b><small>{shipment.product}{shipment.temperature && <label className="cold-badge">🌡 {shipment.temperature}</label>}</small><span className="stage-progress" aria-label={stage + " progress"}>{stages.map((_, i) => <i className={i <= stageIndex ? "done" : ""} key={i} />)}</span></span></div><div className="row-stage"><span>{icons[stage]} {stage}</span><small>{waitingHours(shipment).toFixed(1)} h waiting</small></div><div className="row-badges">{isDelayed(shipment) && <label className="badge warning">Delayed</label>}{openIssues(shipment).length > 0 && <label className="badge danger">Issue</label>}<label className="badge">{syncLabel(shipment.events[shipment.events.length - 1].syncStatus)}</label></div></button>; }

function Detail({ shipment, onBack, onResolve, resolveNote, setResolveNote }: { shipment: Shipment; onBack: () => void; onResolve: (shipmentId: string, issueId: string, note: string) => void; resolveNote: string; setResolveNote: (v: string) => void }) {
  const issues = shipment.events.filter(e => e.kind === "issue");
  return <><button className="back-button" onClick={onBack}>← Back to Monitor</button><div className="eyebrow">Shipment detail</div><h1>{shipment.id}</h1><p>{shipment.product} {shipment.temperature && "· " + shipment.temperature}</p>
    <div className="metrics"><Metric n={latestStage(shipment)} t="Current stage" icon={icons[latestStage(shipment)]} /><Metric n={waitingHours(shipment).toFixed(1) + " h"} t="Waiting time" icon="⏱" /><Metric n={openIssues(shipment).length} t="Open issues" icon="⚠" /></div>
    <section className="card"><h3>Activity history</h3><div className="timeline">{[...shipment.events].reverse().map(e => <div className="timeline-item" key={e.id}><span className="timeline-dot">{e.kind === "stage" ? icons[e.stage!] : e.kind === "issue" ? "⚠" : "✓"}</span><div><b>{e.kind === "stage" ? e.stage : e.kind === "issue" ? "Issue: " + e.category : "Issue resolved"}</b><small>{new Date(e.time).toLocaleString()} · {e.role} · {syncLabel(e.syncStatus)}</small>{e.description && <p>{e.description}</p>}{e.note && <p>Note: {e.note}</p>}</div></div>)}</div></section>
    <section className="card"><h3>Issues</h3>{issues.length === 0 && <div className="empty">✓ No issues reported for this shipment.</div>}{issues.map(issue => { const resolved = !openIssues(shipment).some(x => x.issueId === issue.issueId); return <div className="issue-item" key={issue.id}><div><b>{issue.category}</b><small>{resolved ? "Resolved" : "Open"} · {issue.description}</small></div>{!resolved && <><textarea placeholder="Short follow-up note" value={resolveNote} onChange={e => setResolveNote(e.target.value)} /><button className="primary small" onClick={() => onResolve(shipment.id, issue.issueId!, resolveNote)}>Mark as resolved</button></>}</div>; })}</section>
  </>;
}

function Dashboard({ data, period, setPeriod, visibleEvents, delayedCount, openIssueCount }: { data: Shipment[]; period: "Today" | "7 days"; setPeriod: (v: "Today" | "7 days") => void; visibleEvents: ActivityEvent[]; delayedCount: number; openIssueCount: number }) {
  const stageAverages = stages.map(stage => { const events = data.flatMap(s => s.events).filter(e => e.stage === stage); return { stage, value: events.length ? events.reduce((n, e) => n + (Date.now() - new Date(e.time).getTime()) / 3600000, 0) / events.length : 0 }; });
  const max = Math.max(...stageAverages.map(x => x.value), 1);
  const issueCounts = issueCategories.map(category => ({ category, value: data.flatMap(s => s.events).filter(e => e.category === category).length }));
  const trend = Array.from({ length: 7 }, (_, i) => data.flatMap(s => s.events).filter(e => { const age = Math.floor((Date.now() - new Date(e.time).getTime()) / 86400000); return age === 6 - i; }).length);
  const highest = [...stageAverages].sort((a, b) => b.value - a.value)[0];
  return <><div className="eyebrow">Manager workspace · operational estimates</div><h1>Operations dashboard</h1><p>Data changes as the shared demo flow changes.</p><div className="period-toggle">{(["Today", "7 days"] as const).map(x => <button className={period === x ? "selected" : ""} onClick={() => setPeriod(x)} key={x}>{x}</button>)}</div><div className="metrics"><Metric n={visibleEvents.length} t={"Activities · " + period} icon="✦" /><Metric n={delayedCount} t="Delayed after 4 h" icon="⏱" /><Metric n={openIssueCount} t="Open issues" icon="⚠" /><Metric n={data.length} t="Shipments" icon="▣" /></div>
    <div className="charts"><Chart title="7-day activity trend" values={trend} labels={["-6d", "-5d", "-4d", "-3d", "-2d", "-1d", "Today"]} color="blue" /><Chart title="Average waiting hours by stage" values={stageAverages.map(x => x.value)} labels={stageAverages.map(x => icons[x.stage])} color="teal" /><Chart title="Issues by category" values={issueCounts.map(x => x.value)} labels={issueCounts.map(x => x.category.slice(0, 8))} color="pink" /></div><section className="insight">💡 Insight: {highest.value ? highest.stage + " currently has the longest average wait (" + highest.value.toFixed(1) + " h)." : "No activity data is available for this period."}</section><p className="footnote">Operational estimates from fictional data. Not validated metrics.</p></>;
}
function Chart({ title, values, labels, color }: { title: string; values: number[]; labels: string[]; color: string }) { const max = Math.max(...values, 1); return <section className="card chart"><b>{title}</b><div className="chart-bars">{values.map((v, i) => <div className="bar-wrap" key={i}><i className={color} style={{ height: Math.max(6, v / max * 100) + "%" }} title={String(v)} /><small>{labels[i]}</small></div>)}</div></section>; }

function SAP({ data, offline, setOffline, retry, retryAll }: { data: Shipment[]; offline: boolean; setOffline: (v: boolean) => void; retry: (shipmentId: string, eventId: string) => void; retryAll: () => void }) {
  const events = data.flatMap(s => s.events.map(e => ({ shipment: s, event: e })));
  const sent = events.filter(x => x.event.syncStatus === "sent").length;
  const pending = events.filter(x => x.event.syncStatus === "sending").length;
  const failed = events.filter(x => x.event.syncStatus === "failed").length;
  return <><div className="eyebrow">Integration monitor</div><h1>Simulated SAP</h1><p>This is a fictional local simulation · no real SAP connection.</p><section className="card sap-card"><h3>{offline ? "○ Offline" : "● Connected"}</h3><label className="switch"><input type="checkbox" checked={offline} onChange={e => setOffline(e.target.checked)} /> Simulate SAP offline</label><div className="metrics"><Metric n={data.length} t="Imported shipments" icon="↓" /><Metric n={sent} t="Sent" icon="✓" /><Metric n={pending} t="Sending" icon="…" /><Metric n={failed} t="Not sent" icon="!" /></div><button className="secondary" onClick={retryAll}>Retry all failed events</button></section><section className="card"><h3>Outbox</h3>{events.slice().reverse().map(({ shipment, event }) => <div className="outbox-row" key={event.id}><span><b>{shipment.id}</b><small>{event.kind === "stage" ? event.stage : event.kind === "issue" ? event.category : "Resolution"} · {new Date(event.time).toLocaleTimeString()}</small></span><label className={"badge " + event.syncStatus}>{syncLabel(event.syncStatus)}</label>{event.syncStatus === "failed" && <button className="text-button" onClick={() => retry(shipment.id, event.id)}>Retry</button>}</div>)}</section></>;
}

createRoot(document.getElementById("root")!).render(<App />);
