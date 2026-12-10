import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  framework: { name: "@storybook/react-vite", options: {} }
};

export default config;
/* 
# TrackIt — Storybook

ESCP Business School | Digital Transformation 2026/27
Group B3

## 1. Design Foundations

TrackIt follows a mobile-first design approach, prioritising
operational efficiency, accessibility, consistency and clarity
across three warehouse user roles.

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

Congestion thresholds are prototype assumptions and have
not been validated against real warehouse capacity data.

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
- Manager primary button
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
Their implementation and behaviour must be verified before
being described as completed Storybook components.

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

- Metrics reflect the selected reporting period.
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
- Role selection is not an authentication or access-control
  mechanism.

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

When the Operator selects "Sample taken" and presses
"Save activity",

Then the activity is recorded in the local demo state.

### Scenario 2 — Resolve an Issue

Given a shipment has an open issue,

When the Supervisor enters a follow-up note and marks
the issue as resolved,

Then the issue status changes to resolved.

### Scenario 3 — Simulated SAP Failure

Given the simulated SAP connection is offline,

When an Operator records an activity,

Then the event displays "Not sent" and remains available
for retry.

When connectivity is restored and Retry is selected,

Then the event progresses through "Sending" to
"Sent to SAP".

### Scenario 4 — Manager Dashboard

Given the Manager role is selected,

When the Dashboard opens,

Then the displayed indicators reflect the shared
local demo data.

### Scenario 5 — Empty Search Results

Given no shipments match the selected filters,

Then an empty state is displayed with an option
to clear the filters.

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

These criteria are intended validation checks rather than
claims of verified accessibility compliance.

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

Additional proposed stories should reuse existing application
markup, CSS classes and shared components.

Storybook demo states should remain isolated from the
main application state.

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

The Storybook documents the visual language, reusable
components and interaction patterns of the prototype.

The prototype does not provide:

- Real SAP integration
- External API connections
- Real pharmaceutical shipment data
- Production authentication
- Production-level security
- Validated industrial performance indicators

The purpose is to explore user value, usability and
technical feasibility before considering production
implementation.

## 10. References

- TrackIt product.md
- TrackIt evidence.md
- TrackIt architecture.md
- TrackIt design.md
- TrackIt prototype/src/styles.css
- TrackIt GitHub repository
- ESCP Digital Transformation Workshop,
  Dr. David M. Lehmann, 28 October 2026

Live prototype:
https://yiwenliu-png.github.io/ESCP-2627DT-B3/

Repository:
https://github.com/yiwenliu-png/ESCP-2627DT-B3 
*/

