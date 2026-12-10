# TrackIt: Current Architecture

This document describes the implementation currently deployed from `main`.

## 1. Runtime boundary

TrackIt is a front-end-only React application. It runs in the browser with fictional seed data and localStorage.

There is:

- no backend
- no database server
- no external API
- no real SAP connection
- no authentication or server-side authorisation
- no multi-user synchronisation

The GitHub Pages workflow builds `prototype/` and publishes the Vite output.

## 2. Technology stack

| Layer | Current implementation |
|---|---|
| Language | TypeScript |
| UI | React and ReactDOM |
| Build/dev server | Vite |
| Styling | One CSS file: `prototype/src/styles.css` |
| State | React `useState` and `useEffect` inside `prototype/src/main.tsx` |
| Persistence | Browser `localStorage` |
| Charts | CSS bar charts |
| Icons | Emoji/text symbols |
| Tests | Vitest script is configured |
| Component catalogue | Storybook with 20 stories for 5 interface elements (see `design.md`, section 9) |
| Hosting | GitHub Pages |

The current app does not use React Router, Context/useReducer, Recharts, lucide-react, a separate SAP adapter or `@fontsource/inter`.

## 3. Project structure

```text
ESCP-2627DT-B3/
├── .github/workflows/
│   └── deploy-trackit.yml
├── assets/
├── frontend/                 # older/unused version retained in the repository
├── prototype/
│   ├── src/
│   │   ├── main.tsx          # current app, data model, logic and screens
│   │   ├── styles.css        # current visual system and animations
│   │   ├── logic.test.ts     # lightweight tests
│   │   ├── *.stories.tsx     # Storybook stories: StatusBadge, MetricCard, ZoneCard, StageTile, Buttons
│   │   └── vite-env.d.ts
│   ├── package.json
│   ├── index.html
│   ├── vite.config.ts
│   └── tsconfig*.json
├── README.md
├── evidence.md
├── product.md
├── design.md
└── architecture.md
```

The current implementation is intentionally compact. The older `frontend/` folder is not used by the Pages workflow.

## 4. Data model

The app stores an array of shipments:

```ts
type Stage =
  | "Received"
  | "Awaiting sampling"
  | "Sample taken"
  | "Stored"
  | "Picked"
  | "Dispatched";

type ActivityEvent = {
  id: string;
  kind: "stage" | "issue" | "resolution";
  stage?: Stage;
  issueId?: string;
  category?: string;
  description?: string;
  note?: string;
  time: string;
  role: "Operator" | "Supervisor" | "Manager";
  syncStatus: "sent" | "sending" | "failed";
};

type Shipment = {
  id: string;
  product: string;
  temperature?: string;
  events: ActivityEvent[];
};
```

Derived values include:

- current stage: latest stage event
- area: Inbound, Storage or Outbound based on current stage
- waiting hours: current time minus latest stage event
- delayed: waiting time greater than four hours and stage is not Dispatched
- open issues: issue events without a matching resolution
- area labels: Normal, Nearly full or Congested from fictional capacities

Seed data contains SHP-1040 through SHP-1047 and history timestamps generated relative to load time.

## 5. Main event flow

1. The Record screen creates a stage or issue event.
2. The event is appended to the selected shipment.
3. If SAP simulation is online, the event starts as `sending` and becomes `sent` after approximately one second.
4. If SAP simulation is offline, the event is `failed`.
5. Retry keeps it failed while offline; once online it moves through `sending` to `sent`.
6. Monitor and Dashboard derive their views from the same in-memory state.
7. A `useEffect` persists the state to localStorage.

## 6. Commands

Run from `prototype/`:

```bash
npm install
npm run dev
npm test
npm run build
npm run storybook
```

## 7. Deployment

The single Pages workflow is:

`.github/workflows/deploy-trackit.yml`

It builds `prototype/` with Vite and deploys the resulting `prototype/dist` output to GitHub Pages. The repository Pages URL is:

`https://yiwenliu-png.github.io/ESCP-2627DT-B3/`

## 8. Security and compliance boundaries

- All data is fictional.
- The role selector is not authentication or access control.
- No secrets, API keys or real credentials belong in the repository.
- SAP is explicitly simulated.
- TrackIt does not create official batch, inventory, serial-number, release or quality records.
- Any real deployment would require server-side permissions, auditability, data protection, validated interfaces and Quality/IT review.
