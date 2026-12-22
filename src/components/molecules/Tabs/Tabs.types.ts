import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export type TabsOrientation = "horizontal" | "vertical";

/**
 * - `line` — underline indicator (default)
 * - `minimal` — soft fill on active tab
 * - `segmented` — single rounded “one box” track, sliding pill + icon/label (shadcn-style)
 */
export type TabsVariant = "line" | "minimal" | "segmented";

export type TabsSize = "sm" | "md";

/**
 * - `wrap` — tabs flow to multiple rows when needed (default)
 * - `nowrap` — single row; overflow scrolls horizontally
 * - `equal` — tabs share width evenly on one row; long labels wrap inside each tab
 */
export type TabsListLayout = "wrap" | "nowrap" | "equal";

/**
 * Icon + label arrangement inside each tab trigger.
 * - `inline` — icon and label on one row (default)
 * - `stacked` — icon above label
 */
export type TabsTriggerLayout = "inline" | "stacked";

/**
 * Horizontal alignment of icon+label inside the tab trigger (LTR).
 * @default "center"
 */
export type TabsTriggerAlign = "start" | "center" | "end";

/**
 * Horizontal inset of each trigger in the `line` variant (horizontal orientation).
 * - `default` — triggers padded `--space-1` × `--space-2` (8px 16px); tabs touch each other.
 * - `flush` — no inline padding: the first tab's text aligns with the content edge, tabs are
 *   separated by a `--space-3` gap (24px; `--space-2` at `size="sm"`), and the active underline
 *   is exactly the label width. Hover changes text colour only (no fill hugging the text).
 * Ignored for `minimal` / `segmented` and for `orientation="vertical"`. With `listLayout="equal"`
 * the underline spans the equal-width cell.
 * @default "default"
 */
export type TabsTriggerInset = "default" | "flush";

/**
 * Keyboard activation (aligned with Radix Tabs).
 * - `automatic` — moving focus with arrows activates that tab (default).
 * - `manual` — arrows only move focus; activate with Enter or Space on the focused tab (or click).
 */
export type TabsActivationMode = "automatic" | "manual";

/**
 * Enter animation for the visible tab panel (shadcn-style subtle motion).
 * - `none` — no animation
 * - `fade` — opacity only
 * - `fade-slide` — opacity + short vertical motion
 * - `scale` — opacity + subtle scale
 * - `slide-horizontal` — opacity + slight horizontal motion (entering from the side)
 */
export type TabsContentAnimation = "none" | "fade" | "fade-slide" | "scale" | "slide-horizontal";

/** Context value exposed for advanced composition (mirrors common tabs APIs). */
export interface TabsContextValue {
  value: string;
  setValue: (v: string) => void;
  baseId: string;
  orientation: TabsOrientation;
  variant: TabsVariant;
  size: TabsSize;
  listLayout: TabsListLayout;
  activationMode: TabsActivationMode;
  triggerLayout: TabsTriggerLayout;
  triggerAlign: TabsTriggerAlign;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Selected panel id when controlled */
  value?: string;
  /** Initial panel id when uncontrolled */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
  /** Visual style of the tab row */
  variant?: TabsVariant;
  size?: TabsSize;
  /** Tab strip layout: wrapped rows, single scrolling row, or equal-width columns */
  listLayout?: TabsListLayout;
  /**
   * `line` variant only: `flush` removes trigger inline padding so the first label sits on the
   * content edge, with a token gap between tabs and an underline matching the label width.
   * @default "default"
   */
  triggerInset?: TabsTriggerInset;
  /**
   * Keyboard behavior: automatic (focus = select) vs manual (Enter/Space to select).
   * @default "automatic"
   */
  activationMode?: TabsActivationMode;
  /**
   * Panel enter animation: `fade` | `fade-slide` | `scale` | `slide-horizontal` | `none`.
   * @default "fade"
   */
  contentAnimation?: TabsContentAnimation;
  /**
   * Color of the list divider (horizontal bottom or vertical right border).
   * Selected tab indicator uses the same color unless `indicatorColor` is set.
   */
  dividerColor?: string;
  /** Thickness of the list divider line, e.g. `1` or `"2px"` */
  dividerWidth?: number | string;
  /**
   * Selected-tab indicator color; defaults to `dividerColor` / `--tabs-divider-color`.
   */
  indicatorColor?: string;
  /** Indicator thickness; defaults to `dividerWidth` */
  indicatorWidth?: number | string;
  /** Inactive tab label color */
  inactiveTextColor?: string;
  /**
   * Active tab label color; defaults to the indicator color (same as divider when synced).
   */
  activeTextColor?: string;
  /** Override tab label font size, e.g. `15` or `"0.875rem"` */
  tabFontSize?: number | string;
  /**
   * Icon + label layout for triggers that pass `icon` (ignored for text-only tabs).
   * @default "inline"
   */
  triggerLayout?: TabsTriggerLayout;
  /**
   * Horizontal alignment of icon+label inside each tab (LTR).
   * @default "center"
   */
  triggerAlign?: TabsTriggerAlign;
  children: ReactNode;
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the tablist (maps to `aria-label`) */
  ariaLabel: string;
  children: ReactNode;
}

export interface TabsTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "role"> {
  value: string;
  children: ReactNode;
  /** Optional icon before the label (e.g. lucide icon or `<Icon />`). */
  icon?: ReactNode;
  /** Disable this tab (not focusable, not selectable) */
  disabled?: boolean;
  /** Override parent `Tabs` `triggerLayout` for this tab only */
  triggerLayout?: TabsTriggerLayout;
  /** Override parent `Tabs` `triggerAlign` for this tab only */
  triggerAlign?: TabsTriggerAlign;
  /**
   * Makes the tab closable (document / editor tabs). Shows a close (×) icon after the label and
   * calls this when it is clicked, when the focused tab gets <kbd>Delete</kbd>, or on a
   * middle-click. The caller removes the tab (and picks the next selected value) — the component
   * never removes it on its own. Not offered on a disabled tab.
   */
  onClose?: () => void;
  /**
   * Tooltip for the close icon. The icon is pointer-only (a button cannot sit inside the tab
   * button); keyboard and screen-reader users close with Delete, announced via `aria-keyshortcuts`.
   * @default "Close tab"
   */
  closeLabel?: string;
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  children: ReactNode;
  /** When true, inactive panels stay mounted but hidden (preserves state) */
  forceMount?: boolean;
}
