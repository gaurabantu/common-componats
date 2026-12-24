import React, { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import RunSteps from "./index";
import type { RunStep, RunStepStatus } from "./RunSteps.types";
import Alert from "../Alert";
import Button from "../../atoms/Button";

const NAMES = ["Read the source files", "Match the accounts", "Check the totals", "Write the summary"];

/** `current` steps are done, the next one is running, the rest are pending. */
const stepsAt = (current: number): RunStep[] =>
  NAMES.map((label, i) => ({
    id: `s${i}`,
    label,
    status: i < current ? "done" : i === current ? "running" : "pending",
  }));

const RUNNING: RunStep[] = stepsAt(1).map((step) =>
  step.status === "running" ? { ...step, percent: 40, detail: "128 of 320 accounts" } : step,
);

const FAILED: RunStep[] = stepsAt(2).map((step) =>
  step.id === "s2" ? { ...step, status: "failed", detail: "The totals differ by 1,240. Check the opening balance." } : step,
);

const meta: Meta<typeof RunSteps> = {
  title: "Design System/Molecules/RunSteps",
  component: RunSteps,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Live progress of a multi-step task: a summary line plus steps that are pending, running, done or failed. Each state has its own icon and a hidden status word, so colour is never the only cue. Status changes are announced politely and merged (`announceInterval`); percent and detail are not announced. For a form split into pages use `Stepper` or `Wizard`; for past events use `Timeline`.",
      },
    },
  },
  argTypes: {
    steps: { control: "object" },
    status: { control: "select", options: [undefined, "pending", "running", "done", "failed"] },
    collapsible: { control: "boolean" },
    expanded: { control: false },
    defaultExpanded: { control: "boolean" },
    autoCollapse: { control: "boolean" },
    announce: { control: "boolean" },
    announceInterval: { control: { type: "number", min: 0, step: 500 } },
    approval: { control: false },
    icons: { control: false },
    labels: { control: "object" },
  },
  args: { steps: RUNNING, collapsible: true, autoCollapse: false, announce: true, announceInterval: 3000 },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RunSteps>;

export const Playground: Story = {};

export const Pending: Story = { args: { steps: stepsAt(-1) } };

export const Running: Story = {};

export const Done: Story = { args: { steps: stepsAt(4) } };

export const Failed: Story = { args: { steps: FAILED } };

export const Collapsed: Story = { args: { defaultExpanded: false } };

export const NotCollapsible: Story = { args: { collapsible: false } };

export const WithApproval: Story = {
  args: {
    defaultExpanded: false,
    labels: { summary: { running: "Waiting for you" } },
    approval: (
      <Alert
        variant="warning"
        title="Update 12 accounts?"
        live="polite"
        action={
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-1)" }}>
            <Button size="sm" variant="primary">
              Approve
            </Button>
            <Button size="sm" variant="ghost">
              Skip
            </Button>
          </div>
        }
      >
        The run continues after you decide.
      </Alert>
    ),
  },
};

export const LongText: Story = {
  args: {
    steps: [
      {
        id: "a",
        label: "Compare every account in the consolidated balance sheet with the trial balance of each subsidiary",
        status: "running",
        percent: 72,
        detail: "https://example.com/reports/2026/december/consolidated-balance-sheet-final-version.xlsx",
      },
      { id: "b", label: "Write the summary", status: "pending" },
    ] satisfies RunStep[],
  },
};

export const Localised: Story = {
  args: {
    labels: {
      summary: { running: "Wird bearbeitet" } satisfies Partial<Record<RunStepStatus, string>>,
      progress: ({ done, total }) => `${done} von ${total}`,
      status: { pending: "Ausstehend", running: "Läuft", done: "Erledigt", failed: "Fehlgeschlagen" },
      steps: "Schritte",
    },
  },
};

export const LiveRun: Story = {
  args: { autoCollapse: true },
  render: function LiveRunStory(args) {
    const [tick, setTick] = useState(0);
    const current = Math.floor(tick / 5);
    useEffect(() => {
      if (current >= NAMES.length) return undefined;
      const timer = setTimeout(() => setTick((t) => t + 1), 500);
      return () => clearTimeout(timer);
    }, [tick, current]);
    return (
      <div className="sb-stack">
        <RunSteps
          {...args}
          steps={stepsAt(current).map((s) => (s.status === "running" ? { ...s, percent: (tick % 5) * 20 } : s))}
        />
        <Button size="sm" variant="outlineSecondary" onClick={() => setTick(0)}>
          Run again
        </Button>
      </div>
    );
  },
};
