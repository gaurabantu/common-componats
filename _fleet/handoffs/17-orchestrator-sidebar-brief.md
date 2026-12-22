# Handoff: orchestrator -> component-author (slice D, AppSidebar)

- **Task:** Add collapsible section labels and a header logo slot to `AppSidebar`, and fix the invisible nested-item chevron.
- **Status:** ready

## Objective
Let a consumer build the Atlas sidebar (logo wordmark header; "PROJECTS ⌄ / PINNED ⌄ / CHATS ⌄" headings that fold their section) through `AppSidebar` / `DashboardShell` props only.

## Output format
- Source changes in `src/components/molecules/AppSidebar/` only (types, index.tsx, CSS, tree/persist helpers, stories, tests).
- Handoff `_fleet/handoffs/17a-component-author-to-compliance-reviewer.md` from `_fleet/handoffs/HANDOFF.template.md`.
- New exported types: list the exact `src/index.tsx` and `src/entries/shell.ts` lines in the handoff; the orchestrator wires them (other agents are editing index.tsx).

## Sources and tools
- `src/components/molecules/AppSidebar/AppSidebar.types.ts` (`AppSidebarSection`, `AppSidebarHeader`, expanded-ids and `persistenceKey` props), `index.tsx` (`renderSection` ~line 569 renders the label as a static `<div className="app-sidebar__section-label">`; header ~lines 679-722; `chevronNested` ~line 38; `renderBranch` ~line 466), `AppSidebar.css` (`.app-sidebar__chevron` ~line 356, `.app-sidebar__header-icon` ~line 178 forces a 40×40 tile), `AppSidebar.persist.ts`, `AppSidebar.tree.ts`.
- Docs: `docs/internal/SIDEBAR_NAVIGATION_SYSTEM.md` (governance rules; update it for the new props).
- Consumer page showing the gaps: `~/Documents/testingAtlas/src/App.tsx` (read-only; search `GAP:`).
- Rules: `AGENTS.md`, `_fleet/QUALITY_CHECKLIST.md`, `component-authoring` skill.

## Scope
1. **Nested chevron bug (required first):** `chevronNested` is a bare `<svg>` with no width/height inside an inline-flex span, so it renders 0×0 (measured in Chrome: "Ask Atlas" parent shows no chevron). Size it (e.g. 16px, compact 14px) via CSS or `<Icon>`. The profile arrow uses the same SVG; check it too. Regression test asserting the chevron has explicit dimensions/class.
2. **Collapsible section labels:** `AppSidebarSection` gains `collapsible?: boolean` and `defaultCollapsed?: boolean` (only with `grouping: "label"`). The label becomes a `<button aria-expanded aria-controls>` containing the label text + chevron (design: small uppercase label, chevron ⌄ right after the text, rotates when collapsed). The items list gets the controlled id and is hidden (not just visually) when collapsed. State: controlled `collapsedSectionIds?: string[]` + `defaultCollapsedSectionIds?` + `onCollapsedSectionsChange?(ids)`, and include it in `persistenceKey` storage (keep reading old payloads). If the active item is inside a collapsed section, decide and document behaviour (suggest: keep collapsed, but the section label shows it contains the current page, e.g. via `aria-current` not allowed on button, so use a visually hidden "(contains current page)" or a dot). Collapsed rail mode (`collapsed`): labels are hidden today; keep sections' items visible as today (don't let a folded section hide rail icons unexpectedly; document the choice).
3. **Logo slot:** `AppSidebarHeader` gains `logo?: ReactNode` (unboxed, e.g. a wordmark SVG, natural width, max-height token) and `logoCollapsed?: ReactNode` (shown in the rail; falls back to `icon`, then nothing). Make `title` optional when `logo` is given (types: a union so one of `title`/`logo` is required). Accessible name: when there's no title, the header needs a name; require `logoLabel?: string` or read it from the logo's `aria-label`, and document it. Existing `icon` + `title` rendering must not change.
4. Optional, if small: `collapseTogglePosition?: "start" | "end"` so the panel toggle can sit right of the logo (Atlas design). Today a custom toggle placed in `header.trailing` is `display:none` in the collapsed rail, which strands the user; make sure the built-in toggle stays reachable in both positions. Skip and record in Open questions if it gets large.

## Boundaries
- Only `molecules/AppSidebar/` and the docs file above. No edits to DashboardShell unless a prop must pass through (it spreads sidebar props; verify and say so).
- No version bump, build, publish, or git commits.
- Defaults must render exactly as today; existing AppSidebar tests stay green.
- Parallel agents are editing Button, ButtonGroup, SplitButton, TextInputSearch, Tabs, PageHeader, List, IconBox, SegmentedControl, tokens.css, src/index.tsx. Don't touch them.

## Context digest
- The design (1440px): header = "ATLAS" gradient wordmark left, panel icon right; labels 11px uppercase muted with a ⌄ chevron after the text; "› Ask Atlas" project row with a leading chevron (leading-chevron position is NOT in scope unless trivially added as `chevronPosition`).
- WCAG: the label button needs a 24px target (2.5.8), a visible focus ring, and a name equal to the visible label (2.5.3). Don't use `aria-current` on the button. Reduced motion for the chevron rotation.
- Persistence: `AppSidebar.persist.ts` stores `collapsed` + expanded ids; extend the payload compatibly.

## Failed approaches
- Consumer workaround for the logo: `header.icon` = wordmark SVG, `title: ""`. The 40×40 tile squashed the wordmark, so it fell back to a text title.
- Consumer workaround for the toggle: `showCollapseToggle={false}` + toggle in `header.trailing`. Hidden in the rail, so there's no way to re-expand.
- Modelling "Projects" as a parent nav item with children: this renders as a full nav row, not a small label, and the chevron was invisible (bug 1).

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| ~/Documents/testingAtlas/src/App.tsx | consumer page with GAP comments | final (read-only) |

## Acceptance criteria
- Chevron visible (non-zero size) for nested parents in comfortable + compact density.
- `collapsible` section: click/Enter/Space toggles; `aria-expanded` correct; items not in the a11y tree when folded; controlled + uncontrolled + persisted modes tested; axe clean.
- `header.logo` renders unboxed at natural aspect; `logoCollapsed` in the rail; accessible name present; old `icon`/`title` unchanged (snapshot or class assertions).
- Stories: "Atlas-style" story (logo, collapsible Projects/Pinned/Chats, compact density) + each prop.
- Slice tests green; full `npm test` count; `npx tsc --noEmit -p tsconfig.json` no new errors vs baseline; QUALITY_CHECKLIST A/B/C self-check (incl. 375/768/1440 and the drawer mode) in the handoff.

## Open questions
- None blocking; record the decisions on rail behaviour and the accessible name.
