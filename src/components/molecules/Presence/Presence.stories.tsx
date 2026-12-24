import React, { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ChangeMarker, PresenceCursor, SectionLock } from "./index";
import Button from "../../atoms/Button";

const text: React.CSSProperties = {
  margin: 0,
  color: "var(--color-text-primary)",
  fontFamily: "var(--font-family)",
  fontSize: "var(--text-body-size)",
  lineHeight: 2,
};

const meta: Meta<typeof PresenceCursor> = {
  title: "Design System/Molecules/Presence",
  component: PresenceCursor,
  subcomponents: { SectionLock, ChangeMarker } as never,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Shared editing. `PresenceCursor` shows where someone is, `SectionLock` says who holds a section, `ChangeMarker` shades edited content until it is reviewed. Cursors are hidden from assistive tech by default, so also list the people present, e.g. in an `AvatarGroup`. The name on a cursor is drawn in black or white, whichever reads better on `color`.",
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    color: { control: "color" },
    x: { control: "number" },
    y: { control: "number" },
    side: { control: "inline-radio", options: ["top", "bottom"] },
    align: { control: "inline-radio", options: ["start", "end"] },
    idleAfter: { control: { type: "number", min: 0, step: 500 } },
    activityKey: { control: "text" },
    decorative: { control: "boolean" },
  },
  args: { name: "Maya", side: "top", align: "start", decorative: true },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560, paddingTop: "var(--space-3)" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PresenceCursor>;

export const Playground: Story = {
  render: (args) => (
    <p style={{ ...text, position: "relative" }}>
      Revenue grew in every region
      <PresenceCursor {...args} /> except the north.
    </p>
  ),
};

const COLORS = [
  "var(--color-theme-primary)",
  "var(--color-success-strong)",
  "var(--color-warning-fill)",
  "var(--color-accent-lavender-40)",
  "#777777",
  "#ffe600",
  "#ff3b30",
  "oklch(0.62 0.2 300)",
  "rebeccapurple",
];

export const Colors: Story = {
  render: () => (
    <div className="sb-grid">
      {COLORS.map((color) => (
        <p key={color} style={text}>
          <PresenceCursor name="Maya" color={color} /> <span style={{ paddingInlineStart: "var(--space-1)" }}>Text</span>
        </p>
      ))}
    </div>
  ),
};

export const Placement: Story = {
  render: () => (
    <div className="sb-stack">
      {(["top", "bottom"] as const).map((side) => (
        <p key={side} style={{ ...text, paddingBlock: "var(--space-2)", textAlign: "center" }}>
          <PresenceCursor name={`${side} start`} side={side} />
          <span style={{ paddingInline: "var(--space-8)" }}>Quarterly plan</span>
          <PresenceCursor name={`${side} end`} side={side} align="end" />
        </p>
      ))}
    </div>
  ),
};

export const LongName: Story = {
  args: { name: "Wilhelmina Featherstonehaugh-Montgomery" },
  render: Playground.render,
};

export const Moving: Story = {
  args: { idleAfter: 2000 },
  render: function MovingStory(args) {
    const [step, setStep] = useState(0);
    useEffect(() => {
      if (step >= 24) return undefined;
      const timer = setTimeout(() => setStep((s) => s + 1), 120);
      return () => clearTimeout(timer);
    }, [step]);
    return (
      <div className="sb-stack">
        <div style={{ position: "relative" }}>
          <p style={text}>The cursor stops, then its name fades after two seconds.</p>
          <PresenceCursor {...args} x={step * 8} y={5} />
        </div>
        <Button size="sm" variant="outlineSecondary" onClick={() => setStep(0)}>
          Move again
        </Button>
      </div>
    );
  },
};

export const Locks: Story = {
  render: () => (
    <div className="sb-inline">
      <SectionLock actor="Assistant" requestedBy="Maya" />
      <SectionLock actor="Maya" />
      <SectionLock actor="Assistant" requestedBy="Maya" busy={false} />
    </div>
  ),
};

export const LockedSection: Story = {
  render: () => (
    <section aria-label="Outlook" aria-describedby="outlook-lock">
      <SectionLock id="outlook-lock" actor="Assistant" requestedBy="Maya" />
      <p style={text}>We expect demand to hold through the first quarter.</p>
    </section>
  ),
};

export const Change: Story = {
  render: () => (
    <ChangeMarker author="Assistant" meta="2 min ago">
      <p style={text}>Costs fell by 4% because two contracts ended early.</p>
    </ChangeMarker>
  ),
};

export const ChangeStates: Story = {
  render: () => (
    <div className="sb-stack">
      <ChangeMarker author="Maya" readOnly>
        <p style={text}>Read only: the marker stays, without an action.</p>
      </ChangeMarker>
      <ChangeMarker author="Maya" defaultReviewed>
        <p style={text}>Reviewed: plain content again.</p>
      </ChangeMarker>
    </div>
  ),
};

export const Together: Story = {
  render: () => (
    <div className="sb-stack">
      <SectionLock actor="Assistant" requestedBy="Maya" />
      <ChangeMarker author="Assistant">
        <p style={text}>
          Margins improved
          <PresenceCursor name="Leo" color="var(--color-success-strong)" /> in the second half.
        </p>
      </ChangeMarker>
    </div>
  ),
};
