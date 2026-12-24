import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SidePanel from "./index";
import Button from "../../atoms/Button";

const meta: Meta<typeof SidePanel> = {
  title: "Design System/Molecules/SidePanel",
  component: SidePanel,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A docked panel beside the content. The content shrinks, nothing is covered, and there is no backdrop or focus trap. Place it in a flex row next to an element with `flex: 1; min-width: 0`. Below `overlayBelowWidth` it opens as a modal `Drawer`. Use `Drawer` when the panel should always cover the page.",
      },
    },
  },
  argTypes: {
    side: { control: "inline-radio", options: ["right", "left"] },
    width: { control: "number" },
    overlayBelowWidth: { control: "number" },
    title: { control: "text" },
    description: { control: "text" },
    showCloseButton: { control: "boolean" },
    closeOnEscape: { control: "boolean" },
    open: { control: false },
  },
  args: { side: "right", width: 360, overlayBelowWidth: 1024, title: "Document details", showCloseButton: true, closeOnEscape: true },
};

export default meta;
type Story = StoryObj<typeof SidePanel>;

function Demo(props: Partial<React.ComponentProps<typeof SidePanel>>) {
  const [open, setOpen] = useState(true);
  const panel = (
    <SidePanel title="Document details" {...props} open={open} onOpenChange={setOpen}>
      {props.children ?? <p style={{ margin: 0 }}>Owner, history and sources of the open document.</p>}
    </SidePanel>
  );
  return (
    <div style={{ display: "flex", height: 420, background: "var(--color-bg-page)", color: "var(--color-text-primary)", fontFamily: "var(--font-family)" }}>
      {props.side === "left" ? panel : null}
      <main style={{ flex: 1, minWidth: 0, padding: "var(--space-3)" }}>
        <Button variant="secondary" size="md" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          Details
        </Button>
        <p>The text here gets narrower when the panel opens, and stays readable and usable.</p>
      </main>
      {props.side === "left" ? null : panel}
    </div>
  );
}

export const Playground: Story = { render: (args) => <Demo {...args} /> };

export const LeftSide: Story = { args: { side: "left", title: "Outline" }, render: (args) => <Demo {...args} /> };

/** Long content scrolls inside the body; header and footer stay. */
export const WithFooter: Story = {
  args: { description: "Last edited today", footer: <Button size="md">Apply</Button> },
  render: (args) => (
    <Demo {...args}>
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i}>Source {i + 1}: quarterly figures, regional split and notes.</p>
      ))}
    </Demo>
  ),
};

/** What narrow screens get: the same panel as a modal Drawer (forced here with a large `overlayBelowWidth`). */
export const OverlayOnNarrowScreens: Story = { args: { overlayBelowWidth: 100000 }, render: (args) => <Demo {...args} /> };
