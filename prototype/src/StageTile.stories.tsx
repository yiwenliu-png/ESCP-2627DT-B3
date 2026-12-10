import type { Meta, StoryObj } from "@storybook/react-vite";
import "./styles.css";

// Same markup and CSS classes as the stage tiles on the Record screen in main.tsx.
type Props = { icon: string; stage: string; chosen: boolean; suggested: boolean; disabled: boolean };
const StageTile = ({ icon, stage, chosen, suggested, disabled }: Props) => (
  <div className="app role-blue" style={{ minHeight: "auto", padding: 24, maxWidth: 200 }}>
    <div className="stages" style={{ gridTemplateColumns: "1fr" }}>
      <button className={chosen ? "chosen" : ""} disabled={disabled}>
        <span>{icon}</span>{stage}{suggested && <small>Suggested next</small>}
      </button>
    </div>
  </div>
);

const meta = { title: "TrackIt/StageTile", component: StageTile } satisfies Meta<typeof StageTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { icon: "📦", stage: "Stored", chosen: false, suggested: false, disabled: false } };
export const SuggestedAndChosen: Story = { args: { icon: "🔬", stage: "Sample taken", chosen: true, suggested: true, disabled: false } };
export const DisabledAfterDispatch: Story = { args: { icon: "✅", stage: "Dispatched", chosen: false, suggested: false, disabled: true } };
