# TrackIt: Product Requirements Document

**Status:** current requirements for the implemented university prototype.

> TrackIt is a fictional, front-end-only prototype. It must not be presented as a validated GxP system, a real SAP integration, a WMS replacement or a security control.

## 1. Strategy

### 1.1 Product concept

TrackIt gives internal pharmaceutical warehouse teams a shared operational view of fictional shipments.

The prototype demonstrates one connected journey:

`Record activity → Monitor shipment flow → Resolve an issue → Review dashboard metrics`

SAP is part of the concept but is simulated locally. No API, external service or real data is used.

### 1.2 Problem

Warehouse teams can lose time when operational activities, delays and issues are recorded manually or are difficult to see together. TrackIt explores whether a simple operational layer could make workflow progress, waiting time, congestion and open issues easier to discuss.

This is a prototype hypothesis, not a validated research conclusion.

### 1.3 Users and roles

| Role | Prototype view | Main task |
|---|---|---|
| Operator | Record | Record the next shipment stage and report an issue |
| Supervisor | Monitor | Find delays, inspect history and resolve issues |
| Manager | Dashboard | Review fictional operational estimates and trends |

The role selector changes the view for the presentation. It is not authentication. There are no accounts, passwords or protected routes.

## 2. Scope

### 2.1 In scope

- Eight fictional shipments: **SHP-1040** to **SHP-1047**
- Shipment stages: Received, Awaiting sampling, Sample taken, Stored, Picked and Dispatched
- Suggested next stage and confirmation warnings for skipped, backward or repeated stages
- Waiting time calculated from the latest stage event
- Delayed status after more than four hours, except for Dispatched shipments
- Inbound, Storage and Outbound area fill estimates
- Issue categories: Damaged packaging, Missing/unreadable label, Temperature concern, Documentation mismatch and Other
- Multiple issues per shipment, with open/resolved state derived from issue and resolution events
- Shipment history timeline and required follow-up note when resolving an issue
- Monitor search, stage filter, Delayed only and Issues only filters
- Simulated scan with a short scanning state
- Simulated SAP offline mode, sending, sent and failed/retry states
- Dashboard metrics and CSS bar charts derived from local event data
- Browser localStorage persistence and Reset control
- Responsive mobile-first layout and lightweight interaction animations

### 2.2 Out of scope

- Real SAP, WMS or API integration
- Real authentication, authorisation or company single sign-on
- Real shipment, product, patient, batch or quality data
- Official GMP/GDP records, release decisions or inventory updates
- Backend, database, multi-user synchronisation or audit trail
- Production security, compliance validation or operational deployment
- Real barcode/camera scanning
- Advanced charting or validated KPI calculations

## 3. Functional requirements

### F1 — Record a stage

The operator can select a fictional shipment, choose a stage and save an event. The app suggests the next stage. Skipping, going backwards or recording the same stage displays a confirmation warning. A Dispatched shipment cannot receive another stage event.

### F2 — Calculate operational status

The app derives the current stage from the latest stage event. Waiting time is the current time minus the latest stage event time. A shipment is delayed when waiting time is greater than four hours and its stage is not Dispatched.

### F3 — Report issues

The operator can select an issue category and optional description. The Other category requires a description. A new issue is added to the shipment and does not overwrite previous issues.

### F4 — Monitor shipments

The Supervisor view supports search, stage filtering, Delayed only and Issues only. A matching shipment can be opened in detail. The detail view contains current stage, waiting time, issue list, history timeline and sync labels. Resolving an issue requires a follow-up note.

### F5 — Dashboard

The Manager view displays activity count, delayed count, open issues and shipment count. It includes a Today/7 days selector, stage waiting-time bars, issue-category bars, a seven-day activity trend and a rule-based insight. Values are calculated from fictional local events.

### F6 — Simulated SAP

The SAP view shows Connected/Offline state, sent/sending/failed counts and an outbox. When offline, new events are failed and Retry does not mark them as sent. When online, Retry changes a failed event to Sending and then Sent after approximately one second.

### F7 — Persistence

The current demo state is saved in localStorage under `trackit-functional-v3`. Reset restores the seed data and clears the saved demo state.

## 4. Presentation acceptance path

The README is the source for the two-minute demo. The acceptance path is:

`SHP-1042 → Sample taken → report issue → Supervisor Monitor → resolve with note → SAP offline → Not sent · Retry → online → Sent to SAP → Manager Dashboard updates`

## 5. Product limitations

The prototype intentionally communicates its limits: fictional data, local-only state, simulated SAP, simulated roles and operational estimates. Any real product would require user research, security architecture, validated interfaces and Quality/IT review.
