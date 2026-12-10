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
