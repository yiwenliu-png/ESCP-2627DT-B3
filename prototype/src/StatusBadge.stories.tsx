import type { Meta, StoryObj } from "@storybook/react-vite";
import "./styles.css";

// Same markup and CSS classes as the badges in main.tsx (shipment rows and SAP outbox).
type Props = { label: string; variant: "" | "warning" | "danger" | "sending" | "sent" | "failed" };
const StatusBadge = ({ label, variant }: Props) => (
  <div className="app role-teal" style={{ minHeight: "auto", padding: 24 }}>
    <label className={"badge " + variant}>{label}</label>
  </div>
);

const meta = {
  title: "TrackIt/StatusBadge",
  component: StatusBadge,
  argTypes: { variant: { control: "select", options: ["", "warning", "danger", "sending", "sent", "failed"] } }
} satisfies Meta<typeof StatusBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Delayed: Story = { args: { label: "Delayed", variant: "warning" } };
export const Issue: Story = { args: { label: "Issue", variant: "danger" } };
export const Sending: Story = { args: { label: "Sending…", variant: "sending" } };
export const SentToSAP: Story = { args: { label: "Sent to SAP", variant: "sent" } };
export const NotSent: Story = { args: { label: "Not sent · Retry", variant: "failed" } };
