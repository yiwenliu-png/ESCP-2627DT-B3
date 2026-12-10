# TrackIt: Current Design System and Interaction Notes

This document describes the visual system that is actually implemented in the current prototype. It is intentionally smaller than a production design system.

## 1. Design direction

TrackIt should feel calm, clear and operational for a warehouse setting. The interface is mobile-first and uses text, icons/emoji and colour together so colour is not the only status signal.

The product name is **TrackIt**. No real company branding, logos or corporate colour systems are used.

## 2. Implemented visual tokens

The current implementation keeps these values in `prototype/src/styles.css`:

| Purpose | Current value |
|---|---|
| Main text/navy | `#142f49` |
| Operator accent | `#1767d9` |
| Supervisor accent | `#087c76` |
| Manager accent | `#c04483` |
| Page background | `#f7f9fb` |
| Secondary text | `#708090` |
| Borders | `#dfe7ee`, `#e1e9ef` |
| Soft accent backgrounds | role-specific `--soft` variables |
| Card radius | `18px` |
| Control radius | approximately `10–12px` |
| Main action height | at least `48px` |

The implementation uses a system font stack beginning with Inter when available. It does not currently import `@fontsource/inter`.

## 3. Role accents

- **Operator:** blue accent; Record view
- **Supervisor:** teal accent; Monitor view
- **Manager:** pink accent; Dashboard view

Changing the header selector updates the role accent and automatically selects the corresponding home tab. The selector is a simulated presentation control, not a login.

## 4. Implemented screens and components

### Record

- Shipment selector for SHP-1040–SHP-1047
- Product and optional 2–8 °C badge
- Waiting time
- Simulate scan button
- Stage progress bar and stage tiles
- Save activity button
- Issue category chips and description field

### Monitor

- Delayed, open-issue, inbound-fill and outbound-fill metrics
- Inbound, Storage and Outbound zone cards
- Search and filters
- Shipment rows with stage progress and badges
- Empty state and Clear filters action
- Shipment detail timeline and issue resolution flow

### Dashboard

- Today / 7 days toggle
- Metric cards
- CSS bar charts for activity trend, stage waiting time and issue categories
- Rule-based insight text
- Fictional-data footnote

### SAP

- Connected/Offline indicator
- Offline simulation switch
- Sent, Sending and Not sent counts
- Outbox rows and Retry/Retry all actions

## 5. Interaction and animation rules

The current CSS includes lightweight, non-essential motion:

- Screen content fades and moves in on load
- Cards, metrics and shipment rows appear with a short stagger
- Toasts animate in
- The scan button shows a moving scan line while scanning
- Progress segments animate when filled
- Buttons and cards lift slightly on hover
- `prefers-reduced-motion: reduce` disables the animations and transitions

The animation supports feedback; it does not carry essential information.

## 6. Responsive behaviour

- **Mobile:** single-column layout, compact header, bottom navigation, two-column stage tiles
- **Tablet:** wider card layout while retaining bottom navigation
- **Desktop:** centered content, three-column shipment rows and dashboard charts

The primary presentation target is **390 × 844**. Touch controls should remain easy to select.

## 7. Status wording

Use explicit labels:

- Stage name, for example **Sample taken**
- **Delayed** or **Delayed after 4 h**
- **Open issue** / **Resolved**
- **Sending…**
- **Sent to SAP**
- **Not sent · Retry**
- **Connected** / **Offline**

## 8. Known design-system boundaries

The current prototype does not yet implement the older plan for `src/styles/tokens.css`, lucide-react icons or a desktop sidebar. Those are future improvements, not current acceptance criteria.

## 9. Storybook

Storybook documents the main TrackIt interface elements. Start it from `prototype/` with `npm run storybook` and open http://localhost:6006.

Each story reproduces the markup and CSS classes used in `prototype/src/main.tsx` and imports `styles.css`, so it looks the same as the app.

| Component | Stories | Used on |
|---|---|---|
| TrackIt/StatusBadge | Delayed, Issue, Sending…, Sent to SAP, Not sent · Retry | Monitor rows, SAP outbox |
| TrackIt/MetricCard | Delayed after 4 h, Open issues, Inbound fill, Activities · 7 days | Monitor, Dashboard, Shipment detail |
| TrackIt/ZoneCard | Normal, Nearly full, Congested | Monitor |
| TrackIt/StageTile | Default, Suggested and chosen, Disabled after dispatch | Record |
| TrackIt/Buttons | Primary (Operator, Supervisor), Secondary, Issue chip, Issue chip selected | Record, Shipment detail |

Controls let you switch the role accent (blue, teal, pink) and the badge or button variant.
