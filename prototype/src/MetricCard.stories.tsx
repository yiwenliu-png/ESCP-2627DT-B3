import type { Meta, StoryObj } from "@storybook/react-vite";
import "./styles.css";

// Same markup and CSS classes as the Metric component in main.tsx.
type Props = { value: string; label: string; icon: string; role: "role-blue" | "role-teal" | "role-pink" };
const MetricCard = ({ value, label, icon, role }: Props) => (
  <div className={"app " + role} style={{ minHeight: "auto", padding: 24, maxWidth: 220 }}>
    <div className="metric"><span className="metric-icon">{icon}</span><strong>{value}</strong><span>{label}</span></div>
  </div>
);

const meta = {
  title: "TrackIt/MetricCard",
  component: MetricCard,
  argTypes: { role: { control: "select", options: ["role-blue", "role-teal", "role-pink"] } }
} satisfies Meta<typeof MetricCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DelayedAfter4h: Story = { args: { value: "2", label: "Delayed after 4 h", icon: "⏱", role: "role-teal" } };
export const OpenIssues: Story = { args: { value: "1", label: "Open issues", icon: "⚠", role: "role-teal" } };
export const InboundFill: Story = { args: { value: "4/12", label: "Inbound fill", icon: "↓", role: "role-teal" } };
export const Activities: Story = { args: { value: "24", label: "Activities · 7 days", icon: "✦", role: "role-pink" } };
