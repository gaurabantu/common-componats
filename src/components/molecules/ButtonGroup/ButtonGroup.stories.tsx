import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Button from "../../atoms/Button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../Menu";
import { Tooltip } from "../Tooltip";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "./index";

const meta: Meta<typeof ButtonGroup> = {
  title: "Design System/Molecules/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Groups related buttons under `role=\"group\"` — always give it an `aria-label`. Segments are joined by default " +
          "(`attached`); set `attached={false}` for spaced buttons. `size`, `variant` and `disabled` cascade to direct " +
          "`Button` children that leave those props unset (child props win; nested groups inherit). `fullWidth` stretches " +
          "the group and shares the width equally. `rounded` cascades too and sets the OUTER corners of a joined group " +
          "(inner corners stay 0). Buttons wrapped in DOM-less wrappers (`MenuTrigger asChild`, `Tooltip`) join as " +
          "segments and receive the cascade; solid segments get a 1px `--button-group-divider` line. For a ready-made " +
          "action + menu pill use `SplitButton`. Components that wrap a Button can read the group via `useButtonGroupContext()`.",
      },
    },
  },
  argTypes: {
    orientation: { control: "radio", options: ["horizontal", "vertical"] },
    attached: { control: "boolean" },
    size: { control: "select", options: [undefined, "xxs", "xs", "sm", "md", "lg"] },
    variant: {
      control: "select",
      options: [
        undefined,
        "primary",
        "secondary",
        "outlinePrimary",
        "outlineSecondary",
        "success",
        "danger",
        "warning",
        "ghost",
        "soft",
      ],
    },
    rounded: { control: "select", options: [undefined, "0", "1", "2", "3", "4", "5", "xl", "pill"] },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof ButtonGroup>;

export const Playground: Story = {
  render: (args) => (
    <ButtonGroup {...args} aria-label="Document actions">
      <Button>Archive</Button>
      <Button>Report</Button>
      <Button>Snooze</Button>
    </ButtonGroup>
  ),
  args: {
    orientation: "horizontal",
    attached: true,
    size: "md",
    variant: "outlinePrimary",
    disabled: false,
    fullWidth: false,
  },
};

export const Basic: Story = {
  render: () => (
    <ButtonGroup aria-label="Document actions">
      <Button variant="outlinePrimary" size="md">
        Archive
      </Button>
      <Button variant="outlinePrimary" size="md">
        Report
      </Button>
      <Button variant="outlinePrimary" size="md">
        Snooze
      </Button>
    </ButtonGroup>
  ),
};

export const WithSeparator: Story = {
  render: () => (
    <ButtonGroup aria-label="Editor actions">
      <Button variant="secondary" size="md">
        Copy
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="md">
        Paste
      </Button>
    </ButtonGroup>
  ),
};

export const SplitButton: Story = {
  render: () => (
    <ButtonGroup aria-label="Add item">
      <Button variant="primary" size="md">
        Button
      </Button>
      <ButtonGroupSeparator />
      <Button variant="primary" size="md" aria-label="More options">
        +
      </Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Vertical actions">
      <Button variant="outlineSecondary" size="sm">
        One
      </Button>
      <Button variant="outlineSecondary" size="sm">
        Two
      </Button>
      <Button variant="outlineSecondary" size="sm">
        Three
      </Button>
    </ButtonGroup>
  ),
};

export const WithText: Story = {
  render: () => (
    <ButtonGroup aria-label="Search with label">
      <ButtonGroupText>Search</ButtonGroupText>
      <Button variant="ghost" size="md">
        Go
      </Button>
    </ButtonGroup>
  ),
};

export const Nested: Story = {
  render: () => (
    <ButtonGroup aria-label="Toolbar">
      <ButtonGroup>
        <Button variant="outlinePrimary" size="sm">
          A
        </Button>
        <Button variant="outlinePrimary" size="sm">
          B
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outlinePrimary" size="sm">
          C
        </Button>
        <Button variant="outlinePrimary" size="sm">
          D
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
};

export const Detached: Story = {
  render: () => (
    <ButtonGroup aria-label="Spaced actions" attached={false} size="md" variant="outlineSecondary">
      <Button>Cancel</Button>
      <Button>Save draft</Button>
      <Button variant="primary">Publish</Button>
    </ButtonGroup>
  ),
};

export const CascadedSizeAndVariant: Story = {
  render: () => (
    <div className="sb-stack">
      {(["sm", "md", "lg"] as const).map((size) => (
        <ButtonGroup key={size} aria-label={`Size ${size}`} size={size} variant="outlinePrimary">
          <Button>Day</Button>
          <Button>Week</Button>
          <Button>Month</Button>
        </ButtonGroup>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <ButtonGroup aria-label="Disabled actions" disabled size="md" variant="outlinePrimary">
      <Button>Archive</Button>
      <Button>Report</Button>
      <Button disabled={false}>Help (opted out)</Button>
    </ButtonGroup>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <ButtonGroup aria-label="View mode" fullWidth size="md" variant="outlineSecondary">
      <Button>List</Button>
      <Button>Board</Button>
      <Button>Calendar</Button>
    </ButtonGroup>
  ),
  parameters: { viewport: { defaultViewport: "mobile1" } },
};

const ChevronDown = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Menu- and Tooltip-wrapped Buttons join as segments: one pill, outer corners only, 1px divider on solid fills. */
export const WithMenuAndTooltipTriggers: Story = {
  render: () => (
    <div className="sb-stack">
      <ButtonGroup aria-label="Add" variant="primary" size="sm">
        <Button>Add</Button>
        <Menu>
          <MenuTrigger asChild>
            <Button icon={ChevronDown} ariaLabel="More add options" />
          </MenuTrigger>
          <MenuContent placement="bottom-end">
            <MenuItem>Create skill</MenuItem>
            <MenuItem>Upload skill</MenuItem>
            <MenuItem>Add connector</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
      <ButtonGroup aria-label="Formatting" variant="outlineSecondary" size="md">
        <Tooltip content="Bold (Ctrl+B)">
          <Button>Bold</Button>
        </Tooltip>
        <Tooltip content="Italic (Ctrl+I)">
          <Button>Italic</Button>
        </Tooltip>
        <Menu>
          <MenuTrigger asChild>
            <Button icon={ChevronDown} ariaLabel="More formatting" />
          </MenuTrigger>
          <MenuContent placement="bottom-end">
            <MenuItem>Underline</MenuItem>
            <MenuItem>Strikethrough</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
    </div>
  ),
};

/** `rounded` sets the outer corners of a joined group (inner stay 0). */
export const Rounded: Story = {
  render: () => (
    <div className="sb-stack">
      {(["0", "2", "5", "xl", "pill"] as const).map((r) => (
        <ButtonGroup key={r} aria-label={`Rounded ${r}`} rounded={r} variant="primary" size="md">
          <Button>Rounded {r}</Button>
          <Button>Second</Button>
          <Button>Third</Button>
        </ButtonGroup>
      ))}
    </div>
  ),
};

/**
 * `variant="soft"` joins as a solid segment: the shared muted fill gets the 1px
 * `--button-group-divider` seam (translucent text colour) between segments.
 */
export const Soft: Story = {
  render: () => (
    <div className="sb-stack">
      <ButtonGroup aria-label="View options" variant="soft" size="sm" rounded="xl">
        <Button>Day</Button>
        <Button>Week</Button>
        <Button>Month</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="View options (disabled)" variant="soft" size="sm" rounded="xl" disabled>
        <Button>Day</Button>
        <Button>Week</Button>
        <Button>Month</Button>
      </ButtonGroup>
    </div>
  ),
};
