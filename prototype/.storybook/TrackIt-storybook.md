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
