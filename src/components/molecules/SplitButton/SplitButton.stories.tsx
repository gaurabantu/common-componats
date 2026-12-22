import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { MenuGroup, MenuItem, MenuSeparator } from "../Menu";
import { SplitButton } from "./index";
import {
  SPLIT_BUTTON_MENU_PLACEMENTS,
  SPLIT_BUTTON_SIZES,
  SPLIT_BUTTON_VARIANTS,
} from "./SplitButton.config";
import type { SplitButtonItem } from "./SplitButton.types";

const PlusIcon = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ADD_ITEMS: SplitButtonItem[] = [
  { id: "create", label: "Create skill" },
  { id: "upload", label: "Upload skill", description: "ZIP or folder" },
  { id: "connector", label: "Add connector" },
];

const meta: Meta<typeof SplitButton> = {
  title: "Design System/Molecules/SplitButton",
  component: SplitButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A primary action plus a chevron that opens a menu of related actions, joined into one pill " +
          "(`ButtonGroup` attached + `Button` + `Menu`). Shared fill, outer corners rounded only, 1px " +
          "`--button-group-divider` on solid variants. `menuAriaLabel` names the chevron (required). " +
          "Rows come from `items` and/or `children` (any Menu parts). Keyboard: Tab reaches both halves; " +
          "Enter / Space / ArrowDown on the chevron open on the first row, ArrowUp on the last; Escape " +
          "closes and returns focus to the chevron.",
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    variant: { control: "select", options: [...SPLIT_BUTTON_VARIANTS] },
    size: { control: "select", options: [...SPLIT_BUTTON_SIZES] },
    rounded: { control: "select", options: [undefined, "0", "1", "2", "3", "4", "5", "xl", "pill"] },
    menuPlacement: { control: "select", options: [...SPLIT_BUTTON_MENU_PLACEMENTS] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    menuAriaLabel: { control: "text" },
    onClick: { action: "click" },
    onMenuOpenChange: { action: "menuOpenChange" },
    icon: { control: false },
    menuIcon: { control: false },
    items: { control: false },
    children: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof SplitButton>;

export const Playground: Story = {
  args: {
    label: "Add",
    icon: PlusIcon,
    menuAriaLabel: "More add options",
    variant: "primary",
    size: "md",
    menuPlacement: "bottom-end",
    disabled: false,
    loading: false,
    items: ADD_ITEMS,
  },
};

/** The Atlas "Customize" header action: primary, sm. */
export const AtlasAdd: Story = {
  render: () => (
    <SplitButton label="Add" icon={PlusIcon} size="sm" menuAriaLabel="More add options" items={ADD_ITEMS} />
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="sb-stack">
      {SPLIT_BUTTON_VARIANTS.map((v) => (
        <SplitButton key={v} label={`Add (${v})`} variant={v} size="md" menuAriaLabel={`More ${v} options`} items={ADD_ITEMS} />
      ))}
    </div>
  ),
};

export const Outline: Story = {
  render: () => (
    <div className="sb-inline">
      <SplitButton label="Export" variant="outlinePrimary" size="md" menuAriaLabel="More export options" items={[
        { id: "csv", label: "Export CSV" },
        { id: "xlsx", label: "Export Excel" },
      ]} />
      <SplitButton label="Share" variant="outlineSecondary" size="md" menuAriaLabel="More share options" items={[
        { id: "link", label: "Copy link" },
        { id: "email", label: "Email" },
      ]} />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="sb-stack">
      {SPLIT_BUTTON_SIZES.map((s) => (
        <SplitButton key={s} label={`Add ${s}`} icon={PlusIcon} size={s} menuAriaLabel={`More add options ${s}`} items={ADD_ITEMS} />
      ))}
    </div>
  ),
};

export const Rounded: Story = {
  render: () => (
    <div className="sb-inline">
      {(["0", "2", "5", "xl", "pill"] as const).map((r) => (
        <SplitButton key={r} label={`Rounded ${r}`} rounded={r} size="md" menuAriaLabel={`More options ${r}`} items={ADD_ITEMS} />
      ))}
    </div>
  ),
};

/** Atlas toolbar "Add": soft (neutral fill, no border) + 12px corners; the halves get the divider seam. */
export const SoftRoundedXl: Story = {
  render: () => (
    <div className="sb-inline">
      <SplitButton label="Add" icon={PlusIcon} variant="soft" size="sm" rounded="xl" menuAriaLabel="More add options" items={ADD_ITEMS} />
      <SplitButton label="Add" icon={PlusIcon} variant="soft" size="sm" rounded="xl" disabled menuAriaLabel="More add options (disabled)" items={ADD_ITEMS} />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="sb-inline">
      <SplitButton label="Add" icon={PlusIcon} size="md" disabled menuAriaLabel="More add options" items={ADD_ITEMS} />
      <SplitButton label="Export" variant="outlinePrimary" size="md" disabled menuAriaLabel="More export options" items={ADD_ITEMS} />
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <SplitButton label="Saving" icon={PlusIcon} size="md" loading loadingText="Saving" menuAriaLabel="More save options" items={ADD_ITEMS} />
  ),
};

/** Custom menu body via `children` (groups, separators, danger row). */
export const CustomMenuChildren: Story = {
  render: () => (
    <SplitButton label="Save" size="md" menuAriaLabel="More save options">
      <MenuGroup label="Save as">
        <MenuItem>Draft</MenuItem>
        <MenuItem>Template</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem variant="danger">Discard changes</MenuItem>
    </SplitButton>
  ),
};

/** 375px: the pill never wraps the chevron onto a second line. */
export const Mobile: Story = {
  render: () => (
    <SplitButton label="Add" icon={PlusIcon} size="md" menuAriaLabel="More add options" items={ADD_ITEMS} />
  ),
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
