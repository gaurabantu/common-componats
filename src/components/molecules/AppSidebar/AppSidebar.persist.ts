/**
 * Sidebar persistence — shared by AppSidebar and DashboardShell for aligned init state.
 */

export type AppSidebarPersistPayload = {
  collapsed?: boolean;
  expanded?: string[];
  /** Folded `collapsible` section ids. Absent in payloads written before this field existed. */
  collapsedSections?: string[];
};

export function readAppSidebarPersist(key: string | undefined): AppSidebarPersistPayload | null {
  if (!key || typeof window === "undefined") return null;
  try {
    return JSON.parse(window.localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

/**
 * `collapsedSections` is written only when given, so sidebars without collapsible sections keep
 * the original `{ collapsed, expanded }` payload.
 */
export function writeAppSidebarPersist(
  key: string,
  collapsed: boolean,
  expanded: string[],
  collapsedSections?: string[]
): void {
  try {
    const payload: AppSidebarPersistPayload = { collapsed, expanded };
    if (collapsedSections) payload.collapsedSections = collapsedSections;
    window.localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}
