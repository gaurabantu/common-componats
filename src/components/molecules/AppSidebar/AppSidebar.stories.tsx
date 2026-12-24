import type { Meta, StoryObj } from "@storybook/react";
import React, { useEffect, useState } from "react";
import AppSidebar from "./index";
import Icon from "../../atoms/Icon";
import Button from "../../atoms/Button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../Menu";
import type { AppSidebarNavItem, AppSidebarSection } from "./AppSidebar.types";

const gridIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const chatIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M21 12a8 8 0 0 1-8 8H8l-5 3v-3H5a8 8 0 0 1-8-8 8 8 0 0 1 16-8 8 8 0 0 1 8 8z" />
  </svg>
);

const folderIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M4 6h6l2 2h8v10H4z" />
  </svg>
);

const gearIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2" />
  </svg>
);

const logoutIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M10 17l5-5-5-5M15 12H3M21 21V3" />
  </svg>
);

const workspaceChildren: AppSidebarNavItem[] = [
  { id: "ws-1", label: "Northwind", icon: folderIcon },
  { id: "ws-2", label: "Contoso", icon: folderIcon, trailing: "lock", trailingLabel: "Restricted" },
];

const sections: AppSidebarSection[] = [
  {
    id: "primary",
    tier: "primary",
    grouping: "spacing",
    items: [
      { id: "dash", label: "Dashboard", icon: gridIcon },
      {
        id: "chat",
        label: "Chat",
        icon: chatIcon,
        defaultExpanded: true,
        children: workspaceChildren,
        createAction: { label: "Create workspace", onClick: () => {} },
      },
    ],
  },
  {
    id: "secondary",
    tier: "secondary",
    grouping: "label",
    label: "Tools",
    items: [
      { id: "files", label: "Drive", icon: folderIcon },
      { id: "agents", label: "Agents", icon: gridIcon, trailing: "check", trailingLabel: "Configured" },
    ],
  },
  {
    id: "tertiary",
    tier: "tertiary",
    grouping: "divider",
    items: [
      { id: "market", label: "Marketplace", icon: gridIcon },
      { id: "settings", label: "Settings", icon: gearIcon },
    ],
  },
];

const meta: Meta<typeof AppSidebar> = {
  title: "Design System/Molecules/AppSidebar",
  component: AppSidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    collapsed: { control: "boolean" },
    defaultCollapsed: { control: "boolean" },
    showCollapseToggle: { control: "boolean" },
    collapseTogglePosition: { control: "radio", options: ["start", "end"] },
    density: { control: "radio", options: ["comfortable", "compact"] },
    collapsedSectionIds: { control: false },
    defaultCollapsedSectionIds: { control: false },
    onCollapsedSectionsChange: { control: false },
    fixed: { control: "boolean" },
    responsive: { control: "boolean" },
    widthExpanded: { control: { type: "number", min: 240, max: 400 } },
    widthCollapsed: { control: { type: "number", min: 48, max: 96 } },
    navLabel: { control: "text", description: "Accessible label for the nav landmark" },
    footerLayout: { control: "radio", options: ["profileFirst", "utilitiesFirst"] },
    maxFooterActions: { control: { type: "number", min: 0, max: 4 } },
    sections: { control: false },
    header: { control: false },
    user: { control: false },
    footerActions: { control: false },
    activeItemId: { control: false },
    onCollapsedChange: { control: false },
    onItemSelect: { control: false },
  },
  decorators: [
    // Flex row: an in-flow sidebar (`fixed={false}`) sits beside <main>, which takes the
    // remaining width. A fixed sidebar is out of flow, so <main> clears it with the published
    // `--app-sidebar-offset` instead. (The old hard-coded `marginLeft: 320` pushed <main>
    // under a 64px rail and past the 375px viewport: +44px horizontal scroll, C1.)
    (Story) => (
      <div style={{ display: "flex", minHeight: "100vh", background: "var(--color-mist-80)" }}>
        <Story />
        <main
          style={{
            flex: "1 1 0",
            minWidth: 0,
            marginLeft: "var(--app-sidebar-offset, 0px)",
            padding: "var(--space-3)",
            minHeight: "100vh",
            boxSizing: "border-box",
            overflowWrap: "anywhere",
          }}
        >
          <p style={{ marginTop: 0, color: "var(--color-text-secondary)" }}>Page content</p>
        </main>
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof AppSidebar>;

export const Playground: Story = {
  parameters: {
    // Storybook's dynamic JSX source (react-element-to-jsx-string) recursed forever on this
    // story's rendered tree and threw "Maximum call stack size exceeded", so the Playground
    // never rendered. Show the story's code instead of the generated JSX.
    docs: { source: { type: "code" } },
  },
  render: function PlaygroundDemo(args) {
    const [collapsed, setCollapsed] = useState(args.collapsed ?? false);
    const [active, setActive] = useState<string | null>("ws-1");
    useEffect(() => {
      setCollapsed(args.collapsed ?? args.defaultCollapsed ?? false);
    }, [args.collapsed, args.defaultCollapsed]);

    return (
      <AppSidebar
        {...args}
        fixed={args.fixed ?? false}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{
          icon: <Icon src={gridIcon} decorative width={24} height={24} color="currentColor" />,
          title: "Control",
          subtitle: "Workspace",
        }}
        sections={sections}
        user={{
          name: "Jordan Lee",
          role: "Admin · Engineering",
          onClick: () => {},
        }}
        footerActions={[{ id: "logout", icon: logoutIcon, label: "Log out", onClick: () => {} }]}
      />
    );
  },
  args: {
    fixed: false,
    collapsed: false,
    showCollapseToggle: true,
    responsive: true,
    widthCollapsed: 64,
    navLabel: "Main navigation",
    footerLayout: "profileFirst",
    collapseTogglePosition: "start",
    density: "comfortable",
  },
};

export const GovernanceNoir: Story = {
  render: function Render() {
    const [collapsed, setCollapsed] = useState(false);
    const [active, setActive] = useState<string | null>("ws-1");
    return (
      <AppSidebar
        fixed={false}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{
          icon: <Icon src={gridIcon} decorative width={24} height={24} color="currentColor" />,
          title: "Control",
          subtitle: "Workspace",
        }}
        sections={sections}
        user={{
          name: "Jordan Lee",
          role: "Admin · Engineering",
          onClick: () => {},
        }}
        footerActions={[{ id: "logout", icon: logoutIcon, label: "Log out", onClick: () => {} }]}
      />
    );
  },
};

/**
 * Uncontrolled rail (`defaultCollapsed`). Activating **Chat** (click, Enter or Space) expands
 * the rail and opens its submenu in one step; focus stays on **Chat**.
 */
export const CollapsedRail: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Collapsed rail. Activating a parent item (click, Enter or Space) expands the rail and opens that item's submenu; focus stays on the item. Leaf items keep their tooltip and select as usual.",
      },
    },
  },
  render: function Render() {
    const [active, setActive] = useState<string | null>("dash");
    return (
      <AppSidebar
        fixed={false}
        defaultCollapsed
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{
          icon: <Icon src={gridIcon} decorative width={24} height={24} />,
          title: "App",
          subtitle: "Ops",
        }}
        sections={sections}
        user={{ name: "Jordan Lee", role: "Admin", onClick: () => {} }}
        footerActions={[{ id: "logout", icon: logoutIcon, label: "Log out", onClick: () => {} }]}
      />
    );
  },
};

/**
 * Controlled rail: the parent item asks to expand through `onCollapsedChange(false)`,
 * the same callback the toggle button uses, so app state stays the single source of truth.
 */
export const CollapsedRailControlled: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlled `collapsed`. Activating **Chat** in the rail calls `onCollapsedChange(false)` and opens its submenu. If the app ignores the request the rail stays collapsed.",
      },
    },
  },
  render: function Render() {
    const [collapsed, setCollapsed] = useState(true);
    const [active, setActive] = useState<string | null>("dash");
    return (
      <AppSidebar
        fixed={false}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{
          icon: <Icon src={gridIcon} decorative width={24} height={24} />,
          title: "App",
          subtitle: "Ops",
        }}
        sections={sections}
        user={{ name: "Jordan Lee", role: "Admin", onClick: () => {} }}
        footerActions={[{ id: "logout", icon: logoutIcon, label: "Log out", onClick: () => {} }]}
      />
    );
  },
};

/* ---------- Header logo slot, collapsible section labels, toggle position ---------- */

/** Wordmark: gradient text drawn from theme tokens (no hex). Decorative inside the logo slot. */
function AtlasWordmark() {
  const gid = React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 96 24" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`atlas-${gid}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-brand-primary)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-brand-secondary, var(--color-brand-primary))" }} />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="19"
        fill={`url(#atlas-${gid})`}
        style={{ font: "700 20px var(--font-sans, system-ui, sans-serif)", letterSpacing: "0.12em" }}
      >
        ATLAS
      </text>
    </svg>
  );
}

const atlasMark = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden focusable="false">
    <path d="M12 3l8 18H4z" />
  </svg>
);

const atlasSections: AppSidebarSection[] = [
  {
    id: "main",
    tier: "primary",
    grouping: "spacing",
    items: [
      { id: "new-chat", label: "New chat", icon: chatIcon },
      { id: "customize", label: "Customize", icon: gearIcon },
    ],
  },
  {
    id: "projects",
    tier: "secondary",
    grouping: "label",
    label: "Projects",
    collapsible: true,
    items: [
      {
        id: "ask-atlas",
        label: "Ask Atlas",
        icon: folderIcon,
        children: [
          { id: "ask-atlas-1", label: "Kickoff notes" },
          { id: "ask-atlas-2", label: "Roadmap draft" },
        ],
      },
    ],
  },
  {
    id: "pinned",
    tier: "secondary",
    grouping: "label",
    label: "Pinned",
    collapsible: true,
    items: [{ id: "pin-1", label: "Quarterly planning" }],
  },
  {
    id: "chats",
    tier: "tertiary",
    grouping: "label",
    label: "Chats",
    collapsible: true,
    defaultCollapsed: true,
    items: [
      { id: "chat-1", label: "Pricing questions" },
      { id: "chat-2", label: "Onboarding emails" },
      { id: "chat-3", label: "Release checklist" },
    ],
  },
];

/**
 * Atlas-style rail: unboxed wordmark (`header.logo`), panel toggle right of the logo
 * (`collapseTogglePosition="end"`), collapsible PROJECTS / PINNED / CHATS headings, compact density.
 * Collapse the rail: the toggle stays reachable and `logoCollapsed` replaces the wordmark.
 */
export const AtlasStyle: Story = {
  parameters: { docs: { source: { type: "code" } } },
  render: function Render() {
    const [collapsed, setCollapsed] = useState(false);
    const [active, setActive] = useState<string | null>("ask-atlas-1");
    return (
      <AppSidebar
        fixed={false}
        density="compact"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        collapseTogglePosition="end"
        collapseToggleLabel={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{ logo: <AtlasWordmark />, logoCollapsed: atlasMark, logoLabel: "Atlas" }}
        sections={atlasSections}
        user={{ name: "Jordan Lee", role: "Pro plan", onClick: () => {} }}
      />
    );
  },
};

/** `collapsible` section labels — uncontrolled, with `defaultCollapsed` on CHATS. */
export const CollapsibleSections: Story = {
  render: function Render() {
    const [active, setActive] = useState<string | null>("new-chat");
    return (
      <AppSidebar
        fixed={false}
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{ icon: <Icon src={gridIcon} decorative width={24} height={24} />, title: "Atlas" }}
        sections={atlasSections}
      />
    );
  },
};

/**
 * Controlled `collapsedSectionIds`. The active item (**Pricing questions**) is in the folded CHATS
 * section: the section stays folded and its label shows a dot and is announced as
 * "Chats (contains current page)".
 */
export const CollapsibleSectionsControlled: Story = {
  render: function Render() {
    const [folded, setFolded] = useState<string[]>(["chats"]);
    const [active, setActive] = useState<string | null>("chat-1");
    return (
      <AppSidebar
        fixed={false}
        density="compact"
        collapsedSectionIds={folded}
        onCollapsedSectionsChange={setFolded}
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{ title: "Atlas", subtitle: `Folded: ${folded.join(", ") || "none"}` }}
        sections={atlasSections}
      />
    );
  },
};

/** `header.logo` + `logoLabel` (no title), `logoCollapsed` in the rail. Default toggle position. */
export const LogoSlot: Story = {
  render: function Render() {
    const [collapsed, setCollapsed] = useState(false);
    return (
      <AppSidebar
        fixed={false}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        header={{ logo: <AtlasWordmark />, logoCollapsed: atlasMark, logoLabel: "Atlas" }}
        sections={sections}
      />
    );
  },
};

/** `collapseTogglePosition="end"` with the classic icon + title header and `header.trailing`. */
export const ToggleAtEnd: Story = {
  render: function Render() {
    const [collapsed, setCollapsed] = useState(false);
    return (
      <AppSidebar
        fixed={false}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        collapseTogglePosition="end"
        header={{
          icon: <Icon src={gridIcon} decorative width={24} height={24} />,
          title: "Control",
          subtitle: "Workspace",
        }}
        sections={sections}
      />
    );
  },
};

const dots = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden focusable="false">
    <circle cx="3" cy="8" r="1.25" />
    <circle cx="8" cy="8" r="1.25" />
    <circle cx="13" cy="8" r="1.25" />
  </svg>
);

const rowMenu = (name: string) => (
  <Menu>
    <MenuTrigger asChild>
      <Button size="xs" variant="ghost" icon={dots} ariaLabel={`Options for ${name}`} />
    </MenuTrigger>
    <MenuContent placement="bottom-end">
      <MenuItem>Rename</MenuItem>
      <MenuItem>Pin</MenuItem>
      <MenuItem variant="danger">Delete</MenuItem>
    </MenuContent>
  </Menu>
);

/**
 * `chevronPosition="start"`, row `actions` (a sibling of the row button: hover, Tab to it, or touch) and an empty
 * group (`children: []` + `emptyLabel`).
 */
export const ProjectsWithRowActions: Story = {
  render: function Render() {
    const [active, setActive] = useState("budget");
    return (
      <AppSidebar
        fixed={false}
        density="compact"
        chevronPosition="start"
        activeItemId={active}
        onItemSelect={(id) => setActive(id)}
        header={{ title: "Workspace" }}
        sections={[
          {
            id: "projects",
            tier: "primary",
            grouping: "label",
            label: "Projects",
            items: [
              {
                id: "launch",
                label: "Launch plan",
                defaultExpanded: true,
                actions: rowMenu("Launch plan"),
                children: [
                  { id: "budget", label: "Budget questions for the second quarter", actions: rowMenu("Budget questions") },
                  { id: "copy", label: "Website copy", actions: rowMenu("Website copy") },
                ],
              },
              { id: "research", label: "Research", defaultExpanded: true, children: [], emptyLabel: "No chats yet", actions: rowMenu("Research") },
            ],
          },
        ]}
      />
    );
  },
};
