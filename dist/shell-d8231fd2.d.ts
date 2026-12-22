import * as react_jsx_runtime from 'react/jsx-runtime';
import React__default from 'react';
import { I as IconSource } from './index-8a491a10.js';

interface AvatarProps {
    src?: string;
    alt?: string;
    name?: string;
    initials?: string;
    icon?: string | React.ReactNode;
    fallback?: React.ReactNode;
    size?: number;
    shape?: "circle" | "rounded" | "square";
    rounded?: "0" | "1" | "2" | "3" | "4" | "5";
    status?: "online" | "offline" | "busy" | "away" | "none";
    statusColor?: string;
    statusPosition?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
    color?: string;
    backgroundColor?: string;
    textColor?: string;
    iconColor?: string;
    iconSize?: number;
    preserveColors?: boolean;
    bordered?: boolean;
    borderColor?: string;
    className?: string;
    style?: React.CSSProperties;
}

type AppSidebarTier = "primary" | "secondary" | "tertiary";
/**
 * Row density. `comfortable` (default): 15px medium labels, 24px icons, 44px rows.
 * `compact`: 14px regular labels (active row medium weight), headings with wider tracking, 18px icons with a
 * lighter stroke, 32px rows — a dense, docs-style navigation.
 */
type AppSidebarDensity = "comfortable" | "compact";
/** One grouping method per section (UX Governance). */
type AppSidebarSectionGrouping = "label" | "spacing" | "divider";
type AppSidebarTrailingPreset = "lock" | "check" | "none";
interface AppSidebarNavItem {
    id: string;
    label: string;
    icon?: IconSource | React__default.ReactNode;
    disabled?: boolean;
    trailing?: AppSidebarTrailingPreset | IconSource | React__default.ReactNode;
    trailingLabel?: string;
    href?: string;
    onClick?: (id: string, item: AppSidebarNavItem) => void;
    /** Context layer: nested routes (workspaces, chats, projects). */
    children?: AppSidebarNavItem[];
    /** Initial expanded when item has `children`. */
    defaultExpanded?: boolean;
    /** e.g. “+ Create New” under nested list */
    createAction?: {
        label: string;
        onClick: () => void;
        icon?: IconSource | React__default.ReactNode;
    };
}
interface AppSidebarSection {
    id: string;
    tier: AppSidebarTier;
    grouping: AppSidebarSectionGrouping;
    /** Required when `grouping === "label"` */
    label?: string;
    items: AppSidebarNavItem[];
    /**
     * Make the section label a disclosure button that folds the section's items
     * (`aria-expanded` / `aria-controls`). Only applies with `grouping: "label"` and a `label`;
     * ignored otherwise. Default `false` (static label, unchanged).
     *
     * Folding is ignored in the collapsed rail (labels are hidden there, so every item icon stays
     * reachable). A folded section that contains the active item keeps folded; its label shows a
     * dot and announces "(contains current page)".
     */
    collapsible?: boolean;
    /**
     * Start folded (uncontrolled). Only used with `collapsible`. Not to be confused with the
     * sidebar-level `defaultCollapsed` (rail). Overridden by `defaultCollapsedSectionIds`
     * (unioned) and by a stored `persistenceKey` payload (replaces).
     */
    defaultCollapsed?: boolean;
}
/**
 * Theme overrides (set on sidebar root as CSS variables).
 * Names align with `AppSidebar.css` — use hex, rgb(), or any valid CSS color.
 */
type AppSidebarTokens = Partial<{
    noir0: string;
    noir1: string;
    noir2: string;
    noir3: string;
    sidebarText: string;
    sidebarTextMuted: string;
    sidebarHover: string;
    sidebarActiveBg: string;
    sidebarActiveTint: string;
    sidebarFocus: string;
    sidebarBorder: string;
    sidebarBorderStrong: string;
    /** Default (inactive) nav row icons */
    sidebarNavIcon: string;
    /** Active row icons */
    sidebarNavIconActive: string;
    /** Footer utility icon buttons */
    sidebarUtilityIcon: string;
    /** “Create new” dashed border */
    sidebarCreateDash: string;
}>;
/** Optional `className` hooks (Tailwind-friendly). */
type AppSidebarClassNames = Partial<{
    root: string;
    header: string;
    headerTrailing: string;
    nav: string;
    footer: string;
    footerRow: string;
    footerProfile: string;
    footerUtilities: string;
}>;
/** Footer column order — default matches common apps (avatar left, utilities right). */
type AppSidebarFooterLayout = "profileFirst" | "utilitiesFirst";
interface AppSidebarHeaderBase {
    /** Square icon tile (40×40) before the title. With `logo`, used only as the rail fallback. */
    icon?: React__default.ReactNode;
    subtitle?: string;
    /** End of header row (e.g. theme, notifications) — similar to Vercel / Linear shell actions. Hidden in the collapsed rail. */
    trailing?: React__default.ReactNode;
    /**
     * Unboxed brand mark (e.g. a wordmark `<svg>` or `<img>`) shown at its natural aspect ratio,
     * height capped by `--app-sidebar-logo-max-height` (default `--space-4`, 32px). Replaces the
     * `icon` tile in the expanded sidebar.
     */
    logo?: React__default.ReactNode;
    /** Mark shown in the collapsed rail. Falls back to `icon`, then nothing. Only used with `logo`. */
    logoCollapsed?: React__default.ReactNode;
    /**
     * Accessible name of the logo (e.g. "Atlas"). When there is no `title`, the header needs a
     * name: pass `logoLabel`, or give the `logo` element its own `aria-label`. With a `title`,
     * the logo is decorative (`aria-hidden`) and the title names the header.
     */
    logoLabel?: string;
}
/** Header content. One of `title` or `logo` is required. */
type AppSidebarHeader = AppSidebarHeaderBase & ({
    title: string;
    logo?: React__default.ReactNode;
} | {
    title?: string;
    logo: React__default.ReactNode;
});
/** Where the built-in collapse toggle sits in the header row. */
type AppSidebarCollapseTogglePosition = "start" | "end";
interface AppSidebarUser {
    avatarProps?: Partial<AvatarProps>;
    avatar?: React__default.ReactNode;
    name: string;
    /** Role line (secondary emphasis) */
    role?: string;
    /** @deprecated prefer `role` */
    description?: string;
    /** Entire profile row — menu / account */
    onClick?: () => void;
    profileRowLabel?: string;
}
interface AppSidebarFooterAction {
    id: string;
    icon: IconSource | React__default.ReactNode;
    label: string;
    onClick?: () => void;
    href?: string;
}
interface AppSidebarProps extends Omit<React__default.HTMLAttributes<HTMLElement>, "children"> {
    /**
     * Data-driven sidebar rail with nested groups, collapse, footer identity, and utility actions.
     * Use `DashboardShell` (or legacy `AppShell`) when you also want the right-side top bar/content area to track collapse/expand automatically.
     */
    /** Hierarchical navigation (preferred). Flat `items` is wrapped as a single primary section when omitted. */
    sections?: AppSidebarSection[];
    /** Legacy flat list → single primary section (grouping: spacing). */
    items?: AppSidebarNavItem[];
    /**
     * Controlled collapsed (rail) state. While collapsed, activating a parent item that has
     * `children` requests expansion via `onCollapsedChange(false)` and opens that submenu.
     */
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    /**
     * Fires on every collapse/expand request: the toggle button, the drawer backdrop/Escape,
     * and activating a parent item in the collapsed rail (`false`).
     */
    onCollapsedChange?: (collapsed: boolean) => void;
    showCollapseToggle?: boolean;
    collapseToggleLabel?: string;
    /**
     * `start` (default): toggle before the header content. `end`: after the header content and
     * `header.trailing` (e.g. a panel icon right of a logo). The built-in toggle stays visible in
     * the collapsed rail in both positions (`header.trailing` does not).
     */
    collapseTogglePosition?: AppSidebarCollapseTogglePosition;
    /** Expanded width — default 320 (governance). */
    widthExpanded?: number;
    /** Row density — default `comfortable` (see {@link AppSidebarDensity}). */
    density?: AppSidebarDensity;
    /** Collapsed — default 64. */
    widthCollapsed?: number;
    /**
     * Fixed to viewport (`position: fixed`). Default **false** (embedded / flexible layouts).
     * Set **`true`** for dashboard shells; prefer `DashboardShell` to manage the right-side layout.
     */
    fixed?: boolean;
    /**
     * Enables responsive collapse behavior below `collapseBelowWidth`.
     * On mobile widths (below `drawerOverlayBelowWidth`), expanded state becomes a fixed overlay drawer.
     */
    responsive?: boolean;
    /**
     * Max width (px) before “narrow” UX applies — default `1024` (typical tablet / phone).
     * Uses CSS `(max-width: collapseBelowWidth - 1px)`.
     */
    collapseBelowWidth?: number;
    /**
     * Mobile drawer breakpoint. Viewports **strictly below** this width treat expanded sidebar as a fixed overlay drawer.
     * Default **768** (max CSS breakpoint `767px`).
     */
    drawerOverlayBelowWidth?: number;
    /**
     * Advanced/manual layout only.
     * When `fixed`, publishes **`--app-sidebar-offset`** on `document.documentElement` so external layouts can offset main content.
     * If you use `DashboardShell`, you normally do not need to think about this prop.
     */
    publishLayoutOffsetVar?: boolean;
    /** After selecting a nav item on narrow viewports, collapse the rail (drawer) — default true. */
    closeOnNavigateWhenNarrow?: boolean;
    /** Accessible label for the scrim that closes the drawer. */
    backdropCloseLabel?: string;
    /** Prevent page scroll while the narrow expanded drawer is open (only when drawer overlay is shown; requires `fixed`). */
    lockBodyScrollWhenDrawer?: boolean;
    header?: AppSidebarHeader;
    /** Global active leaf id (one `aria-current="page"`). */
    activeItemId?: string | null;
    defaultActiveItemId?: string | null;
    onItemSelect?: (id: string, item: AppSidebarNavItem) => void;
    navLabel?: string;
    user?: AppSidebarUser;
    /** Utility icon actions (right column by default). */
    footerActions?: AppSidebarFooterAction[];
    /** Cap how many utility buttons render (e.g. `1`). */
    maxFooterActions?: number;
    /** `profileFirst` → avatar block left, utility icons right. `utilitiesFirst` flips columns. */
    footerLayout?: AppSidebarFooterLayout;
    /** Replace built-in footer (profile + utilities). You receive full control; keep tokens via `tokens`. */
    footerSlot?: React__default.ReactNode;
    /**
     * Optional CSS-variable overrides on the sidebar root — use only when a host cannot express
     * chrome via `tokens.css` + `data-theme` on `<html>`. Themes like `dark`, `mist`, `*-mist` define
     * `--app-sidebar-*` there so dashboard shells track the document theme automatically.
     */
    tokens?: AppSidebarTokens;
    classNames?: AppSidebarClassNames;
    /**
     * Persist `collapsed` + expanded group ids (localStorage). When any section is `collapsible`,
     * the folded section ids are stored too (`collapsedSections`); older payloads without that
     * field are still read (section defaults apply).
     */
    persistenceKey?: string;
    /** Controlled ids of folded `collapsible` sections. */
    collapsedSectionIds?: string[] | null;
    /** Initially folded section ids (uncontrolled), unioned with each section's `defaultCollapsed`. */
    defaultCollapsedSectionIds?: string[] | null;
    /** Fires with the new folded section ids whenever a section label is toggled. */
    onCollapsedSectionsChange?: (ids: string[]) => void;
    /** Controlled expanded ids for nested groups. */
    expandedIds?: string[] | null;
    defaultExpandedIds?: string[] | null;
    onExpandedChange?: (ids: string[]) => void;
}

/**
 * Application navigation rail / drawer.
 *
 * Collapsed rail + nested groups: the rail has no room for a submenu, so activating a
 * parent item (click, Enter or Space) while collapsed **expands the rail and opens that
 * item's submenu** in one step. Expansion goes through the normal collapse state:
 * uncontrolled → internal state; controlled (`collapsed` prop) → `onCollapsedChange(false)`
 * (if the parent ignores it the rail stays collapsed and the submenu stays hidden, but is
 * remembered as open). Keyboard focus stays on the activated parent item. An already-open
 * submenu is kept open, never toggled closed, by this rail activation.
 */
declare function AppSidebar({ sections: sectionsProp, items: itemsProp, collapsed: collapsedProp, defaultCollapsed, onCollapsedChange, showCollapseToggle, collapseToggleLabel, collapseTogglePosition, widthExpanded, density, widthCollapsed, fixed, responsive, collapseBelowWidth, drawerOverlayBelowWidth, publishLayoutOffsetVar, closeOnNavigateWhenNarrow, backdropCloseLabel, lockBodyScrollWhenDrawer, header, activeItemId: activeItemIdProp, defaultActiveItemId, onItemSelect, navLabel, user, footerActions, maxFooterActions, footerLayout, footerSlot, tokens, classNames, persistenceKey, expandedIds: expandedIdsProp, defaultExpandedIds, onExpandedChange, collapsedSectionIds: collapsedSectionIdsProp, defaultCollapsedSectionIds, onCollapsedSectionsChange, className, style, ...rest }: AppSidebarProps): react_jsx_runtime.JSX.Element;

/** Element used for the scrolling content slot. `main` (default) exposes the `main` landmark. */
type DashboardShellContentElement = "main" | "div";
/** Sidebar config — `AppSidebarProps` with `fixed` optional (the shell defaults it to `true`). */
type DashboardShellSidebarProps = Omit<AppSidebarProps, "fixed"> & {
    fixed?: boolean;
};
interface DashboardShellProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, "children" | "className"> {
    /**
     * Props for `AppSidebar`. **`fixed`** here means the **sidebar rail** is viewport-fixed (left), not
     * that the main column or `AppTopbar` are CSS-fixed. When `fixed`, the main column uses
     * **`margin-inline-start: var(--app-sidebar-offset)`** from `AppSidebar` — do not hard-code rail width.
     *
     * Responsive: `AppSidebar` collapses to its rail below `collapseBelowWidth` (default 1024) and becomes an
     * overlay drawer below `drawerOverlayBelowWidth` (the shell defaults this to **768**).
     */
    sidebar: DashboardShellSidebarProps;
    /**
     * Top of the main column (commonly `<AppTopbar />`, which renders the `banner` landmark). Pinned
     * **above** the scrolling `children` region — it does not scroll with `children`.
     */
    topbar?: React__default.ReactNode;
    /** Main page body: **only this** scrolls vertically inside the shell. */
    children: React__default.ReactNode;
    /** Root element class — merged last (escape hatch). */
    className?: string;
    insetClassName?: string;
    insetStyle?: React__default.CSSProperties;
    /** Wrapper around `topbar` (defaults to zero margin/padding). */
    topbarClassName?: string;
    topbarStyle?: React__default.CSSProperties;
    /** Main content section under the top bar (scrolls independently; defaults include overflow-y auto). */
    contentClassName?: string;
    contentStyle?: React__default.CSSProperties;
    /**
     * When `true` (default), `<AppTopbar />` gets **`sticky={false}`** to avoid `position: sticky`
     * conflicting with iframe/nested scrollers. The bar stays at the top via **flex layout**, not via
     * `sticky`. Set `false` only if you must set `AppTopbar`’s `sticky` yourself.
     */
    pinTopbar?: boolean;
    /**
     * Element for the content slot. Default `"main"` (landmark + skip-link target). Use `"div"` only when
     * `children` already render their own `<main>` (a page must have exactly one `main` landmark).
     */
    contentAs?: DashboardShellContentElement;
    /** `id` of the content slot (skip-link target). Defaults to a generated, unique id. */
    mainId?: string;
    /** Optional accessible name for the content landmark (e.g. the page title). */
    mainLabel?: string;
    /** Visible-on-focus skip link text (WCAG 2.4.1 Bypass Blocks). Default "Skip to main content". */
    skipLinkLabel?: string;
    /** Hide the built-in skip link (only when the host app already provides one). Default `false`. */
    hideSkipLink?: boolean;
}
/** @deprecated Use `DashboardShellProps`. */
type AppShellProps = DashboardShellProps;

/**
 * Dashboard shell: viewport-fixed **sidebar rail** + main column with **`margin-inline-start`**
 * from `--app-sidebar-offset`. **Top bar** above, **scrollable `children`** below in the `main`
 * landmark, plus a skip link that moves focus past the navigation (WCAG 2.4.1).
 *
 * Responsive: the sidebar collapses to its rail below 1024px and becomes an overlay drawer below
 * 768px (`AppSidebar` publishes the matching offset, so the main column always fills the rest).
 */
declare const DashboardShell: React__default.ForwardRefExoticComponent<DashboardShellProps & React__default.RefAttributes<HTMLDivElement>>;

/** @deprecated Use `DashboardShell` — same component, clearer name for dashboard layouts. */
declare const AppShell: React__default.ForwardRefExoticComponent<DashboardShellProps & React__default.RefAttributes<HTMLDivElement>>;

type AppTopbarTheme = "dark" | "light";
interface AppTopbarSearchConfig {
    value?: string;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    placeholder?: string;
    ariaLabel?: string;
    /** Matches `TextInputSearch` / `Select` tiers (default `sm` keeps top bar dense). */
    size?: "sm" | "md" | "lg";
    inputId?: string;
    disabled?: boolean;
    /** Passes through to `InputSearch` (useful when the field is expanded on mobile). */
    showClearButton?: boolean;
}
/** Items for the narrow-layout hamburger menu (popover). */
interface AppTopbarMenuItem {
    id: string;
    label: string;
    icon?: IconSource;
    onClick?: () => void;
    href?: string;
    disabled?: boolean;
    destructive?: boolean;
}
interface AppTopbarAction {
    id: string;
    icon: IconSource;
    label: string;
    onClick?: () => void;
    href?: string;
    disabled?: boolean;
    badgeCount?: number;
    /** Unread dot (no count). */
    badgeDot?: boolean;
    /** Default ghost; use `outlinePrimary` / `primary` for a subtle highlighted quick action. */
    variant?: "ghost" | "outlinePrimary" | "primary";
}
interface AppTopbarProfile {
    avatar?: React__default.ReactNode;
    avatarProps?: Partial<AvatarProps>;
    name?: string;
    onClick?: () => void;
    menuLabel?: string;
    /**
     * Account menu: when set, clicking the avatar opens a popover with these items
     * (e.g. Edit profile, Sign out) instead of calling `onClick`.
     */
    menuItems?: AppTopbarMenuItem[];
}
interface AppTopbarTokens {
    bg?: string;
    bgElevated?: string;
    text?: string;
    textMuted?: string;
    border?: string;
    hover?: string;
    activeBg?: string;
    focusRing?: string;
    shadow?: string;
}
interface AppTopbarClassNames {
    root?: string;
    inner?: string;
    left?: string;
    center?: string;
    right?: string;
    title?: string;
}
interface AppTopbarProps {
    /**
     * Explicit bar chroming. Default `"light"` does **not** add forced Noir — topbar/read surfaces use
     * `--app-shell-topbar-*` from `tokens.css` on `<html>` (set via `data-theme`), so omit this prop
     * in most apps. Use `"dark"` only for a legacy Noir bar independent of document theme (overrides
     * semantic shell tokens locally on the header).
     */
    theme?: AppTopbarTheme;
    title: string;
    titleAs?: "h1" | "h2";
    search?: AppTopbarSearchConfig;
    /** Replaces the default search region (e.g. command bar). */
    centerSlot?: React__default.ReactNode;
    actions?: AppTopbarAction[];
    profile?: AppTopbarProfile;
    /** Narrow layout: opens sidebar drawer / nav when `mobileMenuItems` is not set. */
    onMobileMenuClick?: () => void;
    mobileMenuLabel?: string;
    /**
     * Narrow layout: hamburger opens a menu with these items (aligned with common AppBar patterns).
     * If omitted or empty, the hamburger calls `onMobileMenuClick` instead.
     */
    mobileMenuItems?: AppTopbarMenuItem[];
    /** Visually expanded mobile search panel (`aria-expanded` on the search trigger). */
    mobileSearchTriggerLabel?: string;
    leftSlot?: React__default.ReactNode;
    rightSlot?: React__default.ReactNode;
    sticky?: boolean;
    zIndex?: number;
    /** Viewport width below which center search/slot is hidden and mobile menu may show. */
    collapseCenterBelowWidth?: number;
    /** Enables `useBelowWidth` listeners; set false for SSR-only snapshots. */
    responsive?: boolean;
    /** Inline CSS vars on the header — optional; prefer `tokens.css` `--app-shell-topbar-*` from `data-theme`. */
    tokens?: AppTopbarTokens;
    className?: string;
    classNames?: AppTopbarClassNames;
}

declare const AppTopbar: React__default.FC<AppTopbarProps>;

/**
 * Merge design tokens into `style` for the sidebar root (CSS variables).
 * Keeps layout “practical”: one object overrides global Noir without forking CSS.
 */
declare function mergeSidebarTokensStyle(tokens: AppSidebarTokens | undefined, base?: React__default.CSSProperties): React__default.CSSProperties;

/**
 * Sidebar persistence — shared by AppSidebar and DashboardShell for aligned init state.
 */
type AppSidebarPersistPayload = {
    collapsed?: boolean;
    expanded?: string[];
    /** Folded `collapsible` section ids. Absent in payloads written before this field existed. */
    collapsedSections?: string[];
};
declare function readAppSidebarPersist(key: string | undefined): AppSidebarPersistPayload | null;
/**
 * `collapsedSections` is written only when given, so sidebars without collapsible sections keep
 * the original `{ collapsed, expanded }` payload.
 */
declare function writeAppSidebarPersist(key: string, collapsed: boolean, expanded: string[], collapsedSections?: string[]): void;

declare function mergeTopbarTokensStyle(tokens: AppTopbarTokens | undefined, base?: React__default.CSSProperties): React__default.CSSProperties;

export { AvatarProps as A, AppTopbarTokens as B, AppTopbarClassNames as C, DashboardShell as D, AppTopbarMenuItem as E, mergeSidebarTokensStyle as F, readAppSidebarPersist as G, writeAppSidebarPersist as H, AppSidebarPersistPayload as I, mergeTopbarTokensStyle as J, AppSidebar as a, AppShell as b, AppTopbar as c, DashboardShellProps as d, AppShellProps as e, DashboardShellContentElement as f, DashboardShellSidebarProps as g, AppSidebarProps as h, AppSidebarNavItem as i, AppSidebarSection as j, AppSidebarTier as k, AppSidebarDensity as l, AppSidebarSectionGrouping as m, AppSidebarHeader as n, AppSidebarUser as o, AppSidebarFooterAction as p, AppSidebarTrailingPreset as q, AppSidebarTokens as r, AppSidebarClassNames as s, AppSidebarFooterLayout as t, AppSidebarCollapseTogglePosition as u, AppTopbarProps as v, AppTopbarTheme as w, AppTopbarSearchConfig as x, AppTopbarAction as y, AppTopbarProfile as z };
