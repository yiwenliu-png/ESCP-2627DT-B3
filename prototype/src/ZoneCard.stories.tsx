import type { Meta, StoryObj } from "@storybook/react-vite";
import "./styles.css";

// Same markup, thresholds and CSS classes as the Zone component in main.tsx.
const areaLabel = (count: number, capacity: number) =>
  count / capacity >= 0.9 ? "Congested" : count / capacity >= 0.75 ? "Nearly full" : "Normal";

type Props = { name: string; count: number; capacity: number };
const ZoneCard = ({ name, count, capacity }: Props) => {
  const pct = Math.min(100, (count / capacity) * 100);
  const label = areaLabel(count, capacity);
  return (
    <div className="app role-teal" style={{ minHeight: "auto", padding: 24, maxWidth: 360 }}>
      <section className="zone card">
        <b>{name} zone</b>
        <strong>{count}/{capacity}</strong>
        <div className="fill"><i className={label.toLowerCase().replace(" ", "-")} style={{ width: pct + "%" }} /></div>
        <small>{label}</small>
      </section>
    </div>
  );
};

const meta = { title: "TrackIt/ZoneCard", component: ZoneCard } satisfies Meta<typeof ZoneCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Normal: Story = { args: { name: "Inbound", count: 4, capacity: 12 } };
export const NearlyFull: Story = { args: { name: "Storage", count: 9, capacity: 12 } };
export const Congested: Story = { args: { name: "Outbound", count: 9, capacity: 10 } };
