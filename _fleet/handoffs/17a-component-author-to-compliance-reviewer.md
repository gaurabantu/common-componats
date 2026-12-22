# Handoff: component-author -> compliance-reviewer (slice D, AppSidebar)

- **Task:** Review AppSidebar: nested chevron 0×0 fix, collapsible section labels, header logo slot, `collapseTogglePosition`.
- **Status:** ready

## Objective
Verify the AppSidebar slice-D changes against `_fleet/QUALITY_CHECKLIST.md` A/B/C and the brief's acceptance criteria, and record PASS/FAIL per dimension in `_fleet/VERDICT-atlas-props.md` (row 19r, combined pass).

## Output format
Your usual verdict sections (Accessibility / Security / Responsiveness PASS|FAIL + ranked fix list), slice D sub-section, each finding with `file:line` or command + output.

## Sources and tools
- Brief: `_fleet/handoffs/17-orchestrator-sidebar-brief.md`.
- Changed files (all under `src/components/molecules/AppSidebar/`): `AppSidebar.types.ts`, `AppSidebar.persist.ts`, `AppSidebar.tree.ts` (3 helpers appended at the end), `index.tsx`, `AppSidebar.css`, `AppSidebar.stories.tsx` (5 new stories at the end), `AppSidebar.test.tsx` (new describes at the end). Doc: `docs/internal/SIDEBAR_NAVIGATION_SYSTEM.md`.
- Commands: `npx vitest run src/components/molecules/AppSidebar` (66 tests); `A11Y_ONLY=AppSidebar npx vitest run src/a11y/stories.a11y.test.tsx` (9 stories, all pass); `npx tsc --noEmit -p tsconfig.json`.
- Storybook: `Design System/Molecules/AppSidebar` → AtlasStyle, CollapsibleSections, CollapsibleSectionsControlled, LogoSlot, ToggleAtEnd. Check them at 375/768/1440 and dark theme; jsdom cannot measure the logo's rendered size.

## Boundaries
- Review only AppSidebar + the doc. Parallel slices (Button, ButtonGroup, SplitButton, InputSearch, Tabs, PageHeader, List, IconBox, SegmentedControl, tokens.css, src/index.tsx) are reviewed separately in the same verdict.
- DashboardShell was NOT edited: it spreads `...restSidebar` into `<AppSidebar>` (`src/components/molecules/DashboardShell/index.tsx:81-87,112-118`), and its sidebar type is `Omit<AppSidebarProps,"fixed">`, so every new prop passes through.
- Barrel wiring of the new type `AppSidebarCollapseTogglePosition` is the orchestrator's job (lines below). Don't flag it missing from `src/index.tsx` as a defect of this slice.

## Context digest
- **Chevron bug:** `chevronNested` is now `chevronNested(size)` with explicit `width`/`height` attributes (16 comfortable / 14 compact), `index.tsx:55-71`; used for nested parents and the profile arrow. CSS backup `--sidebar-chevron-size` (`AppSidebar.css:33`, compact `:854`, rule `:480-484`).
- **Collapsible sections:** only when `collapsible && grouping === "label" && label` (`AppSidebar.tree.ts` `isCollapsibleSection`); otherwise the static `<div>` label renders exactly as before. The `<ul>` stays mounted with `hidden` so `aria-controls` always resolves (`index.tsx:707-770`); `.app-sidebar__list[hidden]{display:none}` (`AppSidebar.css:369`) is required because the list is `display:flex`.
- **State:** uncontrolled initial = section `defaultCollapsed` ∪ `defaultCollapsedSectionIds`; a stored `collapsedSections` array REPLACES that (user choice wins) (`index.tsx:313-320`). Controlled = `collapsedSectionIds` (null/undefined = uncontrolled, like `expandedIds`). `onCollapsedSectionsChange` fires in both modes.
- **Persist:** `writeAppSidebarPersist(key, collapsed, expanded, collapsedSections?)` — the 4th param is optional, and it is only passed when the sidebar has a collapsible section, so existing payloads keep the `{collapsed, expanded}` shape. Old payloads are read fine (field absent → defaults).
- **Active item inside a folded section (decision):** stays folded. No auto-unfold, because the user folded it on purpose. The label shows a dot and gets `aria-label="{label} (contains current page)"` (starts with the visible label, 2.5.3). A visually hidden span was tried first; see Failed approaches.
- **Rail (decision):** folding is ignored while `collapsed` (`itemsHidden = isFolded && !collapsed`, `index.tsx:712`). Labels stay `display:none` in the rail, so every item icon remains reachable. The folded state comes back when the rail expands.
- **Logo (decision on name):** `renderHeaderMark` (`index.tsx:108-129`): with a `title`, the logo is `aria-hidden` and the title names the header. Without a title, `logoLabel` → wrapper `role="img" aria-label`. Otherwise the logo element's own `aria-label` is used as is. A dev-only `console.warn` fires when there is no name (`index.tsx:337-346`). Rail: `logoCollapsed` → `icon` tile → nothing (`index.tsx:850-866`). `AppSidebarHeader` is now a union: one of `title`/`logo` is required. With no `logo`, the header DOM is identical to before, including `<p class="app-sidebar__title">` even for `title: ""`.
- **Toggle position (optional item, DONE):** `collapseTogglePosition: "start" | "end"` (default `start`). Same toggle node (`index.tsx:833-845`) rendered before or after the header body (`:882`, `:922`). It stays visible in the rail; only `header.trailing` is hidden there.

## Self-check (QUALITY_CHECKLIST A/B/C)
**A — Accessibility**
- A1 keyboard: label toggle is a native `<button type="button">` (`index.tsx:717-737`), so Enter/Space are native. Tests cover click, Enter and Space (`AppSidebar.test.tsx` "uncontrolled: %s toggles and reports ids"). Focus stays on the button after toggling (asserted).
- A2 target: `min-height: var(--space-3, 24px)`, full row width (`AppSidebar.css:288-296`); meets 2.5.8 (24px). The existing 44px toggle is unchanged.
- A3 focus: `.app-sidebar__section-toggle:focus-visible` uses a 2px outline with `--sidebar-focus` (→ `--color-focus-ring`) (`AppSidebar.css:316-319`).
- A4 contrast: label colour is `--sidebar-text-muted`, the same token as the existing static label (`AppSidebar.css` `.app-sidebar__section-label`), so the pair is unchanged. Hover switches to `--sidebar-text`. The dot (`--sidebar-nav-icon-active`) is supplementary: the same information is in the accessible name.
- A9 motion: chevron rotation `transition: none` under `prefers-reduced-motion` (`AppSidebar.css:486-491`).
- A10 semantics: `aria-expanded` + `aria-controls` → existing `<ul id>`. Folded items are out of the a11y tree (`hidden`; test "defaultCollapsed folds the section…"). No `aria-current` on the button (test asserts). Logo naming is as described above (tests in "header logo slot"). axe rule subset passes open and folded (test "axe: no ARIA / name violations"). The story harness passes all 9 AppSidebar stories.
- A5/A6/A7/A8: not applicable (no form fields, tables, overlays or feedback states added).

**B — Security**
- B1: no `dangerouslySetInnerHTML`, `eval` or `new Function` added (`grep -n "dangerouslySetInnerHTML\|eval(\|new Function" src/components/molecules/AppSidebar/*` → none). Logo is a ReactNode slot rendered by React.
- B2: persisted `collapsedSections` is only used as Set membership for ids and guarded by `Array.isArray` (`index.tsx:315`). `JSON.parse` is already in try/catch (`AppSidebar.persist.ts`).
- B3/B5: no focus traps added. No inline handlers in the component. The new component code adds no inline `style`.
- B4/B6/B7: no deps, forms or secrets.

**C — Responsiveness**
- C1/C2: no fixed widths added. Logo is `max-width:100%; min-width:0` and its height is capped by a token (`AppSidebar.css:189-212`). Rail logo is constrained (`:714-718`). The drawer mode (<768) is the expanded sidebar, so folding works there. Its "focus first link" query is unchanged and does not include label buttons, so drawer autofocus still lands on the first nav link.
- C5: 24px label target, 44px toggle (unchanged).
- C6: colours are `--sidebar-*` vars only, so theme and dark mode follow the existing sidebar tokens. Reduced motion is covered (A9).
- C7: compact density sizes the chevron to 14px. The AtlasStyle story uses compact.
- Not verifiable in jsdom: the visual logo aspect ratio and 375/768/1440 layout. Please check in Storybook.

## Failed approaches
- A visually hidden `<span className="sr-only"> (contains current page)</span>` inside the label button: `dom-accessibility-api` computed the name as "Pinned(contains current page)" (the leading space was dropped), so the name became unreliable across engines. Replaced with an explicit `aria-label` that is set only while folded and holding the active item.
- Brief context: the consumer workaround `header.icon` = wordmark + `title: ""` squashed the wordmark in the 40×40 tile. That is why `logo` is a separate unboxed slot rather than an `icon` modifier.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/molecules/AppSidebar/AppSidebar.types.ts | section `collapsible`/`defaultCollapsed`; header union + `logo`/`logoCollapsed`/`logoLabel`; `AppSidebarCollapseTogglePosition`; props `collapseTogglePosition`, `collapsedSectionIds`, `defaultCollapsedSectionIds`, `onCollapsedSectionsChange` | final |
| src/components/molecules/AppSidebar/AppSidebar.persist.ts | payload `collapsedSections?`, optional 4th write arg | final |
| src/components/molecules/AppSidebar/AppSidebar.tree.ts | `isCollapsibleSection`, `getInitialCollapsedSectionSet`, `sectionContainsItem` | final |
| src/components/molecules/AppSidebar/index.tsx | implementation | final |
| src/components/molecules/AppSidebar/AppSidebar.css | chevron size, section toggle, logo, toggle-end, reduced motion | final |
| src/components/molecules/AppSidebar/AppSidebar.stories.tsx | AtlasStyle, CollapsibleSections, CollapsibleSectionsControlled, LogoSlot, ToggleAtEnd + argTypes | final |
| src/components/molecules/AppSidebar/AppSidebar.test.tsx | +28 tests (38 → 66) | final |
| docs/internal/SIDEBAR_NAVIGATION_SYSTEM.md | governance for the new props | final |

## Acceptance criteria
- Nested chevron svg has non-zero explicit size in both densities (tests "nested chevron size").
- `collapsible` section: click/Enter/Space toggle, `aria-expanded` correct, folded items absent from the a11y tree; controlled, uncontrolled and persisted modes plus the old-payload case are tested; axe subset clean.
- `header.logo` is unboxed, `logoCollapsed` shows in the rail, the name is present, and `icon`/`title` are unchanged (class assertions).
- Stories exist for Atlas-style and for each prop. Slice is green (66/66). Full `npx vitest run` passes 2940/2940 (98 files) as of 2026-12-22, including parallel agents' in-progress edits. tsc shows no new errors (baseline 0 → after 0).
- Reviewer: confirm the visual items in Storybook: logo aspect ratio, label chevron placement right after the text, 375/768/1440, dark theme.

## Open questions
- `chevronPosition` (leading chevron for "› Ask Atlas" rows) was not done because it is out of scope per the brief.
- An empty project branch still needs ≥1 child to render as a branch (consumer GAP at testingAtlas App.tsx:56). This is not in the brief and was not changed.
- Hardcoded px in the new CSS (14px section chevron, 6px dot, 16/14px chevron var) follows the AppSidebar house style for icon sizes; no icon-size tokens exist. Spacing and radius use tokens.
