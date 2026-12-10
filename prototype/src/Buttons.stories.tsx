import type { Meta, StoryObj } from "@storybook/react-vite";
import "./styles.css";

// Same CSS classes as the buttons and issue chips in main.tsx. The accent colour follows the role.
type Props = { kind: "primary" | "secondary" | "chip" | "chip selected"; label: string; role: "role-blue" | "role-teal" | "role-pink" };
const Button = ({ kind, label, role }: Props) => (
  <div className={"app " + role} style={{ minHeight: "auto", padding: 24, maxWidth: 360 }}>
    <button className={kind}>{label}</button>
  </div>
);

const meta = {
  title: "TrackIt/Buttons",
  component: Button,
  argTypes: {
    kind: { control: "select", options: ["primary", "secondary", "chip", "chip selected"] },
    role: { control: "select", options: ["role-blue", "role-teal", "role-pink"] }
  }
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PrimaryOperator: Story = { args: { kind: "primary", label: "Save activity", role: "role-blue" } };
export const PrimarySupervisor: Story = { args: { kind: "primary", label: "Mark as resolved", role: "role-teal" } };
export const Secondary: Story = { args: { kind: "secondary", label: "▣ Simulate scan shipment", role: "role-blue" } };
export const IssueChip: Story = { args: { kind: "chip", label: "Temperature concern", role: "role-blue" } };
export const IssueChipSelected: Story = { args: { kind: "chip selected", label: "Damaged packaging", role: "role-blue" } };
