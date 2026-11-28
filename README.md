# TrackIt

**Shipment tracking for internal pharmaceutical warehouses, integrated with SAP.**  
ESCP Digital Transformation 2026/27 · Group B3

> ⚠️ University prototype with **fictional data only**. TrackIt does not replace SAP, a WMS or any regulated record, and is not a validated GxP system. The SAP connection is **simulated** inside the app.

## What TrackIt demonstrates

- **Record:** capture a shipment stage, simulate a scan, and report categorized issues.
- **Monitor:** search and filter shipments, inspect waiting time, see congestion, open shipment history, and resolve issues with a follow-up note.
- **Dashboard:** see activity, delays, open issues, stage waiting time, issue categories and a 7-day trend calculated from demo events.
- **SAP simulation:** see Connected, Offline, Sending, Sent and Not sent states, then retry failed events when online.
- **Mobile-first:** designed for the 390 × 844 presentation viewport with touch-friendly controls.

All data is fictional and stored locally in the browser. There is no backend or external API.

## Documents

| File | Contents |
|------|----------|
| [evidence.md](evidence.md) | User research and key insights |
| [product.md](product.md) | PRD: Strategy, Scope, Structure, Skeleton |
| [design.md](design.md) | Design system, storyboard, Storybook |
| [architecture.md](architecture.md) | Technology stack and project structure |
| [PROMPTS.md](PROMPTS.md) | How we used agentic coding |

## Run it locally

**You need:** [Node.js](https://nodejs.org) 22 LTS (or 20.19+) and Git.

```bash
git clone https://github.com/yiwenliu-png/ESCP-2627DT-B3.git
cd ESCP-2627DT-B3/prototype
npm install
npm run dev
```

Open **http://localhost:5173**. For mobile QA, use Chrome DevTools → Device toolbar → **390 × 844**.

**Tests:**

```bash
npm test
npm run build
```

**Storybook:**

```bash
npm run storybook
```

Storybook setup is maintained by the team.

## 2-minute demo

1. Keep the **Operator** role selected. On **Record**, select **SHP-1042**, choose **Sample taken**, and press **Save activity**.
2. In the issue form, choose **Damaged packaging** and press **Report issue**.
3. Switch to **Supervisor** and open **Monitor**. Use **Issues only** if needed, then open **SHP-1042**.
4. In shipment detail, enter a short follow-up note and press **Mark as resolved**.
5. Open **SAP**, switch on **Simulate SAP offline**, return to Record and save another activity. Open SAP again to show **Not sent · Retry**.
6. Switch SAP back online and press **Retry**. The event changes to **Sending…** and then **Sent to SAP**.
7. Switch to **Manager** and open **Dashboard**. The activity, issue and delay metrics are computed from the shared demo data.

Use **Reset demo data** in the header to restart the presentation.

## Live prototype

[Open the TrackIt live prototype](https://yiwenliu-png.github.io/ESCP-2627DT-B3/)

![TrackIt phone prototype](assets/trackit-phone-prototype.png)

### Open it on a phone

1. Open the live prototype link in Safari or Chrome.
2. Add it to your Home Screen if you want an app-like shortcut.
3. Use the bottom navigation to try Record, Monitor, Dashboard and SAP.
4. Use the fictional shipment **SHP-1042** for the presentation.

## Limitations

Simulated scanning, roles and SAP integration; no login or backend; fictional data only; operational estimates are not validated metrics.

## Team

Team contributions are recorded through the meaningful commit history in this repository.
