# Evidence: Key Insights from User Research

> **For the team (delete this box before submitting):** Anything in `[square brackets]` must be filled in from your **own interview notes**. Do not let an AI tool write quotes, numbers or findings. Use real names only if the person agreed in writing. Otherwise keep the role-based labels below.

## 1. Research question

In internal pharmaceutical warehouses, **which operational steps are still recorded on paper or in Excel, and why?**

- If paper fills a **gap between existing systems** (checklists, movement notes, issue reports), a lightweight digital tool like TrackIt fits.
- If paper is **required by regulation or validation**, it is harder to replace, and the idea must be adjusted.

## 2. Research participants

We conducted [N] interviews and one internship observation between [date] and [date].

| ID | Role | Organisation (anonymised) | Type of evidence | Date |
|----|------|---------------------------|------------------|------|
| P1 | Global Logistics, IT integration of external warehouses | Large pharmaceutical company | Interview (strategic context, **external** warehouses) | 26 Oct 2026 |
| P2 | Logistics intern (team member) | Large pharmaceutical company | **Own observation** during internship, internal warehouse | [period] |
| P3 | Project manager, internal warehouse | Large pharmaceutical company | Interview (operational view, internal warehouse) | [date] |
| P4 | [e.g. warehouse operator / picker] | [anonymised] | Interview | [date] |
| P5 | [e.g. quality / GMP specialist] | [anonymised] | Interview | [date] |
| P6 | [e.g. other industry: food or cold chain] | [anonymised] | Interview | [date] |

> The brief requires **at least one interview per group member**. Add one row per member.

## 3. Interview notes

Use the same template for every participant.

### P1: Global Logistics (external warehouses)
- **How it works today:** Works on IT integrations for external warehouses. Gave a strategic view, not internal-warehouse detail.
- **Key points:**
  - Compliance ("license to operate") always comes first when prioritising digital projects.
  - Pharma adopts new logistics technology late, after it has been proven elsewhere.
  - Digitalisation changed staff work from coordinating people to fixing errors and doing root-cause analysis.
  - Master-data quality is poor and causes problems.
  - The efficiency benefits of past digitalisation were **not quantified** (her own words: [add exact quote]).
- **Limits:** About external warehouses, so it gives context but does not confirm the internal paper process.
- **Supports:** Insight 4 (efficiency is not measured), positioning (compliance first, complement existing systems).

### P2: Internship observation (internal warehouse)
- **What was observed:** Operators logged movements, checks and problems partly by hand on paper. When a supervisor asked where a shipment was or what was stuck, someone had to search for the answer.
- **What was on paper exactly:** [list the forms or logs]
- **Did the site have a WMS?** [yes / no / partly]
- **Limits:** One person's view, from inside the team, so it needs confirming by other interviews.
- **Supports:** Insights 1, 3

### P3: Project manager, internal warehouse
- **How it works today:** [walk-through from arrival to dispatch]
- **Paper / Excel steps and why:** [ ]
- **Key quotes:** "[ ]"
- **Pain points (with time or cost if given):** [ ]
- **Surprises:** [ ]
- **Supports:** [insight numbers]

### P4–P6: [copy the P3 template]

## 4. Key insights

**Core finding:** [Rewrite after all interviews.] Draft: *In the internal warehouse we studied, shipment progress is tracked partly on paper. As a result, supervisors cannot quickly see where a shipment is or what is stuck, and managers cannot measure efficiency.*

Each insight follows: **who needs what → because → but today**.

| # | Insight | Sources | Strength |
|---|---------|---------|----------|
| 1 | **Manual shipment tracking (core problem).** Operators need to record each shipment's progress through inbound, sampling, storage and distribution, *because* supervisors and managers rely on it to coordinate daily work, *but* it is tracked manually on paper, which is slow and hard to follow. | P2, P3, [ ] | [e.g. 3 of 6 participants] |
| 2 | **Sampling step.** Operators need to record when each shipment is sampled, *because* every batch must be tested to comply with pharmaceutical regulations, *but* this adds another manual step. | [ ] | [ ] |
| 3 | **Issue resolution.** Warehouse staff need to spot and resolve operational issues quickly, *because* a delay in one step holds up the following shipments, *but* issues are not recorded in one place, so stuck processes are found late. | P2, [ ] | [ ] |
| 4 | **Efficiency measurement.** Managers need visibility of delays and performance to plan capacity and budgets, *but* delays and issues are not recorded consistently, so efficiency cannot be measured. | P1 (context), [ ] | [ ] |
| 5 | **Inbound/outbound congestion.** Supervisors need to keep goods moving through inbound and outbound areas, *because* overfilled areas slow the whole warehouse, *but* there is no central view of how full these areas are. | [ ] | [ ] |
| 6 | **Delivery planning.** Managers want to schedule deliveries at efficient times, *because* poorly timed deliveries create traffic at the docks, *but* there is no quantitative data to plan with. | [ ] | [ ] |

### Answer to the research question
[Gap between systems, or regulatory requirement? What did participants say?]

### What contradicted our assumptions
[Be honest. This is a strength, not a weakness. Example: "P5 said sampling records must stay on paper because…, so TrackIt only records *that* a sample was taken, not the result."]

## 5. Implications for the product

| Insight | Feature in `product.md` | Priority |
|---------|------------------------|----------|
| 1 | Record a stage change for a shipment (mock scan or select) | Must |
| 2 | "Awaiting sampling" and "Sample taken" stages, time spent waiting for sampling | Must |
| 3 | Report an issue with a category. Open issues stay visible until resolved. Shipments waiting too long are flagged as delayed. | Must |
| 4 | Dashboard: average time per stage, delays, most common issue types | Must |
| 5 | Inbound and outbound area fill (count of shipments vs fictional capacity) | Must |
| 6 | Arrivals and dispatches by hour of day (from fictional data) | Must |
| 4 | 7-day trend of activities and time per shipment | Must |

| Strategy · P1 | **SAP integration** (simulated in the prototype): import shipments and products from SAP, send recorded activities and issues to SAP | Must |

> **SAP integration** is the team's strategic decision and the core purpose of TrackIt. P1 works on IT integration of warehouses and mentioned poor master-data quality, which supports connecting to SAP rather than creating a separate data island. **Ask your interviewees** whether they would want floor data to go into SAP and what would make them trust it, and add their answers here.

**Not supported by evidence, so excluded:** AI issue classification, quarantine management, notifications.

## 6. Ethics and data
- All participants were told this is a university project and agreed to notes being taken.
- Names, companies and sites are anonymised unless written consent was given.
- No confidential company data, documents or photos are stored in this repository.

---

## Evidence-to-feature rationale

| Research / product insight | Prototype feature | Demonstration |
|---|---|---|
| Manual operational recording creates administrative effort | Record activity | Operator records a shipment stage in a few taps |
| Supervisors need visibility of waiting work and delays | Monitor shipment list | Delayed shipments are marked after four hours |
| Issues can be difficult to communicate and follow up | Issue reporting and resolution | Operator reports; supervisor resolves |
| Receiving and dispatch areas can become congested | Area-fill indicator | Monitor shows fictional capacity |
| Managers need measurable operational information | Dashboard metrics | Activities, delays, and issues are aggregated |
| Timing and capacity planning matter | Hourly chart and 7-day trend | Dashboard shows busy periods and change over time |
| SAP remains the system of record | Simulated SAP page | Sending → Sent or Not sent → Retry |

All evidence is preliminary and must remain linked to anonymised interviews in evidence.md. Do not present prototype values as measured real-world outcomes.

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

# Why we created TrackIt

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
