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
| **5. Support efficiency measurement** | Dashboard (Today / 7 days): average waiting hours by stage, issues by category, seven-day trend, longest-wait insight |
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

### 2.1 In scope

The scope is the implemented React/Vite prototype in \`prototype/\`. It demonstrates a fictional warehouse workflow through four workspaces and three presentation roles.

- Eight fictional shipments, \`SHP-1040\` to \`SHP-1047\`, with fictional product metadata and optional temperature labels; \`SHP-1042\` is the presentation example.
- Three presentation roles: Operator, Supervisor and Manager. The selector changes the default workspace; it is not authentication or access control.
- Four workspaces: Record, Monitor, Dashboard and SAP.
- Six shipment stages: Received, Awaiting sampling, Sample taken, Stored, Picked and Dispatched.
- A suggested next stage with confirmation warnings when the user repeats a stage, skips a stage or moves backward; Dispatched shipments are terminal.
- Waiting time derived from the latest stage event and a Delayed state after more than four hours, except for Dispatched shipments.
- Area mapping and fictional fill estimates for Inbound, Storage and Outbound zones. The prototype uses capacities of 12, 12 and 10 and labels zones Normal, Nearly full or Congested.
- Issue categories: Damaged packaging, Missing/unreadable label, Temperature concern, Documentation mismatch and Other.
- Multiple issues per shipment, with open issues derived from issue events that do not yet have a matching resolution event.
- Shipment detail with current stage, waiting time, issue list, synchronisation labels and an event timeline.
- Issue resolution with a required follow-up note.
- Monitor search by shipment or product, stage filtering, Delayed only and Issues only filters.
- Simulated QR scan with a short scanning state that identifies \`SHP-1042\`.
- Simulated SAP connection with Connected/Offline state, Sending, Sent to SAP and Not sent · Retry states, counts and a retry-all action.
- Manager Dashboard with Today/7 days selection, stage waiting-time charts, issue-category charts, a seven-day activity trend and a rule-based longest-wait insight.
- Browser \`localStorage\` persistence under \`trackit-functional-v3\`, plus Reset to restore the fictional seed data.
- Responsive mobile-first layout, CSS bar charts and lightweight interaction feedback.

### 2.2 Out of scope

- Real SAP, WMS, QR/barcode camera scanning or other API integration.
- Real authentication, authorisation, company single sign-on or enforced role permissions.
- Real shipment, product, patient, batch, inventory or quality data.
- Official GMP/GDP records, release decisions, validated sampling records or inventory updates.
- Backend services, database storage, multi-user synchronisation, server-side audit trail or notifications.
- Production security, compliance validation, deployment or operational support.
- Advanced charting, exports or validated KPI calculations.
- Any claim that the prototype improves real warehouse performance.

## 3. Functional requirements

### F1 — Role and workspace navigation

The header role selector supports Operator, Supervisor and Manager. Selecting a role opens its presentation workspace: Record, Monitor or Dashboard. The role selector is a demo control and does not authenticate a user or enforce permissions. All four workspaces remain available through the bottom navigation.

### F2 — Record a shipment stage

The Operator can select a fictional shipment, choose a stage and save a stage event. The app preselects the next stage after a shipment is selected. Repeating the current stage or choosing a non-sequential stage requires confirmation. A Dispatched shipment cannot receive another stage event. The simulated scan briefly shows a scanning state and selects \`SHP-1042\`.

When SAP simulation is online, the new event starts as Sending and becomes Sent to SAP after approximately one second. When offline, it is saved locally with a Not sent · Retry state.

### F3 — Derive operational status

The app derives the current stage from the latest stage event. Waiting time is calculated from that event until the current time. A shipment is Delayed when waiting time is greater than four hours and the current stage is not Dispatched.

The current stage also determines the displayed area: Received, Awaiting sampling and Sample taken map to Inbound; Stored maps to Storage; Picked and Dispatched map to Outbound.

### F4 — Report and resolve issues

The Operator can add an issue to the selected shipment using one of five categories and an optional description. Other requires a description. New issues are appended and do not overwrite existing events.

The Supervisor can resolve an open issue by adding a follow-up note. An issue is considered open until a matching resolution event exists. Issue and resolution events also carry the current role and SAP synchronisation state.

### F5 — Monitor shipment flow

The Monitor workspace displays delay and open-issue counts, inbound/outbound fill metrics and zone cards for Inbound, Storage and Outbound. It supports search by shipment or product, stage filtering, Delayed only and Issues only filters.

A matching shipment opens in detail with current stage, waiting time, issue status, event history and synchronisation labels. The Supervisor can resolve an open issue from this detail view with a required note.

### F6 — Dashboard analytics

The Dashboard calculates fictional operational estimates from the local event data. It supports Today and 7 days periods and displays stage waiting-time averages, issue counts by category, a seven-day activity trend and an insight identifying the stage with the longest average wait.

The charts are lightweight CSS bars. The values are illustrative prototype metrics, not validated KPI calculations.

### F7 — Simulated SAP

The SAP workspace shows Connected or Offline state, imported shipment count, Sent count, Sending count and Not sent count. Offline mode causes newly created stage, issue and resolution events to remain failed and Not sent · Retry. Retry is blocked while offline.

When connected, retry changes a failed event to Sending and then Sent after approximately one second. No request is sent to SAP or any external service.

### F8 — Persistence and reset

The current shipment and event state is saved in browser \`localStorage\` under \`trackit-functional-v3\`. Reset restores the original fictional seed data, removes the saved state and returns the selected shipment to \`SHP-1042\`.

## 4. Presentation acceptance path

The README is the source for the two-minute demo. The acceptance path is:

\`Operator → Record → simulate scan or select SHP-1042 → Sample taken → Save activity → report an issue → Supervisor → Monitor → open SHP-1042 → resolve with note → SAP offline → save another event → Not sent · Retry → reconnect → Retry → Sent to SAP → Manager Dashboard updates\`

## 5. Product limitations

The prototype intentionally communicates its limits: fictional data, local-only state, simulated SAP, simulated roles, simulated scanning and operational estimates. Any real product would require user research, security architecture, validated interfaces, integration design and Quality/IT review.
