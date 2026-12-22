/* ucs:component-css */
import "./styles/components/molecules/AppSidebar/AppSidebar.css";
import {
  useBelowWidth
} from "./chunk-ML7OBPNX.mjs";
import {
  Avatar_default
} from "./chunk-JKDK3NKC.mjs";
import {
  Icon_default
} from "./chunk-6JJMOGWW.mjs";
import {
  isSafeHref
} from "./chunk-2SUDH5VN.mjs";

// src/components/molecules/AppSidebar/index.tsx
import React3, { useCallback as useCallback2, useEffect, useId as useId2, useLayoutEffect as useLayoutEffect2, useMemo, useRef as useRef2, useState as useState2 } from "react";
import { createPortal as createPortal2 } from "react-dom";

// src/components/molecules/AppSidebar/AppSidebar.chrome.ts
var TOKENS_CSS_VARS = {
  noir0: "--noir-0",
  noir1: "--noir-1",
  noir2: "--noir-2",
  noir3: "--noir-3",
  sidebarText: "--sidebar-text",
  sidebarTextMuted: "--sidebar-text-muted",
  sidebarHover: "--sidebar-hover",
  sidebarActiveBg: "--sidebar-active-bg",
  sidebarActiveTint: "--sidebar-active-tint",
  sidebarFocus: "--sidebar-focus",
  sidebarBorder: "--sidebar-border",
  sidebarBorderStrong: "--sidebar-border-strong",
  sidebarNavIcon: "--sidebar-nav-icon",
  sidebarNavIconActive: "--sidebar-nav-icon-active",
  sidebarUtilityIcon: "--sidebar-utility-icon",
  sidebarCreateDash: "--sidebar-create-dash"
};
function mergeSidebarTokensStyle(tokens, base) {
  if (!tokens || Object.keys(tokens).length === 0) {
    return base != null ? base : {};
  }
  const vars = {};
  Object.entries(tokens).forEach(([key, val]) => {
    if (val === void 0 || val === "")
      return;
    const cssVar = TOKENS_CSS_VARS[key];
    if (cssVar)
      vars[cssVar] = val;
  });
  return { ...vars, ...base };
}

// src/components/molecules/AppSidebar/AppSidebar.utils.tsx
import React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function cls(...parts) {
  return parts.filter(Boolean).join(" ");
}
var lockSvg = /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": true, children: [
  /* @__PURE__ */ jsx("rect", { x: "5", y: "11", width: "14", height: "10", rx: "2", ry: "2" }),
  /* @__PURE__ */ jsx("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
] });
var checkSvg = /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M20 6L9 17l-5-5" }) });
function renderTrailingIcon(trailing, size) {
  if (trailing == null || trailing === "none")
    return null;
  if (trailing === "lock") {
    return /* @__PURE__ */ jsx(Icon_default, { src: lockSvg, decorative: true, width: size, height: size, color: "currentColor", className: "app-sidebar__trailing-icon" });
  }
  if (trailing === "check") {
    return /* @__PURE__ */ jsx(Icon_default, { src: checkSvg, decorative: true, width: size, height: size, color: "currentColor", className: "app-sidebar__trailing-icon" });
  }
  if (React.isValidElement(trailing)) {
    return /* @__PURE__ */ jsx("span", { className: "app-sidebar__trailing-custom", children: trailing });
  }
  return /* @__PURE__ */ jsx(Icon_default, { src: trailing, decorative: true, width: size, height: size, className: "app-sidebar__trailing-icon" });
}

// src/components/molecules/AppSidebar/AppSidebar.tree.ts
function normalizeSections(sections, items) {
  if (sections && sections.length > 0)
    return sections;
  if (items && items.length > 0) {
    return [
      {
        id: "_flat-primary",
        tier: "primary",
        grouping: "spacing",
        items
      }
    ];
  }
  return [];
}
function findParentsInItems(items, targetId, chain) {
  var _a;
  for (const it of items) {
    if (it.id === targetId)
      return chain;
    if ((_a = it.children) == null ? void 0 : _a.length) {
      const hit = findParentsInItems(it.children, targetId, [...chain, it.id]);
      if (hit)
        return hit;
    }
  }
  return null;
}
function findParentIdsForActiveItem(sections, targetId) {
  for (const s of sections) {
    const p = findParentsInItems(s.items, targetId, []);
    if (p)
      return p;
  }
  return [];
}
function collectDefaultExpandedIds(items, out) {
  var _a, _b;
  for (const it of items) {
    if (((_a = it.children) == null ? void 0 : _a.length) && it.defaultExpanded)
      out.add(it.id);
    if ((_b = it.children) == null ? void 0 : _b.length)
      collectDefaultExpandedIds(it.children, out);
  }
}
function getInitialExpandedSet(sections) {
  const s = /* @__PURE__ */ new Set();
  for (const sec of sections)
    collectDefaultExpandedIds(sec.items, s);
  return s;
}
function isCollapsibleSection(section) {
  return Boolean(section.collapsible && section.grouping === "label" && section.label);
}
function getInitialCollapsedSectionSet(sections) {
  const s = /* @__PURE__ */ new Set();
  for (const sec of sections)
    if (isCollapsibleSection(sec) && sec.defaultCollapsed)
      s.add(sec.id);
  return s;
}
function sectionContainsItem(section, itemId) {
  if (!itemId)
    return false;
  return findParentsInItems(section.items, itemId, []) !== null;
}

// src/components/molecules/AppSidebar/AppSidebarTooltipHost.tsx
import React2, { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function AppSidebarTooltipHost({ collapsed, label, children }) {
  const tipId = useId();
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const hostRef = useRef(null);
  const position = useCallback(() => {
    const el = hostRef.current;
    if (!el)
      return;
    const r = el.getBoundingClientRect();
    const top = r.top + r.height / 2;
    const left = r.right + 8;
    setCoords((prev) => {
      if (Math.abs(prev.top - top) < 0.5 && Math.abs(prev.left - left) < 0.5)
        return prev;
      return { top, left };
    });
  }, []);
  useLayoutEffect(() => {
    if (!visible || !collapsed)
      return;
    position();
    const onScroll = () => position();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", position);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", position);
    };
  }, [visible, collapsed, position]);
  if (!collapsed) {
    return children;
  }
  const child = React2.cloneElement(children, {
    "aria-describedby": visible ? tipId : void 0
  });
  const tooltip = visible && typeof document !== "undefined" ? createPortal(
    /* @__PURE__ */ jsx2(
      "span",
      {
        id: tipId,
        role: "tooltip",
        className: "app-sidebar__floating-tip",
        style: {
          position: "fixed",
          top: coords.top,
          left: coords.left,
          transform: "translateY(-50%)",
          zIndex: 99999
        },
        children: label
      }
    ),
    document.body
  ) : null;
  return /* @__PURE__ */ jsxs2(
    "span",
    {
      ref: hostRef,
      className: "app-sidebar__tip-host",
      onMouseEnter: () => setVisible(true),
      onMouseLeave: () => setVisible(false),
      onFocusCapture: () => setVisible(true),
      onBlurCapture: () => setVisible(false),
      onKeyDown: (e) => {
        if (e.key === "Escape" && visible)
          setVisible(false);
      },
      children: [
        child,
        tooltip
      ]
    }
  );
}

// src/components/molecules/AppSidebar/AppSidebar.persist.ts
function readAppSidebarPersist(key) {
  if (!key || typeof window === "undefined")
    return null;
  try {
    return JSON.parse(window.localStorage.getItem(key) || "null");
  } catch (e) {
    return null;
  }
}
function writeAppSidebarPersist(key, collapsed, expanded, collapsedSections) {
  try {
    const payload = { collapsed, expanded };
    if (collapsedSections)
      payload.collapsedSections = collapsedSections;
    window.localStorage.setItem(key, JSON.stringify(payload));
  } catch (e) {
  }
}

// src/components/molecules/AppSidebar/index.tsx
import { Fragment, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var NAV_ICON = 24;
var TRAIL_ICON = 24;
var FOOTER_ACTION_ICON = 18;
var chevronRailLeft = /* @__PURE__ */ jsx3("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": true, children: /* @__PURE__ */ jsx3("path", { d: "M15 6l-6 6 6 6" }) });
var chevronRailRight = /* @__PURE__ */ jsx3("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": true, children: /* @__PURE__ */ jsx3("path", { d: "M9 6l6 6-6 6" }) });
var CHEVRON_SIZE = { comfortable: 16, compact: 14 };
var SECTION_CHEVRON = 14;
function chevronNested(size) {
  return /* @__PURE__ */ jsx3(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      "aria-hidden": true,
      focusable: "false",
      children: /* @__PURE__ */ jsx3("path", { d: "M9 6l6 6-6 6" })
    }
  );
}
var chevronSection = /* @__PURE__ */ jsx3(
  "svg",
  {
    width: SECTION_CHEVRON,
    height: SECTION_CHEVRON,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    "aria-hidden": true,
    focusable: "false",
    children: /* @__PURE__ */ jsx3("path", { d: "M6 9l6 6 6-6" })
  }
);
function isDevEnv() {
  var _a;
  const env = (_a = globalThis.process) == null ? void 0 : _a.env;
  return (env == null ? void 0 : env.NODE_ENV) !== "production";
}
function readAriaLabel(node) {
  if (!React3.isValidElement(node))
    return void 0;
  const v = node.props["aria-label"];
  return typeof v === "string" && v.trim() ? v : void 0;
}
function renderHeaderMark(header, node, className) {
  var _a;
  if (node == null || node === false)
    return null;
  if (header.title) {
    return /* @__PURE__ */ jsx3("span", { className, "aria-hidden": true, children: node });
  }
  const label = (_a = header.logoLabel) != null ? _a : readAriaLabel(header.logo);
  if (header.logoLabel || label && node !== header.logo) {
    return /* @__PURE__ */ jsx3("span", { className, role: "img", "aria-label": label, children: node });
  }
  return /* @__PURE__ */ jsx3("span", { className, children: node });
}
function renderItemIcon(icon) {
  if (icon == null)
    return null;
  if (React3.isValidElement(icon)) {
    return /* @__PURE__ */ jsx3("span", { className: "app-sidebar__item-icon", children: icon });
  }
  return /* @__PURE__ */ jsx3("span", { className: "app-sidebar__item-icon", children: /* @__PURE__ */ jsx3(Icon_default, { src: icon, decorative: true, width: NAV_ICON, height: NAV_ICON, color: "currentColor" }) });
}
function AppSidebar({
  sections: sectionsProp,
  items: itemsProp,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  showCollapseToggle = true,
  collapseToggleLabel = "Toggle sidebar",
  collapseTogglePosition = "start",
  widthExpanded = 320,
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
}) {
  var _a, _b, _c;
  const baseId = useId2().replace(/:/g, "");
  const panelId = `app-sidebar-panel-${baseId}`;
  const navRef = useRef2(null);
  const drawerFocusSentinel = useRef2(false);
  const prevNarrowRef = useRef2(null);
  const railFocusItemIdRef = useRef2(null);
  const skipDrawerAutofocusRef = useRef2(false);
  const [, setRailActivation] = useState2(0);
  const isNarrow = useBelowWidth(collapseBelowWidth, responsive);
  const isMobileDrawerViewport = useBelowWidth(drawerOverlayBelowWidth, responsive);
  const sections = useMemo(
    () => normalizeSections(sectionsProp, itemsProp),
    [sectionsProp, itemsProp]
  );
  const visibleFooterActions = useMemo(() => {
    if (!(footerActions == null ? void 0 : footerActions.length))
      return [];
    if (maxFooterActions == null)
      return footerActions;
    return footerActions.slice(0, Math.max(0, maxFooterActions));
  }, [footerActions, maxFooterActions]);
  const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState2(() => {
    const pr = readAppSidebarPersist(persistenceKey);
    if ((pr == null ? void 0 : pr.collapsed) !== void 0)
      return pr.collapsed;
    return defaultCollapsed;
  });
  const collapsed = collapsedProp !== void 0 ? collapsedProp : uncontrolledCollapsed;
  const showDrawerOverlay = Boolean(
    fixed && responsive && isNarrow && !collapsed && isMobileDrawerViewport
  );
  const useViewportFixedChrome = Boolean(fixed);
  const sidebarWidthPx = collapsed ? widthCollapsed : widthExpanded;
  useLayoutEffect2(() => {
    if (typeof document === "undefined")
      return;
    const root = document.documentElement;
    if (!publishLayoutOffsetVar) {
      root.style.removeProperty("--app-sidebar-offset");
      return;
    }
    let offsetPx = 0;
    if (fixed) {
      if (!isNarrow) {
        offsetPx = sidebarWidthPx;
      } else if (isMobileDrawerViewport) {
        offsetPx = collapsed ? widthCollapsed : 0;
      } else {
        offsetPx = sidebarWidthPx;
      }
    }
    root.style.setProperty("--app-sidebar-offset", `${offsetPx}px`);
    return () => {
      root.style.removeProperty("--app-sidebar-offset");
    };
  }, [
    publishLayoutOffsetVar,
    fixed,
    isNarrow,
    isMobileDrawerViewport,
    collapsed,
    sidebarWidthPx,
    widthCollapsed
  ]);
  useLayoutEffect2(() => {
    if (!responsive || collapsedProp !== void 0)
      return;
    if (prevNarrowRef.current === null) {
      prevNarrowRef.current = isNarrow;
      if (isNarrow) {
        const pr = readAppSidebarPersist(persistenceKey);
        if ((pr == null ? void 0 : pr.collapsed) === void 0)
          setUncontrolledCollapsed(true);
      }
      return;
    }
    if (isNarrow && !prevNarrowRef.current) {
      setUncontrolledCollapsed(true);
    }
    prevNarrowRef.current = isNarrow;
  }, [isNarrow, responsive, collapsedProp, persistenceKey]);
  const [uncontrolledActive, setUncontrolledActive] = useState2(defaultActiveItemId);
  const activeItemId = activeItemIdProp !== void 0 ? activeItemIdProp : uncontrolledActive;
  const [internalExpanded, setInternalExpanded] = useState2(() => {
    var _a2, _b2;
    const s = new Set(getInitialExpandedSet(sections));
    defaultExpandedIds == null ? void 0 : defaultExpandedIds.forEach((id) => s.add(id));
    (_b2 = (_a2 = readAppSidebarPersist(persistenceKey)) == null ? void 0 : _a2.expanded) == null ? void 0 : _b2.forEach((id) => s.add(id));
    return s;
  });
  const expandedSet = useMemo(() => {
    if (expandedIdsProp != null)
      return new Set(expandedIdsProp);
    return internalExpanded;
  }, [expandedIdsProp, internalExpanded]);
  const hasCollapsibleSections = useMemo(() => sections.some(isCollapsibleSection), [sections]);
  const [internalCollapsedSections, setInternalCollapsedSections] = useState2(() => {
    var _a2;
    const stored = (_a2 = readAppSidebarPersist(persistenceKey)) == null ? void 0 : _a2.collapsedSections;
    if (Array.isArray(stored))
      return new Set(stored);
    const s = getInitialCollapsedSectionSet(sections);
    defaultCollapsedSectionIds == null ? void 0 : defaultCollapsedSectionIds.forEach((id) => s.add(id));
    return s;
  });
  const collapsedSectionSet = useMemo(() => {
    if (collapsedSectionIdsProp != null)
      return new Set(collapsedSectionIdsProp);
    return internalCollapsedSections;
  }, [collapsedSectionIdsProp, internalCollapsedSections]);
  const toggleSection = useCallback2(
    (id) => {
      const n = new Set(collapsedSectionSet);
      if (n.has(id))
        n.delete(id);
      else
        n.add(id);
      if (collapsedSectionIdsProp == null)
        setInternalCollapsedSections(n);
      onCollapsedSectionsChange == null ? void 0 : onCollapsedSectionsChange([...n]);
    },
    [collapsedSectionSet, collapsedSectionIdsProp, onCollapsedSectionsChange]
  );
  const logoNeedsName = Boolean(
    header && !header.title && header.logo != null && !header.logoLabel && !readAriaLabel(header.logo)
  );
  useEffect(() => {
    if (!logoNeedsName || !isDevEnv())
      return;
    console.warn(
      "AppSidebar: header.logo without header.title needs an accessible name \u2014 pass header.logoLabel or an aria-label on the logo element."
    );
  }, [logoNeedsName]);
  useEffect(() => {
    if (!activeItemId)
      return;
    const parents = findParentIdsForActiveItem(sections, activeItemId);
    if (parents.length === 0)
      return;
    if (expandedIdsProp != null) {
      const next = new Set(expandedIdsProp);
      let changed = false;
      parents.forEach((id) => {
        if (!next.has(id)) {
          next.add(id);
          changed = true;
        }
      });
      if (changed)
        onExpandedChange == null ? void 0 : onExpandedChange([...next]);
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
    if (!persistenceKey)
      return;
    if (typeof window === "undefined")
      return;
    const coll = collapsedProp !== void 0 ? collapsedProp : uncontrolledCollapsed;
    const ex = expandedIdsProp != null ? expandedIdsProp : [...internalExpanded];
    const folded = hasCollapsibleSections ? collapsedSectionIdsProp != null ? collapsedSectionIdsProp : [...internalCollapsedSections] : void 0;
    writeAppSidebarPersist(persistenceKey, coll, ex, folded);
  }, [
    persistenceKey,
    collapsedProp,
    uncontrolledCollapsed,
    expandedIdsProp,
    internalExpanded,
    hasCollapsibleSections,
    collapsedSectionIdsProp,
    internalCollapsedSections
  ]);
  const setCollapsed = useCallback2(
    (next) => {
      if (collapsedProp === void 0)
        setUncontrolledCollapsed(next);
      onCollapsedChange == null ? void 0 : onCollapsedChange(next);
    },
    [collapsedProp, onCollapsedChange]
  );
  useEffect(() => {
    if (!showDrawerOverlay || !lockBodyScrollWhenDrawer || typeof document === "undefined")
      return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showDrawerOverlay, lockBodyScrollWhenDrawer]);
  useEffect(() => {
    if (!showDrawerOverlay || typeof document === "undefined")
      return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setCollapsed(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showDrawerOverlay, setCollapsed]);
  useLayoutEffect2(() => {
    if (!showDrawerOverlay) {
      drawerFocusSentinel.current = false;
      return;
    }
    if (drawerFocusSentinel.current)
      return;
    drawerFocusSentinel.current = true;
    const id = window.requestAnimationFrame(() => {
      var _a2;
      if (skipDrawerAutofocusRef.current) {
        skipDrawerAutofocusRef.current = false;
        return;
      }
      const panel = (_a2 = navRef.current) == null ? void 0 : _a2.closest(".app-sidebar");
      if (!panel)
        return;
      const first = panel.querySelector(
        "a.app-sidebar__link, button.app-sidebar__link, button.app-sidebar__parent, button.app-sidebar__create"
      );
      first == null ? void 0 : first.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(id);
  }, [showDrawerOverlay]);
  const toggleExpand = useCallback2(
    (id) => {
      if (expandedIdsProp != null) {
        const n2 = new Set(expandedIdsProp);
        if (n2.has(id))
          n2.delete(id);
        else
          n2.add(id);
        onExpandedChange == null ? void 0 : onExpandedChange([...n2]);
        return;
      }
      const n = new Set(internalExpanded);
      if (n.has(id))
        n.delete(id);
      else
        n.add(id);
      setInternalExpanded(n);
      onExpandedChange == null ? void 0 : onExpandedChange([...n]);
    },
    [expandedIdsProp, onExpandedChange, internalExpanded]
  );
  const ensureExpanded = useCallback2(
    (id) => {
      if (expandedIdsProp != null) {
        if (expandedIdsProp.includes(id))
          return;
        onExpandedChange == null ? void 0 : onExpandedChange([...expandedIdsProp, id]);
        return;
      }
      if (internalExpanded.has(id))
        return;
      const n = new Set(internalExpanded);
      n.add(id);
      setInternalExpanded(n);
      onExpandedChange == null ? void 0 : onExpandedChange([...n]);
    },
    [expandedIdsProp, onExpandedChange, internalExpanded]
  );
  const activateParent = useCallback2(
    (item) => {
      if (item.disabled)
        return;
      if (!collapsed) {
        toggleExpand(item.id);
        return;
      }
      railFocusItemIdRef.current = item.id;
      ensureExpanded(item.id);
      setCollapsed(false);
      setRailActivation((n) => n + 1);
    },
    [collapsed, toggleExpand, ensureExpanded, setCollapsed]
  );
  useLayoutEffect2(() => {
    var _a2, _b2;
    const id = railFocusItemIdRef.current;
    if (id == null)
      return;
    railFocusItemIdRef.current = null;
    if (collapsed)
      return;
    const btn = Array.from(
      (_b2 = (_a2 = navRef.current) == null ? void 0 : _a2.querySelectorAll("button.app-sidebar__parent")) != null ? _b2 : []
    ).find((b) => b.dataset.itemId === id);
    if (!btn)
      return;
    if (document.activeElement !== btn)
      btn.focus({ preventScroll: true });
    if (showDrawerOverlay)
      skipDrawerAutofocusRef.current = true;
  });
  const handleSelect = useCallback2(
    (item) => {
      var _a2;
      if (item.disabled)
        return;
      if (activeItemIdProp === void 0)
        setUncontrolledActive(item.id);
      onItemSelect == null ? void 0 : onItemSelect(item.id, item);
      (_a2 = item.onClick) == null ? void 0 : _a2.call(item, item.id, item);
      if (closeOnNavigateWhenNarrow && showDrawerOverlay) {
        setCollapsed(true);
      }
    },
    [activeItemIdProp, onItemSelect, closeOnNavigateWhenNarrow, showDrawerOverlay, setCollapsed]
  );
  const width = sidebarWidthPx;
  const chevronSize = density === "compact" ? CHEVRON_SIZE.compact : CHEVRON_SIZE.comfortable;
  const renderLeaf = (item, level, opts) => {
    const isActive = activeItemId === item.id;
    const trailing = renderTrailingIcon(item.trailing, TRAIL_ICON);
    const inactiveCls = cls(
      "app-sidebar__link",
      opts.nested && "app-sidebar__link--nested",
      isActive && "app-sidebar__link--active"
    );
    const inner = /* @__PURE__ */ jsxs3(Fragment, { children: [
      renderItemIcon(item.icon),
      /* @__PURE__ */ jsx3("span", { className: "app-sidebar__item-label", children: item.label }),
      trailing ? /* @__PURE__ */ jsx3(
        "span",
        {
          className: "app-sidebar__trailing-wrap",
          ...item.trailingLabel ? { role: "img", "aria-label": item.trailingLabel } : { "aria-hidden": true },
          children: trailing
        }
      ) : null
    ] });
    const control = (
      // Unsafe schemes (javascript:, data: …) fall back to a <button> (B1).
      item.href && isSafeHref(item.href) && !item.disabled ? /* @__PURE__ */ jsx3(
        "a",
        {
          href: item.href,
          className: inactiveCls,
          "aria-current": isActive ? "page" : void 0,
          onClick: (e) => {
            if (item.disabled) {
              e.preventDefault();
              return;
            }
            handleSelect(item);
          },
          children: inner
        }
      ) : /* @__PURE__ */ jsx3(
        "button",
        {
          type: "button",
          className: inactiveCls,
          disabled: item.disabled,
          "aria-current": isActive ? "page" : void 0,
          onClick: () => handleSelect(item),
          children: inner
        }
      )
    );
    return /* @__PURE__ */ jsx3(AppSidebarTooltipHost, { collapsed, label: item.label, children: control });
  };
  const renderBranch = (item, level) => {
    const hasChildren = !!(item.children && item.children.length > 0);
    const submenuId = `sb-${baseId}-sub-${item.id}`;
    const isOpen = expandedSet.has(item.id);
    const submenuShown = isOpen && !collapsed;
    const isActive = activeItemId === item.id;
    if (!hasChildren) {
      return renderLeaf(item, level, { nested: level > 0 });
    }
    const trailing = renderTrailingIcon(item.trailing, TRAIL_ICON);
    const parentInner = /* @__PURE__ */ jsxs3(Fragment, { children: [
      renderItemIcon(item.icon),
      /* @__PURE__ */ jsx3("span", { className: "app-sidebar__item-label", children: item.label }),
      /* @__PURE__ */ jsx3(
        "span",
        {
          className: cls("app-sidebar__chevron", isOpen && "app-sidebar__chevron--open"),
          "aria-hidden": true,
          children: chevronNested(chevronSize)
        }
      ),
      trailing ? /* @__PURE__ */ jsx3(
        "span",
        {
          className: "app-sidebar__trailing-wrap",
          ...item.trailingLabel ? { role: "img", "aria-label": item.trailingLabel } : { "aria-hidden": true },
          children: trailing
        }
      ) : null
    ] });
    const parentBtn = /* @__PURE__ */ jsx3(
      "button",
      {
        type: "button",
        className: cls(
          "app-sidebar__parent",
          level > 0 && "app-sidebar__link--nested",
          isActive && "app-sidebar__parent--active"
        ),
        "aria-expanded": submenuShown,
        "aria-controls": submenuShown ? submenuId : void 0,
        "data-item-id": item.id,
        disabled: item.disabled,
        onClick: () => activateParent(item),
        children: parentInner
      }
    );
    return /* @__PURE__ */ jsxs3(Fragment, { children: [
      /* @__PURE__ */ jsx3(AppSidebarTooltipHost, { collapsed, label: item.label, children: parentBtn }),
      submenuShown ? /* @__PURE__ */ jsxs3("ul", { id: submenuId, className: "app-sidebar__list app-sidebar__list--nested", role: "list", children: [
        item.children.map((child) => {
          var _a2;
          return /* @__PURE__ */ jsx3("li", { className: "app-sidebar__item", children: !((_a2 = child.children) == null ? void 0 : _a2.length) ? renderLeaf(child, level + 1, { nested: true }) : renderBranch(child, level + 1) }, child.id);
        }),
        item.createAction ? /* @__PURE__ */ jsx3("li", { className: "app-sidebar__item", children: /* @__PURE__ */ jsxs3(
          "button",
          {
            type: "button",
            className: "app-sidebar__create",
            onClick: item.createAction.onClick,
            children: [
              item.createAction.icon ? /* @__PURE__ */ jsx3("span", { className: "app-sidebar__item-icon", children: React3.isValidElement(item.createAction.icon) ? item.createAction.icon : /* @__PURE__ */ jsx3(
                Icon_default,
                {
                  src: item.createAction.icon,
                  decorative: true,
                  width: 20,
                  height: 20,
                  color: "currentColor"
                }
              ) }) : /* @__PURE__ */ jsx3("span", { "aria-hidden": true, className: "app-sidebar__item-label", style: { flex: "none", width: 24 }, children: "+" }),
              /* @__PURE__ */ jsx3("span", { children: item.createAction.label })
            ]
          }
        ) }) : null
      ] }) : null
    ] });
  };
  const renderSection = (section, idx) => {
    const collapsible = isCollapsibleSection(section);
    const listId = `sb-${baseId}-section-${section.id}`;
    const isFolded = collapsible && collapsedSectionSet.has(section.id);
    const itemsHidden = isFolded && !collapsed;
    const holdsCurrent = isFolded && sectionContainsItem(section, activeItemId);
    let label = null;
    if (section.grouping === "label" && section.label) {
      label = collapsible ? /* @__PURE__ */ jsxs3(
        "button",
        {
          type: "button",
          className: cls(
            "app-sidebar__section-label",
            "app-sidebar__section-toggle",
            isFolded && "app-sidebar__section-toggle--folded"
          ),
          "aria-expanded": !isFolded,
          "aria-controls": listId,
          "aria-label": holdsCurrent ? `${section.label} (contains current page)` : void 0,
          "data-section-id": section.id,
          onClick: () => toggleSection(section.id),
          children: [
            /* @__PURE__ */ jsx3("span", { className: "app-sidebar__section-label-text", children: section.label }),
            /* @__PURE__ */ jsx3("span", { className: "app-sidebar__section-chevron", "aria-hidden": true, children: chevronSection }),
            holdsCurrent ? /* @__PURE__ */ jsx3("span", { className: "app-sidebar__section-current-dot", "aria-hidden": true }) : null
          ]
        }
      ) : /* @__PURE__ */ jsx3("div", { className: "app-sidebar__section-label", children: section.label });
    }
    return /* @__PURE__ */ jsxs3(
      "div",
      {
        className: "app-sidebar__section",
        "data-tier": section.tier,
        "data-grouping": section.grouping,
        "data-collapsed": collapsible ? String(isFolded) : void 0,
        children: [
          idx > 0 && section.grouping === "divider" ? /* @__PURE__ */ jsx3("div", { role: "separator", className: "app-sidebar__section-divider" }) : null,
          label,
          /* @__PURE__ */ jsx3(
            "ul",
            {
              className: "app-sidebar__list",
              role: "list",
              id: collapsible ? listId : void 0,
              hidden: itemsHidden || void 0,
              children: section.items.map((item) => {
                var _a2;
                return /* @__PURE__ */ jsx3("li", { className: "app-sidebar__item", children: !((_a2 = item.children) == null ? void 0 : _a2.length) ? renderLeaf(item, 0, {}) : renderBranch(item, 0) }, item.id);
              })
            }
          )
        ]
      },
      section.id
    );
  };
  const roleLine = (_a = user == null ? void 0 : user.role) != null ? _a : user == null ? void 0 : user.description;
  const profileTip = user && collapsed ? [user.name, roleLine].filter(Boolean).join(" \xB7 ") : "";
  let profileWrapped = null;
  if (user) {
    const body = /* @__PURE__ */ jsxs3(Fragment, { children: [
      /* @__PURE__ */ jsx3("div", { className: "app-sidebar__profile-avatar", children: user.avatar ? user.avatar : /* @__PURE__ */ jsx3(Avatar_default, { size: 34, shape: "circle", name: user.name, ...user.avatarProps }) }),
      /* @__PURE__ */ jsxs3("div", { className: "app-sidebar__profile-text", children: [
        /* @__PURE__ */ jsx3("p", { className: "app-sidebar__profile-name", children: user.name }),
        roleLine ? /* @__PURE__ */ jsx3("p", { className: "app-sidebar__profile-role", children: roleLine }) : null
      ] }),
      /* @__PURE__ */ jsx3("span", { className: "app-sidebar__profile-arrow", "aria-hidden": true, children: chevronNested(chevronSize) })
    ] });
    const control = user.onClick ? /* @__PURE__ */ jsx3(
      "button",
      {
        type: "button",
        className: "app-sidebar__profile",
        onClick: user.onClick,
        "aria-label": (_b = user.profileRowLabel) != null ? _b : `${user.name}, open account menu`,
        children: body
      }
    ) : /* @__PURE__ */ jsx3(
      "div",
      {
        className: "app-sidebar__profile app-sidebar__profile--static",
        role: "group",
        "aria-label": (_c = user.profileRowLabel) != null ? _c : user.name,
        children: body
      }
    );
    profileWrapped = collapsed && profileTip ? /* @__PURE__ */ jsx3(AppSidebarTooltipHost, { collapsed: true, label: profileTip, children: control }) : control;
  }
  const rootStyle = mergeSidebarTokensStyle(tokens, {
    width,
    minWidth: width,
    maxWidth: width,
    ...style
  });
  const collapseToggle = /* @__PURE__ */ jsx3(
    "button",
    {
      type: "button",
      className: "app-sidebar__collapse",
      "aria-label": collapseToggleLabel,
      "aria-expanded": !collapsed,
      "aria-controls": isNarrow ? panelId : void 0,
      onClick: () => setCollapsed(!collapsed),
      children: /* @__PURE__ */ jsx3(Icon_default, { src: collapsed ? chevronRailRight : chevronRailLeft, decorative: true, width: 22, height: 22 })
    }
  );
  let headerMark = null;
  if (header) {
    if (header.logo == null) {
      headerMark = header.icon ? /* @__PURE__ */ jsx3("div", { className: "app-sidebar__header-icon", children: header.icon }) : null;
    } else if (!collapsed) {
      headerMark = renderHeaderMark(header, header.logo, "app-sidebar__logo");
    } else if (header.logoCollapsed != null) {
      headerMark = renderHeaderMark(header, header.logoCollapsed, "app-sidebar__logo app-sidebar__logo--collapsed");
    } else if (header.icon) {
      const tile = renderHeaderMark(header, header.icon, "app-sidebar__header-icon-mark");
      headerMark = /* @__PURE__ */ jsx3("div", { className: "app-sidebar__header-icon", children: tile });
    }
  }
  const backdrop = showDrawerOverlay && typeof document !== "undefined" ? createPortal2(
    /* @__PURE__ */ jsx3(
      "button",
      {
        type: "button",
        className: "app-sidebar__backdrop",
        "aria-label": backdropCloseLabel,
        onClick: () => setCollapsed(true)
      }
    ),
    document.body
  ) : null;
  return /* @__PURE__ */ jsxs3(Fragment, { children: [
    backdrop,
    /* @__PURE__ */ jsxs3(
      "aside",
      {
        ...rest,
        id: panelId,
        className: cls(
          "app-sidebar",
          useViewportFixedChrome && "app-sidebar--fixed",
          collapsed && "app-sidebar--collapsed",
          density === "compact" && "app-sidebar--compact",
          responsive && isNarrow && "app-sidebar--narrow",
          showDrawerOverlay && "app-sidebar--drawer-open",
          classNames == null ? void 0 : classNames.root,
          className
        ),
        style: rootStyle,
        children: [
          header ? /* @__PURE__ */ jsxs3(
            "div",
            {
              className: cls(
                "app-sidebar__header",
                header.logo != null && "app-sidebar__header--logo",
                collapseTogglePosition === "end" && "app-sidebar__header--toggle-end",
                classNames == null ? void 0 : classNames.header
              ),
              children: [
                showCollapseToggle && collapseTogglePosition !== "end" ? collapseToggle : null,
                /* @__PURE__ */ jsxs3("div", { className: "app-sidebar__header-body", children: [
                  /* @__PURE__ */ jsxs3("div", { className: "app-sidebar__header-main", children: [
                    headerMark,
                    header.logo == null || header.title || header.subtitle ? /* @__PURE__ */ jsxs3("div", { className: "app-sidebar__header-text", children: [
                      header.logo == null || header.title ? /* @__PURE__ */ jsx3("p", { className: "app-sidebar__title", children: header.title }) : null,
                      header.subtitle ? /* @__PURE__ */ jsx3("p", { className: "app-sidebar__subtitle", children: header.subtitle }) : null
                    ] }) : null
                  ] }),
                  header.trailing ? /* @__PURE__ */ jsx3("div", { className: cls("app-sidebar__header-trailing", classNames == null ? void 0 : classNames.headerTrailing), children: header.trailing }) : null
                ] }),
                showCollapseToggle && collapseTogglePosition === "end" ? collapseToggle : null
              ]
            }
          ) : showCollapseToggle ? /* @__PURE__ */ jsx3(
            "div",
            {
              className: cls(
                "app-sidebar__header",
                collapseTogglePosition === "end" && "app-sidebar__header--toggle-end",
                classNames == null ? void 0 : classNames.header
              ),
              children: collapseToggle
            }
          ) : null,
          /* @__PURE__ */ jsx3(
            "nav",
            {
              ref: navRef,
              className: cls("app-sidebar__nav", classNames == null ? void 0 : classNames.nav),
              "aria-label": navLabel,
              children: sections.map((s, i) => renderSection(s, i))
            }
          ),
          footerSlot ? /* @__PURE__ */ jsx3("div", { className: cls("app-sidebar__footer", classNames == null ? void 0 : classNames.footer), children: footerSlot }) : user || visibleFooterActions.length > 0 ? /* @__PURE__ */ jsx3("div", { className: cls("app-sidebar__footer", classNames == null ? void 0 : classNames.footer), children: /* @__PURE__ */ jsxs3(
            "div",
            {
              className: cls(
                "app-sidebar__footer-row",
                footerLayout === "utilitiesFirst" && "app-sidebar__footer-row--utilities-first",
                classNames == null ? void 0 : classNames.footerRow
              ),
              children: [
                profileWrapped ? /* @__PURE__ */ jsx3("div", { className: cls("app-sidebar__footer-profile", classNames == null ? void 0 : classNames.footerProfile), children: profileWrapped }) : null,
                visibleFooterActions.length > 0 ? /* @__PURE__ */ jsx3(
                  "div",
                  {
                    className: cls("app-sidebar__footer-utilities", classNames == null ? void 0 : classNames.footerUtilities),
                    role: "group",
                    "aria-label": "Utility actions",
                    children: visibleFooterActions.map((action) => {
                      const iconNode = React3.isValidElement(action.icon) ? action.icon : /* @__PURE__ */ jsx3(
                        Icon_default,
                        {
                          src: action.icon,
                          decorative: true,
                          width: FOOTER_ACTION_ICON,
                          height: FOOTER_ACTION_ICON,
                          color: "currentColor"
                        }
                      );
                      const node = action.href && isSafeHref(action.href) ? /* @__PURE__ */ jsx3(
                        "a",
                        {
                          href: action.href,
                          className: "app-sidebar__action",
                          "aria-label": action.label,
                          onClick: action.onClick,
                          children: iconNode
                        }
                      ) : /* @__PURE__ */ jsx3(
                        "button",
                        {
                          type: "button",
                          className: "app-sidebar__action",
                          "aria-label": action.label,
                          onClick: action.onClick,
                          children: iconNode
                        }
                      );
                      return /* @__PURE__ */ jsx3(AppSidebarTooltipHost, { collapsed, label: action.label, children: node }, action.id);
                    })
                  }
                ) : null
              ]
            }
          ) }) : null
        ]
      }
    )
  ] });
}

export {
  mergeSidebarTokensStyle,
  readAppSidebarPersist,
  writeAppSidebarPersist,
  AppSidebar
};
//# sourceMappingURL=chunk-DU4KJHOK.mjs.map