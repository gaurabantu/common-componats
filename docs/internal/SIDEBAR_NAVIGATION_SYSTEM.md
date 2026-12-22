# AppSidebar notes

Internal reference for maintainers working on `AppSidebar` and `DashboardShell`.

## Use this file when

- updating sidebar collapse / drawer behavior
- reviewing shell layout alignment
- checking advanced rail structure not needed by everyday consumers

## Core reminders

- Expanded sidebar width should remain `320px` unless the design system changes.
- Prefer `DashboardShell` when the right column must stay aligned with sidebar collapse / expand.
- Use responsive drawer behavior on narrow viewports instead of custom hacks.
- Collapsed rail (since 1.0.0): activating a parent item (click / Enter / Space) expands the rail and opens that item's submenu; focus stays on the item. Controlled sidebars receive `onCollapsedChange(false)` (and `onExpandedChange`), so they must apply it. `aria-expanded` / `aria-controls` are set only while the submenu is actually rendered.
- Nested-parent chevron (fixed after 1.0.0): the `<svg>` carries explicit `width`/`height` (16px comfortable, 14px compact; CSS `--sidebar-chevron-size` matches). A viewBox-only svg inside the inline-flex chevron span rendered 0×0. Keep explicit dimensions on any new inline svg in the rail.

## Collapsible section labels

- `AppSidebarSection.collapsible` (default `false`) turns a `grouping: "label"` heading into a `<button aria-expanded aria-controls>` (label text + down chevron right after it; chevron rotates to point right when folded, no transition under `prefers-reduced-motion`). Ignored for `spacing` / `divider` sections or without a `label`; static labels render exactly as before (`<div>`).
- Folded items: the `<ul>` stays in the DOM with the `hidden` attribute (so `aria-controls` always resolves) and leaves the accessibility tree. `.app-sidebar__list[hidden]` must keep `display: none` (the list is `display: flex`).
- State: uncontrolled = section `defaultCollapsed` ∪ `defaultCollapsedSectionIds`; controlled = `collapsedSectionIds` + `onCollapsedSectionsChange(ids)` (also fires when uncontrolled). The sidebar-level `defaultCollapsed` is the rail, not a section.
- Persistence: with `persistenceKey` and at least one collapsible section, the payload gains `collapsedSections: string[]`; a stored value **replaces** the defaults. Old payloads (`{ collapsed, expanded }`) are still read (defaults apply), and sidebars without collapsible sections keep writing the old shape.
- Active item inside a folded section: the section **stays folded** (no auto-unfold — the user folded it on purpose). The label shows a dot (`.app-sidebar__section-current-dot`) and its accessible name becomes "{label} (contains current page)" via `aria-label` (starts with the visible label, WCAG 2.5.3). `aria-current` is not used on the button.
- Collapsed rail: labels are hidden as before, and **folding is ignored** — every section's item icons stay visible in the rail, so a folded section never strands its items. The folded state is kept and applies again when the rail expands.
- Target size: the label button is at least 24px tall (`--space-3`, WCAG 2.5.8) with the sidebar focus ring.

## Header logo slot

- `header.logo` (ReactNode): unboxed brand mark (wordmark `<svg>` / `<img>`) at its natural aspect ratio; height capped by `--app-sidebar-logo-max-height` (default `--space-4`, 32px). It replaces the 40×40 `icon` tile in the expanded sidebar. `header.icon` + `header.title` without `logo` render exactly as before.
- `header.logoCollapsed` is shown in the rail; it falls back to `header.icon` (in its tile), then nothing.
- Types: `AppSidebarHeader` is a union — one of `title` or `logo` is required.
- Accessible name: with a `title`, the logo is decorative (`aria-hidden`) and the title names the header. Without a `title`, pass `header.logoLabel` (wrapper becomes `role="img"` + `aria-label`, also used for `logoCollapsed` / icon fallback) or put an `aria-label` on the logo element itself. A dev-only `console.warn` fires when neither is present.

## Collapse toggle position

- `collapseTogglePosition` (`"start"` default | `"end"`). `end` renders the built-in toggle after the header content and `header.trailing` (e.g. panel icon right of a logo). In the rail the header stacks vertically (mark, then toggle) and the built-in toggle stays visible in both positions. Do not put a custom toggle in `header.trailing`: trailing is `display: none` in the rail, which strands the user.
- Visual rules still come from [`../design-system/DESIGN_SYSTEM.md`](../design-system/DESIGN_SYSTEM.md).
- Public API usage belongs in [`../UI_COMPONENTS_GUIDE.md`](../UI_COMPONENTS_GUIDE.md).
