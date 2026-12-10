## Evidence-to-feature rationale

| Research / product insight | Prototype feature | Demonstration |
|---|---|---|
| Manual operational recording creates administrative effort | Record activity | Operator records a shipment stage in a few taps |
| Supervisors need visibility of waiting work and delays | Monitor shipment list | Delayed shipments are marked after four hours |
| Issues can be difficult to communicate and follow up | Issue reporting and resolution | Operator reports; supervisor resolves |
| Receiving and dispatch areas can become congested | Area-fill indicator | Monitor shows fictional capacity |
| Managers need measurable operational information | Dashboard metrics | Activities, delays, and issues are aggregated |
| Timing and capacity planning matter | 7-day activity trend and average waiting hours by stage | Dashboard shows activity per day and which stage has the longest average wait |
| SAP remains the system of record | Simulated SAP page | Sending → Sent or Not sent → Retry |

All evidence is preliminary and based on the six interviews documented below. Do not present prototype values as measured real-world outcomes.

---

## Interview transcripts

## Participant overview

| Participant | Role / perspective | Format |
|---|---|---|
| Louise Jäger | Global Logistics, Novo Nordisk — IT integrations of external warehouses|
| Amalie Fischer | Intern, Novo Nordisk — internal warehouse management|
| Anders Kvisgaard Thomsen | Project Manager, Novo Nordisk internal warehouse, Hillerød, Denmark|
| Nina Larsen | Warehouse operator|
| Markus Holm | Warehouse shift supervisor|
| Elena Rossi | WMS/SAP integration specialist|

---

## Interview 1 — Louise Jäger

**Interviewer:** How do you currently get visibility into shipments handled by external warehouses?

**Louise:** External warehouses often use different warehouse-management systems and reporting formats. We may receive status information through interfaces, scheduled reports, spreadsheets, or email. The information is available, but it is not always consistent or immediate.

**Interviewer:** What happens when a shipment is delayed or something goes wrong?

**Louise:** The exception may first be noticed by the warehouse provider. Someone then has to investigate whether the issue is operational, transport-related, quality-related, or caused by an integration problem. The details are sometimes exchanged manually before they are reflected in the central system.

**Interviewer:** What is the main integration challenge?

**Louise:** The challenge is creating a common view without forcing every warehouse to use the same local system. We need a consistent understanding of events such as received, sampled, stored, picked, dispatched, delayed, or blocked.

**Interviewer:** What would make a digital layer useful?

**Louise:** It would need to show the latest status, the age of an open event, the source of the information, and whether the update has successfully reached the central system.

### TrackIt implication

- Common shipment-stage model
- SAP/system synchronisation status
- Exception and delay monitoring
- Cross-warehouse reporting
- Clear system-of-record boundaries

---

## Interview 2 — Amalie Fischer

**Interviewer:** What did you observe about the internal warehouse process?

**Amalie:** The work moves through several physical stages, but information is not always recorded in the same place or at the same time. Some steps use paper forms or local checklists, while other updates are entered into systems later.

**Interviewer:** How do employees communicate progress?

**Amalie:** They use system entries, conversations, handover notes, whiteboards, and direct messages. This works when the team is small, but becomes harder when the warehouse is busy.

**Interviewer:** Where do problems usually appear?

**Amalie:** Problems arise when someone is unsure whether a shipment has already been sampled, moved, or held. A supervisor may need to ask several people before understanding what happened.

**Interviewer:** What would make the process easier?

**Amalie:** A simple view showing the current stage and next action would help. The person doing the work should be able to update the status quickly without filling out a long form.

### TrackIt implication

- Simple operator recording flow
- Shared shipment-status view
- Waiting-time and bottleneck visibility
- Issue reporting
- Management metrics

---

## Interview 3 — Anders Kvisgaard Thomsen

**Interviewer:** From an operational perspective, what is difficult to manage?

**Anders:** The warehouse has a defined process, but the actual status of work is not always visible in one place. A shipment can be physically waiting while the system still shows an earlier stage.

**Interviewer:** How are delayed shipments found?

**Anders:** Supervisors use lists, system views, conversations, and floor checks. Delays may only become visible when someone follows up or when a handover reveals that the shipment has not moved.

**Interviewer:** What makes issue handling difficult?

**Anders:** An issue may be reported, but ownership is not always clear. The team needs to know who is responsible, what action is pending, and whether the issue has been resolved.

**Interviewer:** Would a separate application replace the existing warehouse system?

**Anders:** It should not replace the system of record. Its value would be in providing a practical operational view and making events easier to capture close to where the work happens.

### TrackIt implication

- Supervisor monitor
- Issue ownership and resolution tracking
- Shift-handover support
- Operational visibility
- SAP/WMS boundary

---

## Interview 4 — Nina Larsen


**Interviewer:** Walk me through what happens when a shipment arrives?

**Nina:** I check the delivery information, compare it with the physical shipment, and record the arrival. Depending on how busy we are, I may write it down first and enter it into the system later.

**Interviewer:** What happens when you find damaged packaging?

**Nina:** I inform the supervisor and put the shipment aside. Sometimes the information is written on the paperwork, and sometimes it is communicated verbally.

**Interviewer:** What is the most frustrating part?

**Nina:** Repeating the same information. I might write the shipment number on paper, tell someone the status, and later enter it into another system.

**Interviewer:** What would you want from an app?

**Nina:** It should let me find the shipment quickly, tap the next stage, and report a problem without typing a long explanation.

### TrackIt implication

- Fast shipment lookup
- One-tap stage updates
- Structured issue categories
- Minimal typing
- Offline/retry handling

---

## Interview 5 — Markus Holm


**Interviewer:** How do you know which shipments need attention?

**Markus:** I check several sources. I look at the system, ask operators, check handover notes, and sometimes walk through the warehouse.

**Interviewer:** What happens during a busy shift?

**Markus:** The list of open items grows. It is not always obvious which item is genuinely delayed and which one is waiting for a normal reason.

**Interviewer:** How are issues assigned?

**Markus:** Usually someone takes responsibility verbally. If the shift changes, the next supervisor may have to reconstruct what happened.

**Interviewer:** What information would help you most?

**Markus:** I would want to see all waiting shipments, how long they have been waiting, why they are blocked, and who owns the next action.

### TrackIt implication

- Live monitor view
- Configurable delay thresholds
- Issue owners
- Resolution status
- Handover summaries

---

## Interview 6 — Elena Rossi


**Interviewer:** What would concern you about adding a new warehouse application?

**Elena:** The biggest concern would be creating conflicting records. Users need to understand whether TrackIt is the official system, a temporary local record, or an operational layer connected to SAP.

**Interviewer:** What should happen when the connection fails?

**Elena:** The application should show whether an event is pending, successfully sent, failed, or waiting for retry.

**Interviewer:** What information should be retained?

**Elena:** At minimum, the shipment, event type, timestamp, user role, and synchronisation state. Corrections should be traceable rather than silently overwriting the original event.

**Interviewer:** What would make the system trustworthy?

**Elena:** Clear permissions, visible system boundaries, consistent status definitions, and a way to reconcile TrackIt events with SAP or the WMS.

### TrackIt implication

- Visible sync states
- Event history
- Role permissions
- Controlled corrections
- Reconciliation support
- SAP/WMS boundaries

---

## Key insights: why we created TrackIt

The interviews point to the same operational gap:

1. Operators need to record shipment progress quickly.
2. Supervisors need to see what is waiting, delayed, or blocked.
3. Managers need reliable operational information.
4. SAP or the WMS should remain the official system of record.

TrackIt was therefore designed as a lightweight operational layer rather than a replacement warehouse-management system.

| Problem | Need | TrackIt feature |
|---|---|---|
| Status is recorded later or in several places | Fast event capture | Operator Record |
| Issues are communicated verbally | Structured follow-up | Issue reporting |
| Supervisors discover delays manually | Shared visibility | Monitor |
| Managers consolidate reports manually | Operational metrics | Dashboard |
| SAP handoffs are unclear | Integration transparency | SAP Integration view |

## Product needs

### Essential

- Fast shipment identification
- Minimal-step status updates
- Structured issue reporting
- Shared current status
- Clear issue ownership
- Visible synchronisation state
- Role-specific views
- Clear SAP/WMS boundaries

### Further needs to investigate

- Offline use
- Scanner and device requirements
- SAP/WMS integration rules
- Quality and audit requirements
- Actual delay thresholds
- Management reporting needs
- Operator adoption of a second interface
