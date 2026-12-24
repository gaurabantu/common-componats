import React from "react";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import AppSidebar from "./index";
import type { AppSidebarSection } from "./AppSidebar.types";

const sections: AppSidebarSection[] = [
  {
    id: "main",
    tier: "primary",
    grouping: "label",
    label: "Workspace",
    items: [
      { id: "home", label: "Home", href: "/home" },
      { id: "inbox", label: "Inbox" },
      { id: "locked", label: "Billing", disabled: true },
      {
        id: "projects",
        label: "Projects",
        children: [
          { id: "alpha", label: "Alpha" },
          { id: "beta", label: "Beta", href: "/p/beta" },
        ],
        createAction: { label: "Create project", onClick: () => {} },
      },
    ],
  },
  {
    id: "secondary",
    tier: "secondary",
    grouping: "divider",
    items: [{ id: "settings", label: "Settings" }],
  },
];

function mockWidth(narrow: boolean) {
  (window.matchMedia as unknown as ReturnType<typeof vi.fn>).mockImplementation((query: string) => ({
    matches: narrow,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

beforeEach(() => {
  try {
    window.localStorage.removeItem("sb-test");
  } catch {
    /* storage unavailable */
  }
  mockWidth(false);
});

afterEach(() => {
  document.documentElement.style.removeProperty("--app-sidebar-offset");
  document.body.style.overflow = "";
});

describe("AppSidebar — landmarks & names", () => {
  it("renders an aside with a labelled nav and section lists", () => {
    const { container } = render(<AppSidebar sections={sections} />);
    expect(container.querySelector("aside.app-sidebar")).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getAllByRole("list").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("Workspace")).toBeInTheDocument();
    expect(within(nav).getByRole("separator")).toBeInTheDocument();
  });

  it("uses a custom navLabel", () => {
    render(<AppSidebar sections={sections} navLabel="Product" />);
    expect(screen.getByRole("navigation", { name: "Product" })).toBeInTheDocument();
  });

  it("wraps legacy flat items into one section", () => {
    render(<AppSidebar items={[{ id: "a", label: "Alpha" }, { id: "b", label: "Beta" }]} />);
    expect(screen.getByRole("button", { name: "Alpha" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Beta" })).toBeInTheDocument();
  });

  it("renders links for href items and buttons otherwise", () => {
    render(<AppSidebar sections={sections} />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/home");
    expect(screen.getByRole("button", { name: "Inbox" })).toHaveAttribute("type", "button");
  });

  it("refuses unsafe hrefs (renders a button instead of a javascript: link)", () => {
    render(
      <AppSidebar
        items={[{ id: "x", label: "Evil", href: "javascript:alert(1)" }]}
        footerActions={[{ id: "f", label: "Bad action", icon: <svg />, href: "javascript:void(0)" }]}
      />,
    );
    expect(screen.queryByRole("link", { name: "Evil" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Evil" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Bad action" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bad action" })).toBeInTheDocument();
  });

  it("renders the header title and subtitle", () => {
    render(<AppSidebar sections={sections} header={{ title: "Acme", subtitle: "Pro plan" }} />);
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByText("Pro plan")).toBeInTheDocument();
  });
});

describe("AppSidebar — selection", () => {
  it("marks the active item with aria-current=page and calls callbacks", () => {
    const onItemSelect = vi.fn();
    render(<AppSidebar sections={sections} defaultActiveItemId="home" onItemSelect={onItemSelect} />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Inbox" }));
    expect(onItemSelect).toHaveBeenCalledWith("inbox", expect.objectContaining({ id: "inbox" }));
    expect(screen.getByRole("button", { name: "Inbox" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });

  it("controlled activeItemId is not changed internally", () => {
    const onItemSelect = vi.fn();
    render(<AppSidebar sections={sections} activeItemId="home" onItemSelect={onItemSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "Inbox" }));
    expect(onItemSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  });

  it("disabled items are natively disabled and do not select", () => {
    const onItemSelect = vi.fn();
    render(<AppSidebar sections={sections} onItemSelect={onItemSelect} />);
    const billing = screen.getByRole("button", { name: "Billing" });
    expect(billing).toBeDisabled();
    fireEvent.click(billing);
    expect(onItemSelect).not.toHaveBeenCalled();
  });

  it("item.onClick fires on select", () => {
    const onClick = vi.fn();
    render(<AppSidebar items={[{ id: "a", label: "Alpha", onClick }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Alpha" }));
    expect(onClick).toHaveBeenCalledWith("a", expect.objectContaining({ id: "a" }));
  });
});

describe("AppSidebar — nested groups", () => {
  it("parent toggles aria-expanded and reveals its submenu", () => {
    render(<AppSidebar sections={sections} />);
    const parent = screen.getByRole("button", { name: "Projects" });
    expect(parent).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "Alpha" })).not.toBeInTheDocument();
    fireEvent.click(parent);
    expect(parent).toHaveAttribute("aria-expanded", "true");
    const submenu = document.getElementById(parent.getAttribute("aria-controls")!);
    expect(submenu).toBeInTheDocument();
    expect(within(submenu!).getByRole("button", { name: "Alpha" })).toBeInTheDocument();
    expect(within(submenu!).getByRole("button", { name: "Create project" })).toBeInTheDocument();
  });

  it("reports expanded ids in uncontrolled mode", () => {
    const onExpandedChange = vi.fn();
    render(<AppSidebar sections={sections} onExpandedChange={onExpandedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Projects" }));
    expect(onExpandedChange).toHaveBeenLastCalledWith(["projects"]);
    fireEvent.click(screen.getByRole("button", { name: "Projects" }));
    expect(onExpandedChange).toHaveBeenLastCalledWith([]);
  });

  it("controlled expandedIds drive the submenu", () => {
    const onExpandedChange = vi.fn();
    render(<AppSidebar sections={sections} expandedIds={["projects"]} onExpandedChange={onExpandedChange} />);
    expect(screen.getByRole("button", { name: "Alpha" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Projects" }));
    expect(onExpandedChange).toHaveBeenCalledWith([]);
    expect(screen.getByRole("button", { name: "Alpha" })).toBeInTheDocument();
  });

  it("auto-expands the parent of the active item", () => {
    render(<AppSidebar sections={sections} defaultActiveItemId="beta" />);
    expect(screen.getByRole("button", { name: "Projects" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Beta" })).toHaveAttribute("aria-current", "page");
  });

  it("createAction fires its callback", () => {
    const onCreate = vi.fn();
    render(
      <AppSidebar
        defaultExpandedIds={["p"]}
        items={[{ id: "p", label: "Chats", children: [{ id: "c1", label: "C1" }], createAction: { label: "New chat", onClick: onCreate } }]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "New chat" }));
    expect(onCreate).toHaveBeenCalledTimes(1);
  });
});

describe("AppSidebar — collapse", () => {
  it("collapsed rail: open parent reports aria-expanded=false and no dangling aria-controls (H-SIDEBAR-1)", () => {
    const { container } = render(<AppSidebar sections={sections} defaultExpandedIds={["projects"]} />);
    const parent = screen.getByRole("button", { name: "Projects" });
    expect(parent).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById(parent.getAttribute("aria-controls")!)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }));
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
    // The rail re-mounts the button inside its tooltip host, so re-query it.
    const railParent = screen.getByRole("button", { name: "Projects" });
    expect(railParent).toHaveAttribute("aria-expanded", "false");
    expect(railParent).not.toHaveAttribute("aria-controls");
    // Every aria-controls left in the rail must resolve to a rendered element.
    container.querySelectorAll("[aria-controls]").forEach((el) => {
      expect(document.getElementById(el.getAttribute("aria-controls")!)).not.toBeNull();
    });

    // Expanding the rail again restores the remembered open submenu.
    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }));
    const reopened = screen.getByRole("button", { name: "Projects" });
    expect(reopened).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById(reopened.getAttribute("aria-controls")!)).toBeInTheDocument();
  });

  it("collapse toggle has a name, flips aria-expanded and calls onCollapsedChange", () => {
    const onCollapsedChange = vi.fn();
    const { container } = render(<AppSidebar sections={sections} onCollapsedChange={onCollapsedChange} />);
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(toggle);
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
  });

  it("collapsed rail keeps accessible names on items (labels visually hidden, not removed)", () => {
    render(<AppSidebar sections={sections} defaultCollapsed />);
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Inbox" })).toBeInTheDocument();
  });

  it("shows a tooltip on focus when collapsed, wired via aria-describedby, and Escape dismisses it", () => {
    render(<AppSidebar sections={sections} defaultCollapsed />);
    const inbox = screen.getByRole("button", { name: "Inbox" });
    fireEvent.focus(inbox);
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Inbox");
    expect(inbox).toHaveAttribute("aria-describedby", tip.id);
    fireEvent.keyDown(inbox, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("no tooltip when expanded", () => {
    render(<AppSidebar sections={sections} />);
    fireEvent.focus(screen.getByRole("button", { name: "Inbox" }));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("hides the toggle when showCollapseToggle is false", () => {
    render(<AppSidebar sections={sections} showCollapseToggle={false} />);
    expect(screen.queryByRole("button", { name: "Toggle sidebar" })).not.toBeInTheDocument();
  });

  it("publishes --app-sidebar-offset when fixed", () => {
    render(<AppSidebar sections={sections} fixed widthExpanded={280} />);
    expect(document.documentElement.style.getPropertyValue("--app-sidebar-offset")).toBe("280px");
  });

  it("persists collapsed state with persistenceKey", () => {
    // Node's built-in (file-less) localStorage can shadow jsdom's — use an in-memory stub.
    const store = new Map<string, string>();
    const original = Object.getOwnPropertyDescriptor(window, "localStorage");
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, v),
        removeItem: (k: string) => void store.delete(k),
        clear: () => store.clear(),
      },
    });
    const { unmount } = render(<AppSidebar sections={sections} persistenceKey="sb-test" />);
    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }));
    expect(JSON.parse(window.localStorage.getItem("sb-test")!)).toMatchObject({ collapsed: true });
    unmount();
    const { container } = render(<AppSidebar sections={sections} persistenceKey="sb-test" />);
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
    if (original) Object.defineProperty(window, "localStorage", original);
  });
});

describe("AppSidebar — mobile drawer", () => {
  it("starts collapsed on narrow viewports", () => {
    mockWidth(true);
    const { container } = render(<AppSidebar sections={sections} fixed />);
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed", "app-sidebar--narrow");
  });

  it("expanded drawer shows a labelled scrim, locks scroll, and Escape closes it", () => {
    mockWidth(true);
    const onCollapsedChange = vi.fn();
    render(<AppSidebar sections={sections} fixed collapsed={false} onCollapsedChange={onCollapsedChange} />);
    const scrim = screen.getByRole("button", { name: "Close navigation" });
    expect(document.body.style.overflow).toBe("hidden");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    fireEvent.click(scrim);
    expect(onCollapsedChange).toHaveBeenCalledTimes(2);
  });

  it("closes after navigating when narrow (closeOnNavigateWhenNarrow)", () => {
    mockWidth(true);
    const onCollapsedChange = vi.fn();
    render(<AppSidebar sections={sections} fixed collapsed={false} onCollapsedChange={onCollapsedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Inbox" }));
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
  });
});

describe("AppSidebar — footer", () => {
  it("profile row is a named button when user.onClick is set", () => {
    const onClick = vi.fn();
    render(<AppSidebar sections={sections} user={{ name: "Ada Lovelace", role: "Admin", onClick }} />);
    const profile = screen.getByRole("button", { name: "Ada Lovelace, open account menu" });
    fireEvent.click(profile);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("static profile renders as a labelled group", () => {
    render(<AppSidebar sections={sections} user={{ name: "Ada Lovelace" }} />);
    expect(screen.getByRole("group", { name: "Ada Lovelace" })).toBeInTheDocument();
  });

  it("utility actions are labelled icon buttons, capped by maxFooterActions", () => {
    const onHelp = vi.fn();
    render(
      <AppSidebar
        sections={sections}
        footerActions={[
          { id: "help", label: "Help", icon: <svg />, onClick: onHelp },
          { id: "docs", label: "Docs", icon: <svg />, href: "/docs" },
        ]}
        maxFooterActions={1}
      />,
    );
    const group = screen.getByRole("group", { name: "Utility actions" });
    fireEvent.click(within(group).getByRole("button", { name: "Help" }));
    expect(onHelp).toHaveBeenCalledTimes(1);
    expect(within(group).queryByRole("link", { name: "Docs" })).not.toBeInTheDocument();
  });

  it("footerSlot replaces the built-in footer", () => {
    render(<AppSidebar sections={sections} user={{ name: "Ada" }} footerSlot={<p>Custom footer</p>} />);
    expect(screen.getByText("Custom footer")).toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Ada" })).not.toBeInTheDocument();
  });
});

describe("AppSidebar — collapsed rail parent expands the rail (Sprint 9)", () => {
  const projects = () => screen.getByRole("button", { name: "Projects" });
  const submenuOf = (btn: HTMLElement) => document.getElementById(btn.getAttribute("aria-controls") ?? "");

  it.each([
    ["Enter", "{Enter}"],
    ["Space", " "],
  ])("uncontrolled: %s on a rail parent expands the rail, opens its submenu and keeps focus", async (_k, key) => {
    const user = userEvent.setup();
    const onCollapsedChange = vi.fn();
    const { container } = render(
      <AppSidebar sections={sections} defaultCollapsed onCollapsedChange={onCollapsedChange} />
    );
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
    act(() => projects().focus());
    await user.keyboard(key);
    expect(container.querySelector("aside")).not.toHaveClass("app-sidebar--collapsed");
    expect(onCollapsedChange).toHaveBeenCalledWith(false);
    const btn = projects();
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(submenuOf(btn)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Alpha" })).toBeInTheDocument();
    expect(btn).toHaveFocus();
  });

  it("click on a rail parent whose submenu is already open keeps it open (never toggles closed)", async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    render(
      <AppSidebar
        sections={sections}
        defaultCollapsed
        defaultExpandedIds={["projects"]}
        onExpandedChange={onExpandedChange}
      />
    );
    await user.click(projects());
    expect(projects()).toHaveAttribute("aria-expanded", "true");
    expect(onExpandedChange).not.toHaveBeenCalled();
    expect(projects()).toHaveFocus();
  });

  it("expanded rail: parent click still toggles the submenu (unchanged)", async () => {
    const user = userEvent.setup();
    render(<AppSidebar sections={sections} />);
    await user.click(projects());
    expect(projects()).toHaveAttribute("aria-expanded", "true");
    await user.click(projects());
    expect(projects()).toHaveAttribute("aria-expanded", "false");
    expect(projects()).not.toHaveAttribute("aria-controls");
  });

  it("controlled: requests onCollapsedChange(false) + onExpandedChange, and honours the app's answer", async () => {
    const user = userEvent.setup();
    const onCollapsedChange = vi.fn();
    const onExpandedChange = vi.fn();
    const { container, rerender } = render(
      <AppSidebar
        sections={sections}
        collapsed
        onCollapsedChange={onCollapsedChange}
        expandedIds={[]}
        onExpandedChange={onExpandedChange}
      />
    );
    await user.click(projects());
    expect(onCollapsedChange).toHaveBeenCalledWith(false);
    expect(onExpandedChange).toHaveBeenCalledWith(["projects"]);
    // App has not applied the change yet: still a rail, no dangling aria-controls.
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
    expect(projects()).toHaveAttribute("aria-expanded", "false");
    expect(projects()).not.toHaveAttribute("aria-controls");

    rerender(
      <AppSidebar
        sections={sections}
        collapsed={false}
        onCollapsedChange={onCollapsedChange}
        expandedIds={["projects"]}
        onExpandedChange={onExpandedChange}
      />
    );
    expect(projects()).toHaveAttribute("aria-expanded", "true");
    expect(submenuOf(projects())).toBeInTheDocument();
  });

  it("controlled app that declines expansion: a later expand does not steal focus to the parent", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<AppSidebar sections={sections} collapsed onCollapsedChange={() => {}} />);
    await user.click(projects());
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" });
    act(() => toggle.focus());
    rerender(<AppSidebar sections={sections} collapsed={false} onCollapsedChange={() => {}} />);
    expect(toggle).toHaveFocus();
  });

  it("disabled rail parent does nothing", async () => {
    const user = userEvent.setup();
    const onCollapsedChange = vi.fn();
    const disabledSections: AppSidebarSection[] = [
      {
        id: "s",
        tier: "primary",
        grouping: "spacing",
        items: [{ id: "p", label: "Parent", disabled: true, children: [{ id: "c", label: "Child" }] }],
      },
    ];
    const { container } = render(
      <AppSidebar sections={disabledSections} defaultCollapsed onCollapsedChange={onCollapsedChange} />
    );
    await user.click(screen.getByRole("button", { name: "Parent" }));
    expect(onCollapsedChange).not.toHaveBeenCalled();
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
  });

  it("narrow fixed drawer: focus stays on the parent (drawer does not jump to the first link)", async () => {
    mockWidth(true);
    const user = userEvent.setup();
    const { container } = render(<AppSidebar sections={sections} fixed />);
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
    await user.click(projects());
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--drawer-open");
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    expect(projects()).toHaveFocus();
    expect(projects()).toHaveAttribute("aria-expanded", "true");
  });
});

describe("AppSidebar — nested chevron size (0×0 regression)", () => {
  it.each([
    ["comfortable", "16"],
    ["compact", "14"],
  ] as const)("%s: nested-parent chevron svg has explicit %spx dimensions", (density, px) => {
    const { container } = render(<AppSidebar sections={sections} density={density} />);
    const svg = container.querySelector(".app-sidebar__chevron svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("width", px);
    expect(svg).toHaveAttribute("height", px);
  });

  it("profile arrow uses the same sized chevron", () => {
    const { container } = render(<AppSidebar sections={sections} user={{ name: "Jo", onClick: () => {} }} />);
    expect(container.querySelector(".app-sidebar__profile-arrow svg")).toHaveAttribute("width", "16");
  });
});

const foldSections: AppSidebarSection[] = [
  {
    id: "projects",
    tier: "secondary",
    grouping: "label",
    label: "Projects",
    collapsible: true,
    items: [{ id: "ask", label: "Ask Atlas" }],
  },
  {
    id: "pinned",
    tier: "secondary",
    grouping: "label",
    label: "Pinned",
    collapsible: true,
    defaultCollapsed: true,
    items: [{ id: "pin-1", label: "Q3 plan" }],
  },
  {
    id: "static",
    tier: "tertiary",
    grouping: "label",
    label: "Static",
    items: [{ id: "s-1", label: "Static item" }],
  },
];

describe("AppSidebar — collapsible section labels", () => {
  const toggle = (name: RegExp | string) => screen.getByRole("button", { name });
  // Node's built-in (file-less) localStorage can shadow jsdom's — use an in-memory stub (as above).
  let restoreStorage: (() => void) | null = null;
  beforeEach(() => {
    const store = new Map<string, string>();
    const original = Object.getOwnPropertyDescriptor(window, "localStorage");
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, v),
        removeItem: (k: string) => void store.delete(k),
        clear: () => store.clear(),
      },
    });
    restoreStorage = () => {
      if (original) Object.defineProperty(window, "localStorage", original);
    };
  });
  afterEach(() => restoreStorage?.());

  it("static labels (no collapsible) render exactly as before: a div, not a button", () => {
    const { container } = render(<AppSidebar sections={foldSections} />);
    const label = within(container.querySelector('[data-grouping="label"]:last-child') as HTMLElement).getByText("Static");
    expect(label.tagName).toBe("DIV");
    expect(screen.queryByRole("button", { name: "Static" })).toBeNull();
  });

  it("label is a disclosure button whose name equals the visible label, wired to its list", () => {
    render(<AppSidebar sections={foldSections} />);
    const btn = toggle("Projects");
    expect(btn).toHaveAttribute("aria-expanded", "true");
    const list = document.getElementById(btn.getAttribute("aria-controls") ?? "");
    expect(list?.tagName).toBe("UL");
    expect(list).not.toHaveAttribute("hidden");
    expect(screen.getByRole("button", { name: "Ask Atlas" })).toBeInTheDocument();
  });

  it("defaultCollapsed folds the section: items leave the a11y tree, aria-controls still resolves", () => {
    render(<AppSidebar sections={foldSections} />);
    const btn = toggle("Pinned");
    expect(btn).toHaveAttribute("aria-expanded", "false");
    const list = document.getElementById(btn.getAttribute("aria-controls") ?? "");
    expect(list).toHaveAttribute("hidden");
    expect(screen.queryByRole("button", { name: "Q3 plan" })).toBeNull();
  });

  it.each([
    ["click", null],
    ["Enter", "{Enter}"],
    ["Space", " "],
  ])("uncontrolled: %s toggles and reports ids", async (_k, key) => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<AppSidebar sections={foldSections} onCollapsedSectionsChange={onChange} />);
    const btn = toggle("Projects");
    if (key) {
      act(() => btn.focus());
      await user.keyboard(key);
    } else {
      await user.click(btn);
    }
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "Ask Atlas" })).toBeNull();
    expect(onChange).toHaveBeenLastCalledWith(expect.arrayContaining(["projects", "pinned"]));
    expect(btn).toHaveFocus();
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Ask Atlas" })).toBeInTheDocument();
  });

  it("defaultCollapsedSectionIds unions with section defaults", () => {
    render(<AppSidebar sections={foldSections} defaultCollapsedSectionIds={["projects"]} />);
    expect(toggle("Projects")).toHaveAttribute("aria-expanded", "false");
    expect(toggle("Pinned")).toHaveAttribute("aria-expanded", "false");
  });

  it("controlled: collapsedSectionIds drives state; clicks only request a change", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(
      <AppSidebar sections={foldSections} collapsedSectionIds={[]} onCollapsedSectionsChange={onChange} />
    );
    expect(toggle("Pinned")).toHaveAttribute("aria-expanded", "true");
    await user.click(toggle("Projects"));
    expect(onChange).toHaveBeenCalledWith(["projects"]);
    expect(toggle("Projects")).toHaveAttribute("aria-expanded", "true");
    rerender(
      <AppSidebar sections={foldSections} collapsedSectionIds={["projects"]} onCollapsedSectionsChange={onChange} />
    );
    expect(toggle("Projects")).toHaveAttribute("aria-expanded", "false");
  });

  it("persists folded sections with persistenceKey and restores them over section defaults", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<AppSidebar sections={foldSections} persistenceKey="sb-test" />);
    await user.click(toggle("Projects"));
    await user.click(toggle("Pinned"));
    const stored = JSON.parse(window.localStorage.getItem("sb-test") ?? "null");
    expect(stored).toMatchObject({ collapsed: false, collapsedSections: ["projects"] });
    unmount();
    render(<AppSidebar sections={foldSections} persistenceKey="sb-test" />);
    expect(toggle("Projects")).toHaveAttribute("aria-expanded", "false");
    expect(toggle("Pinned")).toHaveAttribute("aria-expanded", "true");
  });

  it("reads old payloads without collapsedSections (section defaults apply)", () => {
    window.localStorage.setItem("sb-test", JSON.stringify({ collapsed: false, expanded: [] }));
    render(<AppSidebar sections={foldSections} persistenceKey="sb-test" />);
    expect(toggle("Pinned")).toHaveAttribute("aria-expanded", "false");
    expect(toggle("Projects")).toHaveAttribute("aria-expanded", "true");
  });

  it("sidebars without collapsible sections keep the old payload shape", () => {
    render(<AppSidebar sections={sections} persistenceKey="sb-test" />);
    const stored = JSON.parse(window.localStorage.getItem("sb-test") ?? "null");
    expect(stored).not.toHaveProperty("collapsedSections");
  });

  it("folded section containing the active item stays folded and says so in its name", () => {
    const { container } = render(<AppSidebar sections={foldSections} activeItemId="pin-1" />);
    const btn = toggle("Pinned (contains current page)");
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(btn).not.toHaveAttribute("aria-current");
    expect(container.querySelector(".app-sidebar__section-current-dot")).toBeInTheDocument();
  });

  it("unfolding drops the hint: name is the visible label again", async () => {
    const user = userEvent.setup();
    render(<AppSidebar sections={foldSections} activeItemId="pin-1" />);
    await user.click(toggle("Pinned (contains current page)"));
    expect(toggle("Pinned")).toHaveAttribute("aria-expanded", "true");
    expect(toggle("Pinned")).not.toHaveAttribute("aria-label");
  });

  it("collapsed rail: folded sections still show their item icons (rail ignores folding)", () => {
    render(<AppSidebar sections={foldSections} defaultCollapsed />);
    expect(screen.getByRole("button", { name: "Q3 plan" })).toBeInTheDocument();
  });

  it("collapsible is ignored without grouping=label", () => {
    render(
      <AppSidebar
        sections={[{ id: "x", tier: "primary", grouping: "spacing", label: "X", collapsible: true, items: [{ id: "a", label: "A" }] }]}
      />
    );
    expect(screen.queryByRole("button", { name: "X" })).toBeNull();
    expect(screen.getByRole("button", { name: "A" })).toBeInTheDocument();
  });

  it("axe: no ARIA / name violations (open and folded)", async () => {
    const user = userEvent.setup();
    const { container } = render(<AppSidebar sections={foldSections} activeItemId="pin-1" />);
    const rules = {
      runOnly: {
        type: "rule" as const,
        values: ["aria-allowed-attr", "aria-valid-attr-value", "aria-valid-attr", "button-name", "aria-prohibited-attr", "nested-interactive", "duplicate-id-aria", "list", "listitem", "label-content-name-mismatch"],
      },
    };
    let res = await axe.run(container, rules);
    expect(res.violations.map((v) => v.id)).toEqual([]);
    await user.click(toggle("Projects"));
    res = await axe.run(container, rules);
    expect(res.violations.map((v) => v.id)).toEqual([]);
  });
});

describe("AppSidebar — header logo slot", () => {
  const wordmark = <svg data-testid="wordmark" viewBox="0 0 120 24"><text x="0" y="18">ATLAS</text></svg>;
  const mark = <svg data-testid="mark" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>;

  it("icon + title render unchanged (tile + title paragraph)", () => {
    const { container } = render(
      <AppSidebar sections={sections} header={{ icon: <span data-testid="ic" />, title: "Control", subtitle: "Ws" }} />
    );
    const tile = container.querySelector(".app-sidebar__header-icon");
    expect(tile).toContainElement(screen.getByTestId("ic"));
    expect(container.querySelector(".app-sidebar__logo")).toBeNull();
    expect(container.querySelector(".app-sidebar__header")).not.toHaveClass("app-sidebar__header--logo");
    expect(container.querySelector(".app-sidebar__title")).toHaveTextContent("Control");
    // toggle stays first in the header row by default
    expect(container.querySelector(".app-sidebar__header")?.firstElementChild).toHaveClass("app-sidebar__collapse");
  });

  it("logo renders unboxed (no 40px tile) and is named by logoLabel when there is no title", () => {
    const { container } = render(<AppSidebar sections={sections} header={{ logo: wordmark, logoLabel: "Atlas" }} />);
    const logo = container.querySelector(".app-sidebar__logo");
    expect(logo).toContainElement(screen.getByTestId("wordmark"));
    expect(logo?.closest(".app-sidebar__header-icon")).toBeNull();
    expect(screen.getByRole("img", { name: "Atlas" })).toBe(logo);
    expect(container.querySelector(".app-sidebar__title")).toBeNull();
  });

  it("logo with its own aria-label is used as is", () => {
    render(
      <AppSidebar
        sections={sections}
        header={{ logo: <svg role="img" aria-label="Atlas home" viewBox="0 0 10 10" /> }}
      />
    );
    expect(screen.getByRole("img", { name: "Atlas home" })).toBeInTheDocument();
  });

  it("logo + title: logo is decorative, title names the header", () => {
    const { container } = render(<AppSidebar sections={sections} header={{ logo: wordmark, title: "Atlas" }} />);
    expect(container.querySelector(".app-sidebar__logo")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(".app-sidebar__title")).toHaveTextContent("Atlas");
  });

  it("warns in dev when a logo has no accessible name", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<AppSidebar sections={sections} header={{ logo: wordmark }} />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("logoLabel"));
    warn.mockRestore();
  });

  it("rail shows logoCollapsed with the same name", () => {
    render(
      <AppSidebar sections={sections} defaultCollapsed header={{ logo: wordmark, logoCollapsed: mark, logoLabel: "Atlas" }} />
    );
    expect(screen.queryByTestId("wordmark")).toBeNull();
    expect(screen.getByRole("img", { name: "Atlas" })).toContainElement(screen.getByTestId("mark"));
  });

  it("rail falls back to icon, then nothing", () => {
    const { container, unmount } = render(
      <AppSidebar sections={sections} defaultCollapsed header={{ logo: wordmark, icon: <span data-testid="ic" />, logoLabel: "Atlas" }} />
    );
    expect(container.querySelector(".app-sidebar__header-icon")).toContainElement(screen.getByTestId("ic"));
    expect(screen.queryByTestId("wordmark")).toBeNull();
    unmount();
    const r2 = render(<AppSidebar sections={sections} defaultCollapsed header={{ logo: wordmark, logoLabel: "Atlas" }} />);
    expect(r2.container.querySelector(".app-sidebar__logo, .app-sidebar__header-icon")).toBeNull();
  });
});

describe("AppSidebar — collapseTogglePosition", () => {
  it("end: toggle sits after header content and trailing, and stays in the rail", () => {
    const { container } = render(
      <AppSidebar
        sections={sections}
        collapseTogglePosition="end"
        header={{ logo: <svg viewBox="0 0 10 10" />, logoLabel: "Atlas", trailing: <span data-testid="tr" /> }}
      />
    );
    const header = container.querySelector(".app-sidebar__header")!;
    expect(header).toHaveClass("app-sidebar__header--toggle-end");
    expect(header.lastElementChild).toHaveClass("app-sidebar__collapse");
    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }));
    expect(container.querySelector("aside")).toHaveClass("app-sidebar--collapsed");
    const again = screen.getByRole("button", { name: "Toggle sidebar" });
    expect(again).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(again);
    expect(container.querySelector("aside")).not.toHaveClass("app-sidebar--collapsed");
  });

  it("end without header still renders the toggle", () => {
    const { container } = render(<AppSidebar sections={sections} collapseTogglePosition="end" />);
    expect(container.querySelector(".app-sidebar__header--toggle-end .app-sidebar__collapse")).toBeInTheDocument();
  });
});

describe("AppSidebar row actions, chevron side, empty groups", () => {
  const build = (item: Partial<AppSidebarSection["items"][number]>): AppSidebarSection[] => [
    { id: "s", tier: "primary", grouping: "spacing", items: [{ id: "p", label: "Research", ...item }] },
  ];

  it("chevronPosition: end by default, start on request", () => {
    const s = build({ children: [{ id: "c", label: "Child" }] });
    const order = () => {
      const btn = screen.getByRole("button", { name: "Research" });
      const kids = Array.from(btn.children).map((n) => n.className.split(" ")[0]);
      return [kids.indexOf("app-sidebar__chevron"), kids.indexOf("app-sidebar__item-label")];
    };
    const { rerender } = render(<AppSidebar sections={s} showCollapseToggle={false} />);
    expect(order()).toEqual([1, 0]);
    rerender(<AppSidebar sections={s} showCollapseToggle={false} chevronPosition="start" />);
    expect(order()).toEqual([0, 1]);
  });

  it("actions are a sibling of the row control: Tab reaches them and they do not select or toggle the row", async () => {
    const onSelect = vi.fn();
    const onAction = vi.fn();
    const actions = <button aria-label="Options for Research" onClick={onAction} />;
    const { container, rerender } = render(
      <AppSidebar sections={build({ actions, href: "/r" })} onItemSelect={onSelect} showCollapseToggle={false} />,
    );
    const action = screen.getByRole("button", { name: "Options for Research" });
    expect(action.closest("a, button.app-sidebar__link")).toBeNull();
    await userEvent.tab();
    expect(screen.getByRole("link", { name: "Research" })).toHaveFocus();
    await userEvent.tab();
    expect(action).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onSelect).not.toHaveBeenCalled();
    expect((await axe.run(container)).violations).toEqual([]);

    rerender(<AppSidebar sections={build({ actions, children: [{ id: "c", label: "Child" }] })} showCollapseToggle={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Options for Research" }));
    expect(screen.getByRole("button", { name: "Research" })).toHaveAttribute("aria-expanded", "false");

    rerender(<AppSidebar collapsed sections={build({ actions })} showCollapseToggle={false} />);
    expect(screen.queryByRole("button", { name: "Options for Research" })).toBeNull();
  });

  it("empty group: children [] + emptyLabel opens and shows the text", async () => {
    const { container } = render(<AppSidebar sections={build({ children: [], emptyLabel: "No chats yet" })} showCollapseToggle={false} />);
    const parent = screen.getByRole("button", { name: "Research" });
    expect(parent).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("No chats yet")).toBeNull();
    await userEvent.click(parent);
    expect(parent).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById(parent.getAttribute("aria-controls")!)).toContainElement(screen.getByText("No chats yet"));
    expect(screen.getByText("No chats yet").closest("button, a")).toBeNull();
    expect((await axe.run(container)).violations).toEqual([]);
  });

  it("empty group: createAction is enough, and defaultExpanded works", () => {
    render(<AppSidebar sections={build({ children: [], defaultExpanded: true, createAction: { label: "New chat", onClick: () => {} } })} />);
    expect(screen.getByText("New chat")).toBeInTheDocument();
  });

  it("children [] alone stays a plain row, so existing links keep working", () => {
    render(<AppSidebar sections={build({ children: [], href: "/r" })} />);
    expect(screen.getByRole("link", { name: "Research" })).toHaveAttribute("href", "/r");
  });
});
