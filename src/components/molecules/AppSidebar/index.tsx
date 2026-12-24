"use client";

import React, { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "../../atoms/Icon";
import type { IconSource } from "../../atoms/Icon";
import Avtar from "../../atoms/Avatar";
import type {
  AppSidebarHeader,
  AppSidebarProps,
  AppSidebarNavItem,
  AppSidebarSection,
} from "./AppSidebar.types";
import { mergeSidebarTokensStyle } from "./AppSidebar.chrome";
import { cls, renderTrailingIcon } from "./AppSidebar.utils";
import {
  normalizeSections,
  findParentIdsForActiveItem,
  getInitialExpandedSet,
  getInitialCollapsedSectionSet,
  isCollapsibleSection,
  isGroupItem,
  sectionContainsItem,
} from "./AppSidebar.tree";
import AppSidebarTooltipHost from "./AppSidebarTooltipHost";
import { readAppSidebarPersist, writeAppSidebarPersist } from "./AppSidebar.persist";
import { useBelowWidth } from "./AppSidebar.responsive";
import { isSafeHref } from "../../../utils/safeHref";
import "./AppSidebar.css";

const NAV_ICON = 24;
const TRAIL_ICON = 24;
const FOOTER_ACTION_ICON = 18;

const chevronRailLeft = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M15 6l-6 6 6 6" />
  </svg>
);

const chevronRailRight = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/** Nested-parent / profile chevron size (px): comfortable 16, compact 14. */
const CHEVRON_SIZE = { comfortable: 16, compact: 14 } as const;
/** Section-label chevron size (px) — sits next to the 11px uppercase label. */
const SECTION_CHEVRON = 14;

/**
 * Right-pointing chevron. Explicit `width`/`height`: a bare viewBox-only `<svg>` inside the
 * inline-flex chevron span used to collapse to 0×0 (nested parents showed no chevron).
 */
function chevronNested(size: number) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
      focusable="false"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

/** Down chevron for section labels; rotated to point right when the section is folded. */
const chevronSection = (
  <svg
    width={SECTION_CHEVRON}
    height={SECTION_CHEVRON}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden
    focusable="false"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

function isDevEnv(): boolean {
  const env = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process?.env;
  return env?.NODE_ENV !== "production";
}

/** `aria-label` set directly on a logo element (e.g. `<svg role="img" aria-label="Atlas">`). */
function readAriaLabel(node: React.ReactNode): string | undefined {
  if (!React.isValidElement(node)) return undefined;
  const v = (node.props as { "aria-label"?: unknown })["aria-label"];
  return typeof v === "string" && v.trim() ? v : undefined;
}

/**
 * Header brand mark. Naming rules (see `AppSidebarHeader.logoLabel`):
 * - with a `title` → decorative (`aria-hidden`), the title names the header;
 * - else `logoLabel` → wrapper `role="img"` + `aria-label`;
 * - else the logo's own `aria-label` (rendered as is).
 */
function renderHeaderMark(
  header: AppSidebarHeader,
  node: React.ReactNode,
  className: string
): React.ReactNode {
  if (node == null || node === false) return null;
  if (header.title) {
    return (
      <span className={className} aria-hidden>
        {node}
      </span>
    );
  }
  const label = header.logoLabel ?? readAriaLabel(header.logo);
  if (header.logoLabel || (label && node !== header.logo)) {
    return (
      <span className={className} role="img" aria-label={label}>
        {node}
      </span>
    );
  }
  return <span className={className}>{node}</span>;
}

function renderItemIcon(icon: IconSource | React.ReactNode | undefined): React.ReactNode {
  if (icon == null) return null;
  if (React.isValidElement(icon)) {
    return <span className="app-sidebar__item-icon">{icon}</span>;
  }
  return (
    <span className="app-sidebar__item-icon">
      <Icon src={icon as IconSource} decorative width={NAV_ICON} height={NAV_ICON} color="currentColor" />
    </span>
  );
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
export default function AppSidebar({
  sections: sectionsProp,
  items: itemsProp,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  showCollapseToggle = true,
  collapseToggleLabel = "Toggle sidebar",
  collapseTogglePosition = "start",
  widthExpanded,
  chevronPosition = "end",
  density = "comfortable",
  widthCollapsed = 64,
  fixed = false,
  responsive = true,
  collapseBelowWidth = 1024,
  drawerOverlayBelowWidth = 768,
  publishLayoutOffsetVar = true,
  closeOnNavigateWhenNarrow = true,
  backdropCloseLabel = "Close navigation",
  lockBodyScrollWhenDrawer = true,
  header,
  activeItemId: activeItemIdProp,
  defaultActiveItemId = null,
  onItemSelect,
  navLabel = "Main navigation",
  user,
  footerActions,
  maxFooterActions,
  footerLayout = "profileFirst",
  footerSlot,
  tokens,
  classNames,
  persistenceKey,
  expandedIds: expandedIdsProp,
  defaultExpandedIds,
  onExpandedChange,
  collapsedSectionIds: collapsedSectionIdsProp,
  defaultCollapsedSectionIds,
  onCollapsedSectionsChange,
  className,
  style,
  ...rest
}: AppSidebarProps) {
  const baseId = useId().replace(/:/g, "");
  const panelId = `app-sidebar-panel-${baseId}`;
  const navRef = useRef<HTMLElement>(null);
  const drawerFocusSentinel = useRef(false);
  const prevNarrowRef = useRef<boolean | null>(null);
  /** Parent item activated in the collapsed rail; refocused after the rail expands. */
  const railFocusItemIdRef = useRef<string | null>(null);
  /** Skip the drawer's "focus first link" once, when focus is already restored to a rail parent. */
  const skipDrawerAutofocusRef = useRef(false);
  /** Bumped on rail activation so a commit always follows (the focus effect then runs or drops the request). */
  const [, setRailActivation] = useState(0);

  const isNarrow = useBelowWidth(collapseBelowWidth, responsive);
  const isMobileDrawerViewport = useBelowWidth(drawerOverlayBelowWidth, responsive);

  const sections = useMemo(
    () => normalizeSections(sectionsProp, itemsProp),
    [sectionsProp, itemsProp]
  );

  const visibleFooterActions = useMemo(() => {
    if (!footerActions?.length) return [];
    if (maxFooterActions == null) return footerActions;
    return footerActions.slice(0, Math.max(0, maxFooterActions));
  }, [footerActions, maxFooterActions]);

  const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState(() => {
    const pr = readAppSidebarPersist(persistenceKey);
    if (pr?.collapsed !== undefined) return pr.collapsed;
    return defaultCollapsed;
  });

  const collapsed = collapsedProp !== undefined ? collapsedProp : uncontrolledCollapsed;
  /** Mobile: fixed overlay when expanded. */
  const showDrawerOverlay = Boolean(
    fixed && responsive && isNarrow && !collapsed && isMobileDrawerViewport
  );
  /**
   * When `fixed` is true, always use viewport-fixed sidebar (`position: fixed`) for every width.
   * The old “tablet in-flow rail” (768–1023px) used `position: relative` + `--app-sidebar-offset: 0`,
   * which broke `DashboardShell`: the main column (top bar + content) sat under/wrapped oddly vs the rail.
   * Desktop, tablet, and mobile now share the same fixed-rail model; offset + margin handle the main column.
   */
  const useViewportFixedChrome = Boolean(fixed);

  /** CSS length. Without `widthExpanded` the theme may set the rail width (`--app-sidebar-width`). */
  const sidebarWidth = collapsed
    ? `${widthCollapsed}px`
    : widthExpanded !== undefined
      ? `${widthExpanded}px`
      : "var(--app-sidebar-width, 320px)";

  useLayoutEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (!publishLayoutOffsetVar) {
      root.style.removeProperty("--app-sidebar-offset");
      return;
    }
    let offset = "0px";
    if (fixed) {
      if (!isNarrow) {
        offset = sidebarWidth;
      } else if (isMobileDrawerViewport) {
        offset = collapsed ? sidebarWidth : "0px";
      } else {
        /** Tablet (768–1023px): fixed rail — same offset idea as desktop so `DashboardShell` main column clears the rail. */
        offset = sidebarWidth;
      }
    }
    root.style.setProperty("--app-sidebar-offset", offset);
    return () => {
      root.style.removeProperty("--app-sidebar-offset");
    };
  }, [
    publishLayoutOffsetVar,
    fixed,
    isNarrow,
    isMobileDrawerViewport,
    collapsed,
    sidebarWidth,
  ]);

  useLayoutEffect(() => {
    if (!responsive || collapsedProp !== undefined) return;

    if (prevNarrowRef.current === null) {
      prevNarrowRef.current = isNarrow;
      if (isNarrow) {
        const pr = readAppSidebarPersist(persistenceKey);
        if (pr?.collapsed === undefined) setUncontrolledCollapsed(true);
      }
      return;
    }

    if (isNarrow && !prevNarrowRef.current) {
      setUncontrolledCollapsed(true);
    }
    prevNarrowRef.current = isNarrow;
  }, [isNarrow, responsive, collapsedProp, persistenceKey]);

  const [uncontrolledActive, setUncontrolledActive] = useState<string | null>(defaultActiveItemId);
  const activeItemId = activeItemIdProp !== undefined ? activeItemIdProp : uncontrolledActive;

  const [internalExpanded, setInternalExpanded] = useState<Set<string>>(() => {
    const s = new Set(getInitialExpandedSet(sections));
    defaultExpandedIds?.forEach((id) => s.add(id));
    readAppSidebarPersist(persistenceKey)?.expanded?.forEach((id) => s.add(id));
    return s;
  });

  const expandedSet = useMemo(() => {
    if (expandedIdsProp != null) return new Set(expandedIdsProp);
    return internalExpanded;
  }, [expandedIdsProp, internalExpanded]);

  const hasCollapsibleSections = useMemo(() => sections.some(isCollapsibleSection), [sections]);

  /** Folded section ids (uncontrolled). A stored payload replaces the defaults; old payloads lack the field. */
  const [internalCollapsedSections, setInternalCollapsedSections] = useState<Set<string>>(() => {
    const stored = readAppSidebarPersist(persistenceKey)?.collapsedSections;
    if (Array.isArray(stored)) return new Set(stored);
    const s = getInitialCollapsedSectionSet(sections);
    defaultCollapsedSectionIds?.forEach((id) => s.add(id));
    return s;
  });

  const collapsedSectionSet = useMemo(() => {
    if (collapsedSectionIdsProp != null) return new Set(collapsedSectionIdsProp);
    return internalCollapsedSections;
  }, [collapsedSectionIdsProp, internalCollapsedSections]);

  const toggleSection = useCallback(
    (id: string) => {
      const n = new Set(collapsedSectionSet);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      if (collapsedSectionIdsProp == null) setInternalCollapsedSections(n);
      onCollapsedSectionsChange?.([...n]);
    },
    [collapsedSectionSet, collapsedSectionIdsProp, onCollapsedSectionsChange]
  );

  const logoNeedsName = Boolean(
    header && !header.title && header.logo != null && !header.logoLabel && !readAriaLabel(header.logo)
  );
  useEffect(() => {
    if (!logoNeedsName || !isDevEnv()) return;
    // eslint-disable-next-line no-console
    console.warn(
      "AppSidebar: header.logo without header.title needs an accessible name — pass header.logoLabel or an aria-label on the logo element."
    );
  }, [logoNeedsName]);

  useEffect(() => {
    if (!activeItemId) return;
    const parents = findParentIdsForActiveItem(sections, activeItemId);
    if (parents.length === 0) return;

    if (expandedIdsProp != null) {
      const next = new Set(expandedIdsProp);
      let changed = false;
      parents.forEach((id) => {
        if (!next.has(id)) {
          next.add(id);
          changed = true;
        }
      });
      if (changed) onExpandedChange?.([...next]);
      return;
    }

    setInternalExpanded((prev) => {
      const n = new Set(prev);
      let changed = false;
      parents.forEach((id) => {
        if (!n.has(id)) {
          n.add(id);
          changed = true;
        }
      });
      return changed ? n : prev;
    });
  }, [activeItemId, sections, expandedIdsProp, onExpandedChange]);

  useEffect(() => {
    if (!persistenceKey) return;
    if (typeof window === "undefined") return;
    const coll = collapsedProp !== undefined ? collapsedProp : uncontrolledCollapsed;
    const ex = expandedIdsProp ?? [...internalExpanded];
    // Folded sections are stored only when the sidebar has collapsible sections (old payload shape otherwise).
    const folded = hasCollapsibleSections
      ? collapsedSectionIdsProp ?? [...internalCollapsedSections]
      : undefined;
    writeAppSidebarPersist(persistenceKey, coll, ex, folded);
  }, [
    persistenceKey,
    collapsedProp,
    uncontrolledCollapsed,
    expandedIdsProp,
    internalExpanded,
    hasCollapsibleSections,
    collapsedSectionIdsProp,
    internalCollapsedSections,
  ]);

  const setCollapsed = useCallback(
    (next: boolean) => {
      if (collapsedProp === undefined) setUncontrolledCollapsed(next);
      onCollapsedChange?.(next);
    },
    [collapsedProp, onCollapsedChange]
  );

  useEffect(() => {
    if (!showDrawerOverlay || !lockBodyScrollWhenDrawer || typeof document === "undefined") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showDrawerOverlay, lockBodyScrollWhenDrawer]);

  useEffect(() => {
    if (!showDrawerOverlay || typeof document === "undefined") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setCollapsed(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showDrawerOverlay, setCollapsed]);

  useLayoutEffect(() => {
    if (!showDrawerOverlay) {
      drawerFocusSentinel.current = false;
      return;
    }
    if (drawerFocusSentinel.current) return;
    drawerFocusSentinel.current = true;
    const id = window.requestAnimationFrame(() => {
      if (skipDrawerAutofocusRef.current) {
        skipDrawerAutofocusRef.current = false;
        return;
      }
      const panel = navRef.current?.closest(".app-sidebar");
      if (!panel) return;
      const first = panel.querySelector<HTMLElement>(
        "a.app-sidebar__link, button.app-sidebar__link, button.app-sidebar__parent, button.app-sidebar__create"
      );
      first?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(id);
  }, [showDrawerOverlay]);

  const toggleExpand = useCallback(
    (id: string) => {
      if (expandedIdsProp != null) {
        const n = new Set(expandedIdsProp);
        if (n.has(id)) n.delete(id);
        else n.add(id);
        onExpandedChange?.([...n]);
        return;
      }
      // Uncontrolled: still report the new set (previously only fired when controlled).
      const n = new Set(internalExpanded);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      setInternalExpanded(n);
      onExpandedChange?.([...n]);
    },
    [expandedIdsProp, onExpandedChange, internalExpanded]
  );

  /** Open (never close) a group — used when a collapsed-rail parent expands the rail. */
  const ensureExpanded = useCallback(
    (id: string) => {
      if (expandedIdsProp != null) {
        if (expandedIdsProp.includes(id)) return;
        onExpandedChange?.([...expandedIdsProp, id]);
        return;
      }
      if (internalExpanded.has(id)) return;
      const n = new Set(internalExpanded);
      n.add(id);
      setInternalExpanded(n);
      onExpandedChange?.([...n]);
    },
    [expandedIdsProp, onExpandedChange, internalExpanded]
  );

  const activateParent = useCallback(
    (item: AppSidebarNavItem) => {
      if (item.disabled) return;
      if (!collapsed) {
        toggleExpand(item.id);
        return;
      }
      // Collapsed rail: expand the rail and open this submenu; focus is restored below.
      railFocusItemIdRef.current = item.id;
      ensureExpanded(item.id);
      setCollapsed(false);
      setRailActivation((n) => n + 1);
    },
    [collapsed, toggleExpand, ensureExpanded, setCollapsed]
  );

  // Runs after every commit. Expanding the rail re-mounts the parent button (the tooltip
  // host wrapper goes away), so move focus back to it. `setRailActivation` guarantees a
  // commit right after the click; if that commit left the rail collapsed (controlled
  // parent declined), drop the request.
  useLayoutEffect(() => {
    const id = railFocusItemIdRef.current;
    if (id == null) return;
    railFocusItemIdRef.current = null;
    if (collapsed) return;
    const btn = Array.from(
      navRef.current?.querySelectorAll<HTMLButtonElement>("button.app-sidebar__parent") ?? []
    ).find((b) => b.dataset.itemId === id);
    if (!btn) return;
    if (document.activeElement !== btn) btn.focus({ preventScroll: true });
    if (showDrawerOverlay) skipDrawerAutofocusRef.current = true;
  });

  const handleSelect = useCallback(
    (item: AppSidebarNavItem) => {
      if (item.disabled) return;
      if (activeItemIdProp === undefined) setUncontrolledActive(item.id);
      onItemSelect?.(item.id, item);
      item.onClick?.(item.id, item);
      if (closeOnNavigateWhenNarrow && showDrawerOverlay) {
        setCollapsed(true);
      }
    },
    [activeItemIdProp, onItemSelect, closeOnNavigateWhenNarrow, showDrawerOverlay, setCollapsed]
  );

  const width = sidebarWidth;
  const chevronSize = density === "compact" ? CHEVRON_SIZE.compact : CHEVRON_SIZE.comfortable;

  /** Row actions sit next to the link / button (no nested interactive content). */
  const withActions = (item: AppSidebarNavItem, control: React.ReactNode): React.ReactNode =>
    item.actions != null && item.actions !== false && !collapsed ? (
      <div className="app-sidebar__row">
        {control}
        <span className="app-sidebar__row-actions">{item.actions}</span>
      </div>
    ) : (
      control
    );

  const renderLeaf = (
    item: AppSidebarNavItem,
    level: number,
    opts: { nested?: boolean }
  ): React.ReactNode => {
    const isActive = activeItemId === item.id;
    const trailing = renderTrailingIcon(item.trailing, TRAIL_ICON);
    const inactiveCls = cls(
      "app-sidebar__link",
      opts.nested && "app-sidebar__link--nested",
      isActive && "app-sidebar__link--active"
    );
    const inner = (
      <>
        {renderItemIcon(item.icon)}
        <span className="app-sidebar__item-label">{item.label}</span>
        {trailing ? (
          <span
            className="app-sidebar__trailing-wrap"
            {...(item.trailingLabel
              ? { role: "img" as const, "aria-label": item.trailingLabel }
              : { "aria-hidden": true as const })}
          >
            {trailing}
          </span>
        ) : null}
      </>
    );

    const control =
      // Unsafe schemes (javascript:, data: …) fall back to a <button> (B1).
      item.href && isSafeHref(item.href) && !item.disabled ? (
        <a
          href={item.href}
          className={inactiveCls}
          aria-current={isActive ? "page" : undefined}
          onClick={(e) => {
            if (item.disabled) {
              e.preventDefault();
              return;
            }
            handleSelect(item);
          }}
        >
          {inner}
        </a>
      ) : (
        <button
          type="button"
          className={inactiveCls}
          disabled={item.disabled}
          aria-current={isActive ? "page" : undefined}
          onClick={() => handleSelect(item)}
        >
          {inner}
        </button>
      );

    return withActions(
      item,
      <AppSidebarTooltipHost collapsed={collapsed} label={item.label}>
        {control as React.ReactElement}
      </AppSidebarTooltipHost>
    );
  };

  const renderBranch = (item: AppSidebarNavItem, level: number): React.ReactNode => {
    const hasChildren = isGroupItem(item);
    const submenuId = `sb-${baseId}-sub-${item.id}`;
    const isOpen = expandedSet.has(item.id);
    const submenuShown = isOpen && !collapsed;
    const isActive = activeItemId === item.id;

    if (!hasChildren) {
      return renderLeaf(item, level, { nested: level > 0 });
    }

    const trailing = renderTrailingIcon(item.trailing, TRAIL_ICON);
    const chevron = (
      <span className={cls("app-sidebar__chevron", isOpen && "app-sidebar__chevron--open")} aria-hidden>
        {chevronNested(chevronSize)}
      </span>
    );
    const parentInner = (
      <>
        {chevronPosition === "start" ? chevron : null}
        {renderItemIcon(item.icon)}
        <span className="app-sidebar__item-label">{item.label}</span>
        {chevronPosition === "start" ? null : chevron}
        {trailing ? (
          <span
            className="app-sidebar__trailing-wrap"
            {...(item.trailingLabel
              ? { role: "img" as const, "aria-label": item.trailingLabel }
              : { "aria-hidden": true as const })}
          >
            {trailing}
          </span>
        ) : null}
      </>
    );

    const parentBtn = (
      <button
        type="button"
        className={cls(
          "app-sidebar__parent",
          level > 0 && "app-sidebar__link--nested",
          isActive && "app-sidebar__parent--active"
        )}
        // The submenu is only rendered when open and not in the collapsed rail; never
        // reference an absent element or announce "expanded" for a hidden submenu (WCAG 4.1.2).
        aria-expanded={submenuShown}
        aria-controls={submenuShown ? submenuId : undefined}
        data-item-id={item.id}
        disabled={item.disabled}
        // Collapsed rail: expands the rail and opens this submenu (see component JSDoc).
        onClick={() => activateParent(item)}
      >
        {parentInner}
      </button>
    );

    return (
      <>
        {withActions(
          item,
          <AppSidebarTooltipHost collapsed={collapsed} label={item.label}>
            {parentBtn as React.ReactElement}
          </AppSidebarTooltipHost>
        )}
        {submenuShown ? (
          <ul id={submenuId} className="app-sidebar__list app-sidebar__list--nested" role="list">
            {item.children!.map((child) => (
              <li key={child.id} className="app-sidebar__item">
                {!isGroupItem(child)
                  ? renderLeaf(child, level + 1, { nested: true })
                  : renderBranch(child, level + 1)}
              </li>
            ))}
            {item.children!.length === 0 && item.emptyLabel ? (
              <li className="app-sidebar__empty">{item.emptyLabel}</li>
            ) : null}
            {item.createAction ? (
              <li className="app-sidebar__item">
                <button
                  type="button"
                  className="app-sidebar__create"
                  onClick={item.createAction.onClick}
                >
                  {item.createAction.icon ? (
                    <span className="app-sidebar__item-icon">
                      {React.isValidElement(item.createAction.icon) ? (
                        item.createAction.icon
                      ) : (
                        <Icon
                          src={item.createAction.icon as IconSource}
                          decorative
                          width={20}
                          height={20}
                          color="currentColor"
                        />
                      )}
                    </span>
                  ) : (
                    <span aria-hidden className="app-sidebar__item-label" style={{ flex: "none", width: 24 }}>
                      +
                    </span>
                  )}
                  <span>{item.createAction.label}</span>
                </button>
              </li>
            ) : null}
          </ul>
        ) : null}
      </>
    );
  };

  const renderSection = (section: AppSidebarSection, idx: number) => {
    const collapsible = isCollapsibleSection(section);
    const listId = `sb-${baseId}-section-${section.id}`;
    const isFolded = collapsible && collapsedSectionSet.has(section.id);
    // Collapsed rail: labels are hidden, so never let a folded section hide rail icons.
    const itemsHidden = isFolded && !collapsed;
    const holdsCurrent = isFolded && sectionContainsItem(section, activeItemId);

    let label: React.ReactNode = null;
    if (section.grouping === "label" && section.label) {
      label = collapsible ? (
        <button
          type="button"
          className={cls(
            "app-sidebar__section-label",
            "app-sidebar__section-toggle",
            isFolded && "app-sidebar__section-toggle--folded"
          )}
          aria-expanded={!isFolded}
          aria-controls={listId}
          // Folded section holding the active item: the name starts with the visible label
          // (WCAG 2.5.3) and adds the hint; `aria-current` is not allowed on this button.
          aria-label={holdsCurrent ? `${section.label} (contains current page)` : undefined}
          data-section-id={section.id}
          onClick={() => toggleSection(section.id)}
        >
          <span className="app-sidebar__section-label-text">{section.label}</span>
          <span className="app-sidebar__section-chevron" aria-hidden>
            {chevronSection}
          </span>
          {holdsCurrent ? <span className="app-sidebar__section-current-dot" aria-hidden /> : null}
        </button>
      ) : (
        <div className="app-sidebar__section-label">{section.label}</div>
      );
    }

    return (
      <div
        key={section.id}
        className="app-sidebar__section"
        data-tier={section.tier}
        data-grouping={section.grouping}
        data-collapsed={collapsible ? String(isFolded) : undefined}
      >
        {idx > 0 && section.grouping === "divider" ? (
          <div role="separator" className="app-sidebar__section-divider" />
        ) : null}
        {label}
        <ul
          className="app-sidebar__list"
          role="list"
          id={collapsible ? listId : undefined}
          hidden={itemsHidden || undefined}
        >
          {section.items.map((item) => (
            <li key={item.id} className="app-sidebar__item">
              {!isGroupItem(item) ? renderLeaf(item, 0, {}) : renderBranch(item, 0)}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const roleLine = user?.role ?? user?.description;
  const profileTip =
    user && collapsed ? [user.name, roleLine].filter(Boolean).join(" · ") : "";

  let profileWrapped: React.ReactNode = null;
  if (user) {
    const body = (
      <>
        <div className="app-sidebar__profile-avatar">
          {user.avatar ? (
            user.avatar
          ) : (
            <Avtar size={34} shape="circle" name={user.name} {...user.avatarProps} />
          )}
        </div>
        <div className="app-sidebar__profile-text">
          <p className="app-sidebar__profile-name">{user.name}</p>
          {roleLine ? <p className="app-sidebar__profile-role">{roleLine}</p> : null}
        </div>
        <span className="app-sidebar__profile-arrow" aria-hidden>
          {chevronNested(chevronSize)}
        </span>
      </>
    );

    const control = user.onClick ? (
      <button
        type="button"
        className="app-sidebar__profile"
        onClick={user.onClick}
        aria-label={user.profileRowLabel ?? `${user.name}, open account menu`}
      >
        {body}
      </button>
    ) : (
      <div
        className="app-sidebar__profile app-sidebar__profile--static"
        role="group"
        aria-label={user.profileRowLabel ?? user.name}
      >
        {body}
      </div>
    );

    profileWrapped =
      collapsed && profileTip ? (
        <AppSidebarTooltipHost collapsed label={profileTip}>
          {control as React.ReactElement}
        </AppSidebarTooltipHost>
      ) : (
        control
      );
  }

  const rootStyle = mergeSidebarTokensStyle(tokens, {
    width,
    minWidth: width,
    maxWidth: width,
    ...style,
  });

  const collapseToggle = (
    <button
      type="button"
      className="app-sidebar__collapse"
      aria-label={collapseToggleLabel}
      aria-expanded={!collapsed}
      aria-controls={isNarrow ? panelId : undefined}
      onClick={() => setCollapsed(!collapsed)}
    >
      <Icon src={collapsed ? chevronRailRight : chevronRailLeft} decorative width={22} height={22} />
    </button>
  );

  /**
   * Header mark. No `logo`: the `icon` tile, exactly as before. With `logo`: the unboxed logo when
   * expanded; in the rail `logoCollapsed`, else the `icon` tile, else nothing.
   */
  let headerMark: React.ReactNode = null;
  if (header) {
    if (header.logo == null) {
      headerMark = header.icon ? <div className="app-sidebar__header-icon">{header.icon}</div> : null;
    } else if (!collapsed) {
      headerMark = renderHeaderMark(header, header.logo, "app-sidebar__logo");
    } else if (header.logoCollapsed != null) {
      headerMark = renderHeaderMark(header, header.logoCollapsed, "app-sidebar__logo app-sidebar__logo--collapsed");
    } else if (header.icon) {
      const tile = renderHeaderMark(header, header.icon, "app-sidebar__header-icon-mark");
      headerMark = <div className="app-sidebar__header-icon">{tile}</div>;
    }
  }

  const backdrop =
    showDrawerOverlay && typeof document !== "undefined"
      ? createPortal(
          <button
            type="button"
            className="app-sidebar__backdrop"
            aria-label={backdropCloseLabel}
            onClick={() => setCollapsed(true)}
          />,
          document.body
        )
      : null;

  return (
    <>
      {backdrop}
      <aside
        {...rest}
        id={panelId}
        className={cls(
          "app-sidebar",
          useViewportFixedChrome && "app-sidebar--fixed",
          collapsed && "app-sidebar--collapsed",
          density === "compact" && "app-sidebar--compact",
          responsive && isNarrow && "app-sidebar--narrow",
          showDrawerOverlay && "app-sidebar--drawer-open",
          classNames?.root,
          className
        )}
        style={rootStyle}
      >
      {header ? (
        <div
          className={cls(
            "app-sidebar__header",
            header.logo != null && "app-sidebar__header--logo",
            collapseTogglePosition === "end" && "app-sidebar__header--toggle-end",
            classNames?.header
          )}
        >
          {showCollapseToggle && collapseTogglePosition !== "end" ? collapseToggle : null}
          <div className="app-sidebar__header-body">
            <div className="app-sidebar__header-main">
              {headerMark}
              {/* No logo: always render the title block, exactly as before the logo slot existed. */}
              {header.logo == null || header.title || header.subtitle ? (
                <div className="app-sidebar__header-text">
                  {header.logo == null || header.title ? <p className="app-sidebar__title">{header.title}</p> : null}
                  {header.subtitle ? <p className="app-sidebar__subtitle">{header.subtitle}</p> : null}
                </div>
              ) : null}
            </div>
            {header.trailing ? (
              <div className={cls("app-sidebar__header-trailing", classNames?.headerTrailing)}>
                {header.trailing}
              </div>
            ) : null}
          </div>
          {showCollapseToggle && collapseTogglePosition === "end" ? collapseToggle : null}
        </div>
      ) : showCollapseToggle ? (
        <div
          className={cls(
            "app-sidebar__header",
            collapseTogglePosition === "end" && "app-sidebar__header--toggle-end",
            classNames?.header
          )}
        >
          {collapseToggle}
        </div>
      ) : null}

      <nav
        ref={navRef}
        className={cls("app-sidebar__nav", classNames?.nav)}
        aria-label={navLabel}
      >
        {sections.map((s, i) => renderSection(s, i))}
      </nav>

      {footerSlot ? (
        <div className={cls("app-sidebar__footer", classNames?.footer)}>{footerSlot}</div>
      ) : (user || visibleFooterActions.length > 0) ? (
        <div className={cls("app-sidebar__footer", classNames?.footer)}>
          <div
            className={cls(
              "app-sidebar__footer-row",
              footerLayout === "utilitiesFirst" && "app-sidebar__footer-row--utilities-first",
              classNames?.footerRow
            )}
          >
            {profileWrapped ? (
              <div className={cls("app-sidebar__footer-profile", classNames?.footerProfile)}>
                {profileWrapped}
              </div>
            ) : null}
            {visibleFooterActions.length > 0 ? (
              <div
                className={cls("app-sidebar__footer-utilities", classNames?.footerUtilities)}
                role="group"
                aria-label="Utility actions"
              >
                {visibleFooterActions.map((action) => {
                  const iconNode = React.isValidElement(action.icon) ? (
                    action.icon
                  ) : (
                    <Icon
                      src={action.icon as IconSource}
                      decorative
                      width={FOOTER_ACTION_ICON}
                      height={FOOTER_ACTION_ICON}
                      color="currentColor"
                    />
                  );
                  const node = action.href && isSafeHref(action.href) ? (
                    <a
                      href={action.href}
                      className="app-sidebar__action"
                      aria-label={action.label}
                      onClick={action.onClick}
                    >
                      {iconNode}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="app-sidebar__action"
                      aria-label={action.label}
                      onClick={action.onClick}
                    >
                      {iconNode}
                    </button>
                  );
                  return (
                    <AppSidebarTooltipHost key={action.id} collapsed={collapsed} label={action.label}>
                      {node as React.ReactElement}
                    </AppSidebarTooltipHost>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </aside>
    </>
  );
}
