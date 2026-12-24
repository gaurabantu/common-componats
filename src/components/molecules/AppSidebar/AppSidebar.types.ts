import type React from "react";
import type { IconSource } from "../../atoms/Icon";
import type { AvatarProps } from "../../atoms/Avatar/Avatar.types";

export type AppSidebarTier = "primary" | "secondary" | "tertiary";
/**
 * Row density. `comfortable` (default): 15px medium labels, 24px icons, 44px rows.
 * `compact`: 14px regular labels (active row medium weight), headings with wider tracking, 18px icons with a
 * lighter stroke, 32px rows — a dense, docs-style navigation.
 */
export type AppSidebarDensity = "comfortable" | "compact";

/** One grouping method per section (UX Governance). */
export type AppSidebarSectionGrouping = "label" | "spacing" | "divider";

export type AppSidebarTrailingPreset = "lock" | "check" | "none";

export interface AppSidebarNavItem {
  id: string;
  label: string;
  icon?: IconSource | React.ReactNode;
  disabled?: boolean;
  trailing?: AppSidebarTrailingPreset | IconSource | React.ReactNode;
  trailingLabel?: string;
  href?: string;
  onClick?: (id: string, item: AppSidebarNavItem) => void;
  /** Context layer: nested routes (workspaces, chats, projects). */
  children?: AppSidebarNavItem[];
  /**
   * Text shown when the group is open and has no children (e.g. "No chats yet"). Set it to let
   * `children: []` render as an empty group (`""` = no text); without `emptyLabel` or `createAction`
   * an empty `children` array renders a plain row, so existing data keeps working.
   */
  emptyLabel?: string;
  /**
   * Row actions, usually one icon button that opens a `Menu`. Rendered beside the row's link or button,
   * never inside it; shown on row hover, on keyboard focus, while its menu is open, and always on touch
   * screens. Hidden in the collapsed rail. Give the button a name that includes the row
   * (e.g. "Options for Atlas rollout").
   */
  actions?: React.ReactNode;
  /** Initial expanded when item has `children`. */
  defaultExpanded?: boolean;
  /** e.g. “+ Create New” under nested list */
  createAction?: {
    label: string;
    onClick: () => void;
    icon?: IconSource | React.ReactNode;
  };
}

export interface AppSidebarSection {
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
export type AppSidebarTokens = Partial<{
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
export type AppSidebarClassNames = Partial<{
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
export type AppSidebarFooterLayout = "profileFirst" | "utilitiesFirst";

interface AppSidebarHeaderBase {
  /** Square icon tile (40×40) before the title. With `logo`, used only as the rail fallback. */
  icon?: React.ReactNode;
  subtitle?: string;
  /** End of header row (e.g. theme, notifications) — similar to Vercel / Linear shell actions. Hidden in the collapsed rail. */
  trailing?: React.ReactNode;
  /**
   * Unboxed brand mark (e.g. a wordmark `<svg>` or `<img>`) shown at its natural aspect ratio,
   * height capped by `--app-sidebar-logo-max-height` (default `--space-4`, 32px). Replaces the
   * `icon` tile in the expanded sidebar.
   */
  logo?: React.ReactNode;
  /** Mark shown in the collapsed rail. Falls back to `icon`, then nothing. Only used with `logo`. */
  logoCollapsed?: React.ReactNode;
  /**
   * Accessible name of the logo (e.g. "Atlas"). When there is no `title`, the header needs a
   * name: pass `logoLabel`, or give the `logo` element its own `aria-label`. With a `title`,
   * the logo is decorative (`aria-hidden`) and the title names the header.
   */
  logoLabel?: string;
}

/** Header content. One of `title` or `logo` is required. */
export type AppSidebarHeader = AppSidebarHeaderBase &
  (
    | { title: string; logo?: React.ReactNode }
    | { title?: string; logo: React.ReactNode }
  );

/** Side of the chevron on rows with children. */
export type AppSidebarChevronPosition = "start" | "end";

/** Where the built-in collapse toggle sits in the header row. */
export type AppSidebarCollapseTogglePosition = "start" | "end";

export interface AppSidebarUser {
  avatarProps?: Partial<AvatarProps>;
  avatar?: React.ReactNode;
  name: string;
  /** Role line (secondary emphasis) */
  role?: string;
  /** @deprecated prefer `role` */
  description?: string;
  /** Entire profile row — menu / account */
  onClick?: () => void;
  profileRowLabel?: string;
}

export interface AppSidebarFooterAction {
  id: string;
  icon: IconSource | React.ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
}

export interface AppSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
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
  /** Expanded width in px. Omitted = the theme's `--app-sidebar-width`, else 320 (governance). */
  widthExpanded?: number;
  /** Side of the open / close chevron on rows with children. Default `end`. */
  chevronPosition?: AppSidebarChevronPosition;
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
  footerSlot?: React.ReactNode;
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
