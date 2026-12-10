# TrackIt: Product Requirements Document

**Status:** current requirements for the implemented university prototype.

> TrackIt is a fictional, front-end-only prototype. It must not be presented as a validated GxP system, a real SAP integration, a WMS replacement or a security control.

## 1. Strategy

### 1.1 Product concept and positioning

**TrackIt** is a mobile-first web app that gives internal pharmaceutical warehouse teams one shared operational view of shipments. It helps teams **record** shipment activity, **monitor** delays, congestion and open issues, and **analyse** where time is lost.

The prototype demonstrates one connected journey:

`Record activity → Monitor shipment flow → Resolve an issue → Review dashboard metrics`

TrackIt is positioned as a **lightweight operational layer** next to SAP and the Warehouse Management System (WMS), not as a replacement for them. In the prototype, the SAP connection is **simulated locally** to show how events would be handed over (Sending, Sent to SAP, Not sent · Retry). No real SAP connection, API or real data is used.

| TrackIt aims to | TrackIt does not aim to |
|---|---|
| Digitalise simple operational activity recording | Replace SAP, a WMS or official batch traceability |
| Make waiting times, delays and congestion visible | Manage product release or quarantine decisions |
| Make issues visible until they are resolved | Replace mandatory GMP/GDP documentation |
| Turn activity data into simple efficiency indicators | Modify regulated inventory or quality records |

### 1.2 Problem statement

Pharmaceutical warehouses work in a strictly regulated environment (GxP: GMP and GDP), where product quality, data integrity and patient safety come first. Official records sit in validated systems such as SAP and the WMS. However, day-to-day operational information is often recorded later, on paper, verbally or in several places. Our interviews (see `evidence.md`) point to six recurring problems:

1. **Manual, delayed recording:** shipment progress is noted after the fact or in several places.
2. **Limited visibility:** supervisors discover delays and blocked shipments by asking colleagues.
3. **Issues get lost:** problems such as damaged packaging are communicated verbally, without structured follow-up.
4. **Hard to measure efficiency:** managers consolidate reports manually, so waiting times and bottlenecks are difficult to quantify.
5. **Congestion is noticed too late:** receiving and dispatch areas can become overcrowded without warning.
6. **Unclear system boundaries:** it is not always clear what has reached SAP or the WMS, which creates a risk of conflicting records.

**Core problem:** warehouse teams lack structured, easily accessible operational data to follow daily workflows, act on delays and issues, and plan capacity, while regulation makes digital change harder.

> This is a prototype hypothesis based on a small number of interviews, not a validated research conclusion.

### 1.3 Users and personas

TrackIt has three user roles. In the prototype, a role selector opens the matching workspace for the presentation; it is not authentication.

| Role | Main need | Prototype workspace |
|---|---|---|
| Warehouse Operator | Record progress and report issues quickly | Record |
| Warehouse Supervisor | See delays, congestion and open issues in one place | Monitor |
| Warehouse Manager | Understand waiting times, issue trends and bottlenecks | Dashboard |

**Persona 1: Warehouse Operator**
Works on the warehouse floor receiving, sampling, storing, picking and dispatching goods.
- *Goals:* complete tasks quickly, record activities accurately, follow quality procedures.
- *Pain points:* repetitive manual documentation; the same information recorded in several places; no simple way to report a problem.
- *Needs from TrackIt:* identify a shipment quickly (simulated QR scan), record the next stage in a few taps, and report an issue from a fixed list of categories.

**Persona 2: Warehouse Supervisor**
Coordinates daily operations and the team.
- *Goals:* keep inbound and outbound flows moving, react to delays before they become disruptions, make sure issues are followed up.
- *Pain points:* no central overview; time lost collecting information from colleagues; unexpected congestion.
- *Needs from TrackIt:* a live list of shipments with Delayed and Issue badges, zone fill levels (Normal, Nearly full, Congested), search and filters, and a way to resolve issues with a follow-up note.

**Persona 3: Warehouse Manager**
Responsible for warehouse performance, capacity and process improvement.
- *Goals:* improve efficiency, plan capacity and resources, base decisions on data, stay compliant.
- *Pain points:* little measurable performance data; manual reporting; recurring bottlenecks that are hard to prove.
- *Needs from TrackIt:* a dashboard with average waiting hours by stage, issues by category, a seven-day activity trend and an insight that names the slowest stage.

### 1.4 Stakeholders

| Stakeholder | Interest |
|---|---|
| Operators, Supervisors, Managers | Main users (see 1.3) |
| Quality Assurance / GxP compliance | Data integrity; no impact on regulated quality records |
| IT and SAP/WMS owners | Compatibility with existing systems and integration rules |
| Cybersecurity / Data protection | Access control, protection of business data, GDPR |
| Supply chain and logistics | Inbound/outbound planning and delivery scheduling |
| Senior management | Business value, costs and investment priorities |

Quality Assurance and IT must be involved before any real-world use, to decide whether TrackIt's intended use requires validation, security or compliance measures.

### 1.5 Product objectives and business goal

**Business goal:** improve operational efficiency and capacity planning in internal pharmaceutical warehouses by making workflow information easier to record, see and analyse, without compromising product safety or regulatory compliance.

| Objective | How the prototype demonstrates it |
|---|---|
| **1. Simplify activity recording** | Record workspace: simulated scan, suggested next stage, warnings when a stage is repeated, skipped or reversed |
| **2. Improve visibility** | Monitor workspace: current stage and waiting time per shipment; Delayed status after more than 4 hours |
| **3. Make issues visible until resolved** | Five issue categories; open issues stay visible until they are resolved with a required note from the shipment detail in Monitor |
| **4. Support capacity and flow planning** | Fill estimates and status for Inbound, Storage and Outbound zones |
| **5. Support efficiency measurement** | Dashboard: activity count for Today or 7 days, average waiting hours by stage, issues by category, seven-day trend, longest-wait insight |
| **6. Respect existing systems** | Simulated SAP handover with Sent / Not sent · Retry states; SAP remains the official system of record |

> These are expected benefits, not demonstrated outcomes. All values in the prototype are fictional operational estimates.

### 1.6 Value proposition

**TrackIt turns scattered warehouse activity into a shared, measurable view of shipment flow, so teams can act on delays, issues and congestion earlier, while SAP and the WMS stay the official record.**

- **Operators:** faster recording and simpler issue reporting.
- **Supervisors:** one place to see what is waiting, delayed, congested or blocked.
- **Managers:** simple indicators to identify bottlenecks and support capacity planning.
- **The organisation:** digital improvement designed around GxP boundaries instead of against them.

### 1.7 Constraints and success criteria

**Constraints**
- **Regulatory:** TrackIt must not replace or modify official GMP/GDP, batch, inventory or quality records, and must not influence release or quarantine decisions. Any real deployment would need a computerised-system validation assessment.
- **Data integrity and security:** a real product would need authentication, role-based permissions, an audit trail and GDPR-compliant data handling. None of these exist in the prototype.
- **Systems:** TrackIt complements SAP and the WMS; any real integration would require IT, Quality and security review.
- **Prototype limits:** fictional data only, browser-local storage, simulated roles, simulated QR scanning and simulated SAP; no APIs and no real company data.

**Success criteria for the prototype**
- An Operator records a stage and reports an issue for a shipment (`SHP-1042`).
- The activity and the open issue appear in the Supervisor's Monitor view, together with delays and zone congestion.
- The Supervisor resolves the issue with a follow-up note.
- With SAP set offline, a new event shows **Not sent · Retry** and becomes **Sent to SAP** after reconnecting.
- The Manager Dashboard updates its indicators from the same data.
- The app stays clearly separated from regulated records and states its limits.

**Success criteria for a real product (to validate later)**
- Operators find recording faster than their current method.
- Supervisors find delays and open issues sooner.
- Managers find the indicators useful for capacity and resource decisions.

## 2. Scope

The scope is the implemented React/Vite prototype in `prototype/` (`prototype/src/main.tsx`). Everything below describes what the prototype actually does.

### 2.1 In scope

- **Data:** eight fictional shipments, `SHP-1040` to `SHP-1047`; `SHP-1042` is the presentation example.
- **Roles:** Operator, Supervisor and Manager, switched with a presentation selector (not authentication).
- **Workspaces:** Record, Monitor (with Shipment detail), Dashboard and SAP.
- **Workflow:** six shipment stages, from Received to Dispatched, with waiting time, Delayed status and zone fill levels.
- **Issues:** reporting in five categories and resolution with a required note.
- **Simulations:** QR scan, SAP connection, and browser-local storage with Reset.
- **Layout:** responsive and mobile-first; presentation target 390 × 844.

The detailed rules are in 2.4.

### 2.2 Out of scope

- Real SAP, WMS, camera QR/barcode scanning or any other API integration.
- Real authentication, authorisation, single sign-on or enforced role permissions.
- Real shipment, product, patient, batch, inventory or quality data.
- Official GMP/GDP records, release decisions, validated sampling records or inventory updates.
- Backend, database, multi-user synchronisation, server-side audit trail or notifications.
- Production security, compliance validation or operational support.
- Advanced charting, exports or validated KPI calculations.
- Any claim that the prototype improves real warehouse performance.

### 2.3 User stories and functional requirements

Screen IDs refer to section 4.2.

| # | User story | Functional requirements | Screens |
|---|---|---|---|
| US1 | As an **Operator**, I want to identify a shipment quickly, so that I record progress on the right one. | Select a shipment from a list, or use the simulated scan, which shows "Scanning…" and selects `SHP-1042`. | S1 |
| US2 | As an **Operator**, I want to record the next stage in a few taps, so that progress is captured when it happens. | The next stage is preselected and marked "Suggested next". Repeating, skipping or reversing a stage asks for confirmation. A Dispatched shipment cannot get a new stage. | S1 |
| US3 | As an **Operator**, I want to report a problem with a shipment, so that it is followed up. | Choose one of five categories; the description is optional except for "Other". New issues are added without overwriting earlier events. | S1 |
| US4 | As a **Supervisor**, I want to see which shipments are delayed or have open issues, so that I know where to act. | Monitor shows counts, zone fill levels and a shipment list with Delayed, Issue and SAP badges; search and filters narrow the list. | S2 |
| US5 | As a **Supervisor**, I want to see a shipment's history and resolve its issues, so that nothing stays open. | Detail shows current stage, waiting time, open issues and a timeline. "Mark as resolved" requires a follow-up note. | S3 |
| US6 | As a **Manager**, I want simple indicators, so that I can spot bottlenecks. | Dashboard shows activity count (Today / 7 days), delayed, open issues, shipments, three charts and an insight naming the stage with the longest average wait. | S4 |
| US7 | As a **Supervisor or Manager**, I want to know what has reached SAP, so that records do not conflict. | Every event has a sync state. Offline events stay "Not sent · Retry"; Retry works only when connected. | S5, S2, S3 |

**Acceptance criteria (Given / When / Then)**

- **US2:** *Given* `SHP-1042` is at "Awaiting sampling", *when* the Operator saves "Sample taken", *then* the shipment's current stage becomes "Sample taken", its waiting time restarts at 0 h, and a message confirms the save.
- **US2:** *Given* a shipment is Dispatched, *when* the Operator tries to save a stage, *then* nothing is saved and a message says Dispatched shipments are complete.
- **US3:** *Given* the category "Other" is selected and the description is empty, *when* the Operator selects "Report issue", *then* nothing is saved and the app asks for a description.
- **US4:** *Given* a shipment has waited more than 4 hours and is not Dispatched, *when* the Supervisor opens Monitor, *then* the shipment shows a "Delayed" badge and is counted in "Delayed after 4 h".
- **US5:** *Given* an open issue, *when* the Supervisor selects "Mark as resolved" with an empty note, *then* the issue stays open and the app asks for a note.
- **US7:** *Given* "Simulate SAP offline" is on, *when* a new activity is saved, *then* it shows "Not sent · Retry"; *when* offline is switched off and Retry is selected, *then* it shows "Sending…" and then "Sent to SAP" after about one second.

### 2.4 Detailed functional specifications

**F1 — Role and workspace navigation.** The header role selector offers Operator, Supervisor and Manager. Choosing a role switches to its home workspace (Record, Monitor or Dashboard) and its accent colour. All four workspaces stay reachable from the bottom navigation. The app always opens as Operator on Record.

**F2 — Record a stage.** The app derives the next stage from the latest stage event and preselects it. Saving creates a stage event with the time, the current role and a sync state. Confirmation dialogs appear for a repeated, skipped or backward stage.

**F3 — Derived status.** Current stage = latest stage event. Waiting time = now minus that event; the screen refreshes every minute. Delayed = waiting time over 4 hours and stage not Dispatched. Area: Received, Awaiting sampling and Sample taken → Inbound; Stored → Storage; Picked and Dispatched → Outbound. Zone capacities are fictional: Inbound 12, Storage 12, Outbound 10. A zone is Normal below 75 %, Nearly full from 75 % and Congested from 90 %.

**F4 — Issues.** Categories: Damaged packaging, Missing/unreadable label, Temperature concern, Documentation mismatch, Other. A shipment can have several issues. An issue stays open until a resolution event with the same issue ID exists. Issue and resolution events also carry the role and sync state.

**F5 — Monitor.** Metrics: Delayed after 4 h, Open issues, Inbound fill (x/12), Outbound fill (x/10). Zone cards for Inbound, Storage and Outbound. Filters: search (case-insensitive, on shipment ID or product), stage, "Delayed only" and "Issues only". When no shipment matches, an empty state offers "Clear filters".

**F6 — Dashboard.** All values are fictional estimates from the local events:
- *Activities:* number of events in the selected period (Today or 7 days). The period toggle affects this metric only.
- *7-day activity trend:* events per day over the last seven days.
- *Average waiting hours by stage:* for each stage, the average time elapsed since its recorded events. This is an illustrative estimate, not the measured time spent in each stage.
- *Issues by category:* all reported issues, open and resolved.
- *Insight:* names the stage with the highest value in the waiting-hours chart.

**F7 — Simulated SAP.** Online: a new event is "Sending…" and becomes "Sent to SAP" after about one second. Offline: it is "Not sent · Retry". Retry and Retry all are blocked while offline. No request leaves the browser.

**F8 — Persistence and reset.** Shipments and events are saved in browser `localStorage` under the key `trackit-functional-v3`. Reset restores the seed data and selects `SHP-1042`. Seed timestamps are generated relative to the moment the data is created.

### 2.5 Content requirements

- **Shipment content:** ID, fictional product name (for example "Product C · vials"), optional temperature label (`2–8 °C`), event history.
- **Event content:** type (stage, issue or resolution), stage or category, optional description or note, time, role, sync state.
- **Fixed wording:** stage names, issue categories, status labels (Delayed, Open, Resolved, Sending…, Sent to SAP, Not sent · Retry, Connected, Offline, Normal, Nearly full, Congested).
- **Feedback messages:** a short message (toast) confirms every action or explains why it was blocked, for example "Activity recorded · Sending to SAP…" or "Please describe the issue."
- **Disclaimers:** the header pill "Prototype · fictional data", the footer "Simulated SAP · no real connection · operational estimates only", and the Dashboard footnote "Operational estimates from fictional data. Not validated metrics."

## 3. Structure

### 3.1 Information architecture

TrackIt is organised around **shipments** and their **events**. Every screen reads the same shared data, so a change on one screen appears on all the others.

```text
Shipment (SHP-1040 … SHP-1047)
├── product, temperature label
└── events (in time order)
    ├── stage event       → current stage, waiting time, Delayed, zone
    ├── issue event       → open issue (until resolved)
    └── resolution event  → closes one issue, with a note
        each event: time · role · SAP sync state
```

| Workspace | Main question it answers | Main role |
|---|---|---|
| Record | "What happened to this shipment?" | Operator |
| Monitor (+ Shipment detail) | "What is waiting, delayed, congested or blocked?" | Supervisor |
| Dashboard | "Where are we losing time?" | Manager |
| SAP | "What has reached SAP, and what has not?" | All |

### 3.2 Interaction design: main flows

**Flow A — Record a stage (Operator)**
1. Select a shipment, or select "Simulate scan shipment".
2. The suggested next stage is preselected; change it if needed.
3. Select "Save activity". If the stage is repeated, skipped or backward, confirm or cancel.
4. A message confirms the save; the event appears in Monitor, the Dashboard and the SAP outbox.

**Flow B — Report and resolve an issue (Operator → Supervisor)**
1. On Record, choose a category, add a description if needed, select "Report issue".
2. The Supervisor opens Monitor (optionally "Issues only") and selects the shipment.
3. In Shipment detail, they write a follow-up note and select "Mark as resolved".
4. The issue changes to "Resolved"; the timeline shows "Issue resolved" with the note.

**Flow C — SAP offline and retry**
1. On SAP, switch on "Simulate SAP offline".
2. Any new event is saved locally as "Not sent · Retry".
3. Switch offline off and select "Retry" (one event) or "Retry all failed events".
4. The event shows "Sending…", then "Sent to SAP".

**Flow D — Review indicators (Manager)**
1. Switch the role to Manager; the Dashboard opens.
2. Choose Today or 7 days for the activity count.
3. Read the charts and the insight.

### 3.3 Feedback and error handling

| Situation | App behaviour |
|---|---|
| Any successful action | Short confirmation message (about 3 seconds) |
| Stage repeated, skipped or backward | Confirmation dialog; cancel keeps everything unchanged |
| Shipment already Dispatched | Stage buttons disabled; save blocked with a message |
| "Other" issue without description | Not saved; message asks for a description |
| Resolve without a note | Not resolved; message asks for a note |
| Retry while SAP is offline | Blocked; message says the item remains Not sent |
| No shipment matches the filters | Empty state with "Clear filters" |

## 4. Skeleton

### 4.1 Navigation design

- **Header (always visible):** TrackIt logo and name, "Prototype · fictional data" pill, current role label, role selector, Reset. On small screens the pill and role label are hidden.
- **Bottom navigation (always visible):** 📝 Record, 👁 Monitor, 📊 Dashboard, 🔗 SAP. The active tab uses the role's accent colour.
- **Drill-down:** Monitor → select a shipment row → Shipment detail → "← Back to Monitor". Selecting any bottom tab also closes the detail view.
- **Role switch:** changing the role jumps to that role's home workspace; other tabs remain available.

### 4.2 Interface design: screen layouts

Each screen starts with a small coloured label, a title and one line of explanation, followed by the content below, from top to bottom.

**S1 — Record** ("Operator workspace" · "Record activity")
1. Shipment selector
2. Shipment card: stage icon, ID, product, temperature badge, "current stage · waiting x h"
3. "Simulate scan shipment" button
4. "Choose next stage": progress bar and six stage tiles (the suggested one marked "Suggested next")
5. "Save activity" (main button)
6. "Report an issue": category chips, description field, "Report issue"

**S2 — Monitor** ("Supervisor workspace" · "Monitor shipments")
1. Four metric cards: Delayed after 4 h, Open issues, Inbound fill, Outbound fill
2. Three zone cards with fill bar and label: Inbound, Storage, Outbound
3. Search field, stage filter, "Delayed only" and "Issues only" checkboxes
4. Shipment list: each row shows stage icon, ID, product, temperature badge, stage progress, current stage and waiting time, and badges (Delayed, Issue, SAP sync state)

**S3 — Shipment detail** (opened from S2)
1. "← Back to Monitor", shipment ID, product and temperature
2. Three metric cards: Current stage, Waiting time, Open issues
3. "Activity history" timeline, newest first: event name, date and time · role · sync state, description or note
4. "Issues": each issue with category, Open or Resolved, description; open issues have a note field and "Mark as resolved"

**S4 — Dashboard** ("Manager workspace" · "Operations dashboard")
1. Today / 7 days toggle
2. Four metric cards: Activities (period), Delayed after 4 h, Open issues, Shipments
3. Three bar charts: 7-day activity trend, Average waiting hours by stage, Issues by category
4. Insight box, then the fictional-data footnote

**S5 — SAP** ("Integration monitor" · "Simulated SAP")
1. Connection card: Connected or Offline, "Simulate SAP offline" switch, metric cards (Imported shipments, Sent, Sending, Not sent), "Retry all failed events"
2. "Outbox": one row per event with shipment ID, event and time, sync badge, and "Retry" for failed events

### 4.3 Information design

- **Most urgent information first:** counts and zone status sit above the shipment list, so the Supervisor sees problems before details.
- **Status is never colour only:** every status has a text label; metric cards and stages also have an icon (⏱ delays, ⚠ open issues, 🌡 temperature, one emoji per stage).
- **Consistent badges:** Delayed (amber), Issue / Not sent (red), Sending (blue), Sent to SAP (green).
- **Zone status:** fill bar plus label: Normal (green), Nearly full (amber), Congested (red).
- **Progress at a glance:** six-segment stage progress bar on Record and on each shipment row.
- **Role colour:** Operator blue, Supervisor teal, Manager pink, so the presenter and audience always know which view is shown.
- **Honest numbers:** Dashboard values are labelled as estimates from fictional data.

Visual details (colours, fonts, spacing, motion) are documented in `design.md`.

## 5. Product limitations

The two-minute demo path is in the README; it follows the success criteria in 1.7. The prototype states its limits openly: fictional data, local-only state, simulated SAP, simulated roles, simulated scanning and illustrative operational estimates. Any real product would require further user research, a security architecture, validated interfaces, integration design and Quality/IT review.
