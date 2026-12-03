# TrackIt

**Shipment tracking for internal pharmaceutical warehouses**  
ESCP Digital Transformation 2026/27 · Group B3

> University prototype with fictional data only. TrackIt does not replace SAP, a WMS or any regulated record. SAP is simulated locally inside the browser.

## Current prototype

TrackIt is a mobile-first React/Vite prototype for a fictional warehouse workflow.

- **Record:** choose one of eight fictional shipments, simulate a scan, record a stage and report an issue.
- **Monitor:** switch to the Supervisor role, search and filter shipments, inspect waiting time and area fill, open shipment history, and resolve issues with a follow-up note.
- **Dashboard:** switch to Manager to see activity, delays, open issues, stage waiting-time estimates, issue categories and a seven-day activity trend.
- **SAP simulation:** switch the simulated SAP connection offline, create an event, see **Not sent · Retry**, then reconnect and retry it.
- **Role switcher:** the header role selector is a presentation control, not authentication or security. Operator opens Record, Supervisor opens Monitor and Manager opens Dashboard.

All state is stored in browser `localStorage`. There is no backend, external API, real SAP connection or real data.

## Documents

| File | Contents |
|------|----------|
| [evidence.md](evidence.md) | User research and key insights |
| [product.md](product.md) | Current product requirements and prototype scope |
| [design.md](design.md) | Current visual system, layout and interaction rules |
| [architecture.md](architecture.md) | Implemented technology stack and data model |
| [PROMPTS.md](PROMPTS.md) | Agentic coding prompts and project history |

## Run locally

Requirements: Node.js 20.19+ or 22 LTS, npm and Git.

```bash
git clone https://github.com/yiwenliu-png/ESCP-2627DT-B3.git
cd ESCP-2627DT-B3/prototype
npm install
npm run dev
```

Open the local URL shown by Vite, normally **http://localhost:5173**.

Useful checks:

```bash
npm test
npm run build
```

Storybook is available through the existing project script:

```bash
npm run storybook
```

For mobile QA, use Chrome DevTools → Device toolbar → **390 × 844**.

## Two-minute demo

1. Keep **Operator** selected. On Record, choose **SHP-1042**, choose **Sample taken**, and select **Save activity**.
2. In **Report an issue**, choose **Damaged packaging**, optionally add a description, and select **Report issue**.
3. Switch the header role to **Supervisor**. The app opens Monitor automatically. Select **Issues only** if needed and open SHP-1042.
4. Enter a short follow-up note and select **Mark as resolved**.
5. Open **SAP**, switch on **Simulate SAP offline**, return to Record and save another activity.
6. Open SAP again: the new event shows **Not sent · Retry**. Switch offline mode off and select **Retry**. It changes to **Sending…**, then **Sent to SAP**.
7. Switch the role to **Manager**. The app opens Dashboard and recalculates the metrics from the shared local demo data.

Select **Reset** in the header to restore the fictional seed data.

## Live prototype

[Open the TrackIt live prototype](https://yiwenliu-png.github.io/ESCP-2627DT-B3/)

![TrackIt phone prototype](assets/trackit-phone-prototype.png)

### Open it on a phone

1. Open the live prototype link in Safari or Chrome.
2. Use the role selector and the bottom navigation.
3. Add the page to the Home Screen if you want an app-like shortcut.
4. Use **SHP-1042** for the presentation demo.

## Known prototype boundaries

- Role switching is simulated and does not provide authentication or access control.
- The visual system is implemented in the current `prototype/src/styles.css`; the planned design-system files described in older documents are not part of this version.
- Charts are lightweight CSS bar charts, not Recharts.
- Data is fictional, local and resettable; metrics are operational estimates, not validated measurements.
