# TrackIt — Storybook

ESCP Business School | Digital Transformation 2026/27
Group B3

## 1. Design Foundations

TrackIt follows a mobile-first design approach, prioritising operational efficiency, accessibility, consistency and clarity across three warehouse user roles.

### 1.1 Colour Palette

| Token | HEX | Purpose |
|---|---|---|
| Operator | #1767D9 | Operator actions |
| Supervisor | #087C76 | Monitoring and supervision |
| Manager | #C04483 | Analytics and reporting |
| Primary Text | #142F49 | Headings and body text |
| Secondary Text | #708090 | Supporting information |
| Background | #F7F9FB | Application background |
| Border | #DFE7EE | Component separation |
| Secondary Border | #E1E9EF | Visual hierarchy |

Role-specific colours reinforce navigation and user orientation.
Colour must not be the only indicator of operational status.

### 1.2 Typography

- Primary font: Inter
- Fallback: System sans-serif
- Headings: Clear visual hierarchy
- Body text: Optimised for mobile readability
- Supporting text: Secondary text colour
- Metric values: Prominent and easily identifiable

### 1.3 Layout and Shape

- Mobile-first responsive layout
- Reference viewport: 390 × 844 px
- Card border radius: 18 px
- Control border radius: 10–12 px
- Primary action height: Minimum 48 px
- Consistent spacing and visual hierarchy

Existing design tokens are maintained in:

`prototype/src/styles.css`

## 2. Component Library

### 2.1 StatusBadge

Purpose:
Communicate shipment, issue and SAP synchronisation statuses.

| Variant | Meaning |
|---|---|
| Delayed | Shipment requires attention |
| Issue | An operational issue is open |
| Sending | Event synchronisation is in progress |
| Sent to SAP | Simulated synchronisation succeeded |
| Not sent | Simulated synchronisation failed |

Acceptance criteria:

- Every status includes a readable text label.
- Status remains understandable without colour.
- Status changes reflect the underlying demo state.

### 2.2 MetricCard

Purpose:
Display operational indicators in a compact format.

Variants:

- Delayed shipments
- Open issues
- Inbound fill
- Recorded activities

Acceptance criteria:

- Metric values and labels remain readable on mobile.
- Values reflect the relevant local demo data.
- Cards maintain consistent visual hierarchy.

### 2.3 ZoneCard

Purpose:
Communicate estimated warehouse congestion.

| Variant | Description |
|---|---|
| Normal | Zone operates below the warning threshold |
| Nearly full | Zone approaches estimated capacity |
| Congested | Zone requires operational attention |

Acceptance criteria:

- Display the zone name and estimated fill percentage.
- Communicate congestion through text and visual indicators.
- Use fictional warehouse data only.

Congestion thresholds are prototype assumptions and have not been validated against real warehouse capacity data.

### 2.4 StageTile

Purpose:
Allow operators to select and record shipment activities.

| State | Behaviour |
|---|---|
| Default | Available for selection |
| Suggested | Recommended next activity |
| Chosen | Currently selected activity |
| Disabled | Activity cannot be selected |

Acceptance criteria:

- Selected activities are visually distinguishable.
- Disabled activities cannot be selected.
- Selection does not create an event until the user saves it.

### 2.5 Buttons

Purpose:
Provide consistent and recognisable interaction controls.

Variants:

- Operator primary button
- Supervisor primary button
- Manager primary button (proposed additional story)
- Secondary button
- Issue category chip
- Selected issue category chip

Acceptance criteria:

- Primary buttons follow the active role colour.
- Selected chips are visually distinguishable.
- Primary actions have a minimum height of 48 px.
- Interactive controls support visible keyboard focus.

## 3. Proposed Additional Story Coverage

The following stories extend the existing component catalogue.
Their implementation and behaviour must be verified before being described as completed Storybook components.

### 3.1 ShipmentSelector

Variants:

- Default selection
- Selected shipment
- Simulated scan

Expected behaviour:

- Selecting a shipment updates the displayed shipment.
- Simulated scanning uses fictional shipment identifiers.
- No real camera access is required.

### 3.2 ShipmentRow

Variants:

- Normal shipment
- Delayed shipment
- Shipment with an open issue

Expected behaviour:

- Display the shipment identifier and current stage.
- Communicate relevant operational statuses.
- Allow users to access shipment details.

### 3.3 MonitorFilters

Variants:

- Default shipment list
- Search results
- Issues-only filter
- Empty results

Expected behaviour:

- Filters update the displayed shipment list.
- Empty results provide clear feedback.
- Clearing filters restores the unfiltered list.

### 3.4 IssueForm

Variants:

- Default form
- Category selected
- Optional description entered
- Submitted issue

Expected behaviour:

- The selected category is visually identifiable.
- Submitting an issue updates the local demo state.
- The interface communicates the submission outcome.

### 3.5 IssueResolution

Variants:

- Open issue
- Follow-up note entered
- Resolved issue

Expected behaviour:

- Supervisors can document follow-up actions.
- Resolving an issue updates its local status.
- Resolved issues are visually distinguishable.

### 3.6 Dashboard

Variants:

- Today
- Last seven days
- Activity trends
- Waiting-time indicators
- Issue categories

Expected behaviour:

- Only the Activities metric changes with the selected reporting period; the seven-day trend and other indicators retain their documented scope.
- Charts remain readable on mobile devices.
- All displayed information uses fictional data.
- Waiting-time indicators are treated as prototype estimates.

### 3.7 SAPOutbox

Variants:

- Connected
- Offline
- Sending
- Sent to SAP
- Failed synchronisation
- Retry

Expected behaviour:

- Offline events remain unsent.
- Failed events provide a retry option.
- Restoring connectivity allows simulated synchronisation.
- No real SAP connection or external API is used.

### 3.8 Navigation

Navigation destinations:

- Record
- Monitor
- Dashboard
- SAP

Expected behaviour:

- The active destination is visually distinguishable.
- Changing roles opens the corresponding home screen.
- Navigation remains accessible on mobile devices.
- Role selection is not an authentication or access-control mechanism.

## 4. Role-Based Design

### Operator

Accent colour: #1767D9

Primary activities:

- Select shipments
- Record shipment progress
- Report operational issues

Design priorities:

- Fast interaction
- Large touch targets
- Minimal administrative complexity

### Supervisor

Accent colour: #087C76

Primary activities:

- Monitor warehouse operations
- Identify delayed shipments
- Review and resolve issues

Design priorities:

- Operational visibility
- Clear prioritisation
- Accessible status indicators

### Manager

Accent colour: #C04483

Primary activities:

- Review operational indicators
- Analyse activity trends
- Monitor warehouse performance

Design priorities:

- Clear data visualisation
- Consistent reporting
- Readable performance indicators

## 5. Acceptance Scenarios

### Scenario 1 — Record an Activity

Given an Operator selects shipment SHP-1042,

When the Operator selects "Sample taken" and presses "Save activity",

Then the activity is recorded in the local demo state.

### Scenario 2 — Resolve an Issue

Given a shipment has an open issue,

When the Supervisor enters a follow-up note and marks the issue as resolved,

Then the issue status changes to resolved.

### Scenario 3 — Simulated SAP Failure

Given the simulated SAP connection is offline,

When an Operator records an activity,

Then the event displays "Not sent" and remains available for retry.

When connectivity is restored and Retry is selected,

Then the event progresses through "Sending" to "Sent to SAP".

### Scenario 4 — Manager Dashboard

Given the Manager role is selected,

When the Dashboard opens,

Then the displayed indicators reflect the shared local demo data.

### Scenario 5 — Empty Search Results

Given no shipments match the selected filters,

Then an empty state is displayed with an option to clear the filters.

## 6. Accessibility and Responsive Design

The following criteria define the intended quality checks:

- Meaningful labels for interactive controls.
- Visible keyboard focus.
- Sufficient text and background contrast.
- Status indicators that do not rely exclusively on colour.
- Minimum 48 px height for primary actions.
- Clear disabled states.
- Support for reduced-motion preferences.
- No unnecessary horizontal scrolling.
- Readable charts and metrics across screen sizes.

Reference test environments:

- Mobile: 390 × 844 px
- Tablet
- Desktop

These criteria are intended validation checks rather than claims of verified accessibility compliance.

## 7. Running Storybook

Navigate to the prototype directory:

```bash
cd prototype
npm install
npm run storybook
```

Open Storybook in a browser:

http://localhost:6006

The existing documented Storybook covers:

- StatusBadge
- MetricCard
- ZoneCard
- StageTile
- Buttons

Additional proposed stories should reuse existing application markup, CSS classes and shared components.

Storybook demo states should remain isolated from the main application state.

## 8. Quality Assurance Checklist

- [ ] Verify that Storybook launches successfully.
- [ ] Verify all existing component stories.
- [ ] Implement and test proposed additional stories.
- [ ] Compare component styling with the live prototype.
- [ ] Verify role-specific colours.
- [ ] Test mobile responsiveness.
- [ ] Test keyboard navigation and focus states.
- [ ] Test disabled and selected component states.
- [ ] Verify simulated SAP failure and retry behaviour.
- [ ] Confirm that all data is fictional.
- [ ] Confirm that no external APIs are used.
- [ ] Verify the Storybook build.
- [ ] Commit final changes to GitHub.

## 9. Prototype Limitations

TrackIt follows a Build to Learn approach.

The Storybook documents the visual language, reusable components and interaction patterns of the prototype.

The prototype does not provide:

- Real SAP integration
- External API connections
- Real pharmaceutical shipment data
- Production authentication
- Production-level security
- Validated industrial performance indicators

The purpose is to explore user value, usability and technical feasibility before considering production implementation.

## 10. References

- TrackIt product.md
- TrackIt evidence.md
- TrackIt architecture.md
- TrackIt design.md
- TrackIt prototype/src/styles.css
- TrackIt GitHub repository
- ESCP Digital Transformation Workshop, Dr. David M. Lehmann, 28 October 2026

Live prototype:
https://yiwenliu-png.github.io/ESCP-2627DT-B3/

Repository:
https://github.com/yiwenliu-png/ESCP-2627DT-B3


## 11. Detailed story matrix and traceability

The existing catalogue is documented as 20 stories across five families in architecture.md. The following matrix specifies additional coverage; it is not a report of executed tests. Use the existing markup in main.tsx and styles.css rather than introducing a parallel design system.

| Story | Fixture / action | Expected result | PRD |
|---|---|---|---|
| Role/Operator | Select Operator | Blue accent; Record opens | F1 |
| Role/Supervisor | Select Supervisor | Teal accent; Monitor opens | F1 |
| Role/Manager | Select Manager | Pink accent; Dashboard opens | F1 |
| Shipment/Scan | Simulate scan | Scanning… then SHP-1042 selected | US1 |
| Shipment/Temperature | Fixture with 2–8 °C | Temperature label visible | F2 |
| Stage/Suggested | Awaiting sampling | Sample taken preselected | US2 |
| Stage/Repeat | Select current stage, save | Confirmation required | F2 |
| Stage/Skip | Select a later non-next stage | Confirmation required | F2 |
| Stage/Reverse | Select earlier stage | Confirmation required | F2 |
| Stage/Cancel | Cancel confirmation | No event added | F2 |
| Stage/Dispatched | Completed shipment | Stage tiles disabled; save blocked | US2 |
| Issue/OtherEmpty | Other, no description | No event; description requested | US3 |
| Issue/Multiple | Two issue events | Both remain in history | F4 |
| Monitor/Boundary4h | Waiting exactly 4 h | Not delayed | F3 |
| Monitor/Over4h | Waiting over 4 h, not dispatched | Delayed badge and count | US4 |
| Monitor/Dispatched | Dispatched, waiting over 4 h | Not delayed | F3 |
| Zone/Below75 | 74% illustrative fixture | Normal | F3 |
| Zone/At75 | 75% illustrative fixture | Nearly full | F3 |
| Zone/At90 | 90% illustrative fixture | Congested | F3 |
| Filter/CaseInsensitive | Search lowercase shipment ID | Matching shipment shown | F5 |
| Filter/Empty | No matches | Clear filters available | F5 |
| Resolution/EmptyNote | Resolve with no note | Issue stays open | US5 |
| Resolution/ValidNote | Resolve with note | Matching issue resolved; timeline updated | US5 |
| Dashboard/Period | Today → 7 days | Activities count changes; other charts unchanged | F6 |
| SAP/Offline | Save event offline | Not sent · Retry | US7 |
| SAP/RetryOffline | Retry while offline | Event remains failed | F7 |
| SAP/RetryOnline | Reconnect and retry | Sending… then Sent to SAP after about 1 s | F7 |
| SAP/RetryAll | Several failed events, online | Failed events progress to sent | F7 |
| Reset/Seed | Reset demo | Seed restored; SHP-1042 selected | F8 |

## 12. Screen-level composition

| Screen | Component composition | Primary action | Feedback |
|---|---|---|---|
| Record | Shipment selector, product/temperature label, waiting time, progress bar, stage tiles, issue form | Save activity / Report issue | Toast or confirmation |
| Monitor | Four metrics, three zone cards, search, filters, shipment rows | Open shipment | Empty state when no matches |
| Shipment detail | Current stage, waiting time, open issues, timeline, note field | Mark as resolved | Validation or resolution toast |
| Dashboard | Period toggle, metrics, three CSS bar charts, rule-based insight | Change activity period | Updated activity count |
| SAP | Connection indicator, offline switch, counts, outbox rows | Retry / Retry all | Sending, sent or failed status |

### 12.1 Stage progression

```mermaid
flowchart LR
 A[Received] --> B[Awaiting sampling] --> C[Sample taken] --> D[Stored] --> E[Picked] --> F[Dispatched]
```

The next stage is suggested. Repeated, skipped or backward stages require confirmation. Dispatch prevents further stage recording.

### 12.2 Synchronisation states

```mermaid
stateDiagram-v2
 [*] --> Sending: Save online
 [*] --> Failed: Save offline
 Sending --> Sent: Simulated completion
 Failed --> Sending: Retry online
 Failed --> Failed: Retry offline
```

These are local simulation states, not actual SAP acknowledgements.

## 13. Content and feedback specification

Use the existing wording consistently across stories and screens.

| Situation | Label or documented example | Behaviour |
|---|---|---|
| Successful save | Activity recorded · Sending to SAP… | Short confirmation toast |
| Missing Other description | Please describe the issue. | No issue created |
| Missing resolution note | Request a follow-up note | Issue stays open |
| No matches | Clear filters | Restore unfiltered list |
| Failed sync | Not sent · Retry | Keep event locally |
| Connection | Connected / Offline | Explicit text, not colour alone |
| Prototype context | Prototype · fictional data | Retain disclaimer |

Issue categories: Damaged packaging; Missing/unreadable label; Temperature concern; Documentation mismatch; Other. A description is mandatory only for Other. A resolution requires a follow-up note.

## 14. Design QA and accessibility protocol

The following are proposed checks, not verified compliance claims.

| Check | Method | Pass condition |
|---|---|---|
| Mobile layout | 390 × 844 viewport | No unintended horizontal overflow; two-column stage tiles |
| Tablet | Wider viewport | Bottom navigation retained |
| Desktop | Wide viewport | Centered layout; three-column shipment rows and charts |
| Keyboard | Tab, Shift+Tab, Enter, Space | Controls reachable, focus visible, appropriate activation |
| Contrast | Measure actual rendered foreground/background pairs | WCAG AA target: 4.5:1 normal text, 3:1 large text |
| Reduced motion | Enable prefers-reduced-motion | Non-essential animations disabled |
| Feedback | Trigger success and validation errors | Messages understandable without colour |
| Touch | Inspect primary actions | At least 48 px height |
| Data isolation | Reset or reload story fixtures | No mutation of live application demo data |

The documented secondary text #708090 on #F7F9FB has approximately 3.9:1 contrast, below the proposed AA target for normal text. Consider a darker secondary text token after checking the actual rendered styles. This is a proposed change, not an implemented token.

## 15. Storybook implementation and publication

Keep the current five story families and their existing CSS imports. For additional stories, use deterministic fictional fixtures, explicit story names and role controls. Avoid relying on the application's localStorage; use isolated story state. Where markup is duplicated, compare against main.tsx to prevent visual drift. Extract shared components only if the team has time to verify the app still works.

From prototype/ run npm install, npm run storybook, npm test and npm run build. Inspect package.json for the static Storybook build script (commonly build-storybook); use the actual configured command. If publishing on GitHub Pages, preserve the existing application deployment and publish the static Storybook output in a separate subdirectory, e.g. /storybook/. This is a proposed deployment path, not a live URL. Verify both the application and Storybook after deployment.

## 16. Validation record

| Area | Evidence required | Status |
|---|---|---|
| Existing 20 stories | Storybook opens; catalogue inspected | Pending execution |
| Additional stories | Source files and rendered variants | Proposed |
| Interaction scenarios | Manual or automated test results | Pending execution |
| Accessibility | Contrast and keyboard checks | Pending execution |
| Static publication | Successful build and public URL | Pending execution |

Source basis: design.md sections 2–9; product.md sections 2.3–2.5 and 3.2–3.3; architecture.md sections 2–5; README.md. No new user research or test results are claimed.

---

# Appendix A — Original design.md Storybook extension

The following section is retained as a standalone extract for insertion after section 9 of design.md. It overlaps intentionally with the expanded specification above.

# TrackIt — Storybook extension
ESCP Digital Transformation 2026/27 · Group B3

Append this section to the existing `design.md` after section 9. It is a proposed coverage specification, not a claim that every story is implemented.

## 9.1 Foundations
TrackIt uses a mobile-first operational interface. Role accents: Operator `#1767d9`, Supervisor `#087c76`, Manager `#c04483`. Main text `#142f49`, background `#f7f9fb`, secondary text `#708090`, borders `#dfe7ee` / `#e1e9ef`. Use the existing role-specific soft tokens and system font stack beginning with Inter. Cards use 18px radii, controls 10–12px, primary actions at least 48px high. Reuse `prototype/src/styles.css` rather than duplicating tokens.

## 9.2 Story catalogue

| Story group | Variants / scenarios | Expected behaviour |
|---|---|---|
| StatusBadge | Delayed, Issue, Sending, Sent, Not sent | Explicit wording remains visible without relying on colour. |
| MetricCard | Delays, open issues, inbound fill, activities | Label and value remain readable at mobile width. |
| ZoneCard | Normal, nearly full, congested | Show fill estimate and status; use fictional values. |
| StageTile | Default, suggested, chosen, disabled after dispatch | Selection is visible; disabled tile cannot change stage. |
| Buttons | Primary by role, secondary, issue chip, selected chip | Role accent follows the active role; selected state is distinguishable. |
| ShipmentSelector (proposed) | Default, selected SHP-1042, simulated scan | Selection updates the displayed shipment; no camera access. |
| ShipmentRow (proposed) | Normal, delayed, open issue | Display stage and status; open shipment details. |
| MonitorFilters (proposed) | Search, issues only, empty results | Clear filters restores the unfiltered list. |
| IssueForm (proposed) | Category chosen, optional description, submitted | Report issue updates local demo state. |
| IssueResolution (proposed) | Open, follow-up note, resolved | Mark as resolved updates the issue state. |
| Dashboard (proposed) | Today, 7 days, trend, waiting time, issue categories | Charts fit viewport; values are fictional estimates. |
| SAPOutbox (proposed) | Connected, offline, failed, sending, sent | Offline event is not sent; reconnect and retry updates state. |
| Navigation (proposed) | Record, Monitor, Dashboard, SAP | Role change selects corresponding home tab; navigation is not access control. |

## 9.3 Acceptance scenarios
- Given Operator and SHP-1042, when Sample taken is selected and Save activity is pressed, then the demo activity is recorded locally.
- Given an open issue, when Supervisor enters a follow-up note and marks it resolved, then the issue is shown as resolved.
- Given offline simulation is enabled, when an activity is recorded, then the SAP outbox shows Not sent · Retry. When connectivity is restored and Retry is pressed, then the event progresses through Sending… to Sent to SAP.
- Given Manager is selected, then Dashboard opens and reflects shared local demo data.
- Given no matching shipments, then an empty state and Clear filters action are available.

## 9.4 Quality checklist
- Test 390 × 844, tablet and desktop; keep bottom navigation visible and charts free of horizontal overflow.
- Verify keyboard operation, visible focus, meaningful labels, contrast and disabled controls. These are proposed checks, not verified compliance claims.
- Honour reduced-motion preferences; animation is never essential to understanding a state.
- Use fictional data only; no external APIs, actual SAP connection, camera or authentication.
- Reset demo data before repeating scenarios; verify persistence after refresh.

## 9.5 Run and maintain
From `prototype/`, run `npm install` then `npm run storybook`. Open `http://localhost:6006`. Existing documented stories cover StatusBadge, MetricCard, ZoneCard, StageTile and Buttons. Implement additional proposed stories using existing markup/classes or extracted shared components; isolate demo state from the live prototype. Verify the Storybook build before committing. This extension has not been executed against the repository.

## Sources
- https://github.com/yiwenliu-png/ESCP-2627DT-B3/blob/main/design.md
- https://github.com/yiwenliu-png/ESCP-2627DT-B3/blob/main/prototype/PRESENTATION.md
- https://github.com/yiwenliu-png/ESCP-2627DT-B3
- ESCP Digital Transformation workshop, 28 October 2026, slide 2.
