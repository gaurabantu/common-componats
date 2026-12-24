import type { AppSidebarNavItem, AppSidebarSection } from "./AppSidebar.types";

export function normalizeSections(
  sections: AppSidebarSection[] | undefined,
  items: AppSidebarNavItem[] | undefined
): AppSidebarSection[] {
  if (sections && sections.length > 0) return sections;
  if (items && items.length > 0) {
    return [
      {
        id: "_flat-primary",
        tier: "primary",
        grouping: "spacing",
        items,
      },
    ];
  }
  return [];
}

function findParentsInItems(
  items: AppSidebarNavItem[],
  targetId: string,
  chain: string[]
): string[] | null {
  for (const it of items) {
    if (it.id === targetId) return chain;
    if (it.children?.length) {
      const hit = findParentsInItems(it.children, targetId, [...chain, it.id]);
      if (hit) return hit;
    }
  }
  return null;
}

/** Parent group ids that must stay expanded for `targetId` to be visible. */
export function findParentIdsForActiveItem(sections: AppSidebarSection[], targetId: string): string[] {
  for (const s of sections) {
    const p = findParentsInItems(s.items, targetId, []);
    if (p) return p;
  }
  return [];
}

/** Row that opens a submenu: it has children, or an empty `children` array plus something to show in it. */
export function isGroupItem(item: AppSidebarNavItem): boolean {
  if (!item.children) return false;
  return item.children.length > 0 || item.emptyLabel !== undefined || item.createAction !== undefined;
}

function collectDefaultExpandedIds(items: AppSidebarNavItem[], out: Set<string>): void {
  for (const it of items) {
    if (isGroupItem(it) && it.defaultExpanded) out.add(it.id);
    if (it.children?.length) collectDefaultExpandedIds(it.children, out);
  }
}

export function getInitialExpandedSet(sections: AppSidebarSection[]): Set<string> {
  const s = new Set<string>();
  for (const sec of sections) collectDefaultExpandedIds(sec.items, s);
  return s;
}

/** A section's label can fold its items only with `grouping: "label"` + a label + `collapsible`. */
export function isCollapsibleSection(section: AppSidebarSection): boolean {
  return Boolean(section.collapsible && section.grouping === "label" && section.label);
}

/** Section ids folded on first render (each collapsible section's `defaultCollapsed`). */
export function getInitialCollapsedSectionSet(sections: AppSidebarSection[]): Set<string> {
  const s = new Set<string>();
  for (const sec of sections) if (isCollapsibleSection(sec) && sec.defaultCollapsed) s.add(sec.id);
  return s;
}

/** True when `itemId` is anywhere in the section (any depth). */
export function sectionContainsItem(section: AppSidebarSection, itemId: string | null | undefined): boolean {
  if (!itemId) return false;
  return findParentsInItems(section.items, itemId, []) !== null;
}
