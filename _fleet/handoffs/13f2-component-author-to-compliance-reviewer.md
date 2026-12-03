# Handoff: component-author (F2 table) -> compliance-reviewer

- **Task:** Sprint 8 phase 2 slice F2: fix H-TABLE-1 (P1), H-TABLE-2 (P3), H-TABLE-3 (P3) from `_fleet/handoffs/13h-component-author-to-orchestrator.md`
- **Status:** ready

## Objective
Verify that the three Table fixes fully close H-TABLE-1/2/3 under WCAG 2.2 AA and `_fleet/QUALITY_CHECKLIST.md` A/B/C, with no public API change. Then confirm the orchestrator can delete the 4 listed `EXPECTED_FAILURES` keys.

## Output format
Add a per-finding PASS/FAIL row for H-TABLE-1, H-TABLE-2 and H-TABLE-3 to the Sprint 8 verdict file (`_fleet/VERDICT-sprint8.md`, A/S/R per slice, same shape as earlier VERDICT files). Every FAIL needs file:line or a command plus its output.

## Sources and tools
- Changed files (all under `src/components/molecules/Table/`):
  - `Table.tsx:451`: pagination page-size `<Select>` now has `aria-label="Show items per page"`. Select spreads `...rest` onto the native `<select>` (`atoms/Select/index.tsx:278`).
  - `parts/TableHeader.tsx:30-34` (expand column) and `:47-51` (single-select column): `aria-label` on an empty `<th>` is replaced by a `<span className="visually-hidden">Expand|Select</span>` child. The class is in `src/design-system/tokens.css:1612`.
  - `Table.stories.tsx:283-313` (CustomToolbar): the raw `<input>` and 2 raw `<button>` elements with inline px padding/radius are replaced by library `InputSearch` (`ariaLabel="Search markets"`, controlled via `useState`, same pattern as other stories in the file) and `Button` (`outlinePrimary`/`primary`, `size="sm"`). The layout wrapper uses `var(--space-2)` and rem only. Imports are at `:14-15`.
  - `Table.test.tsx:260-295`: 3 regression tests (accessible name of the page-size select; Select/Expand `<th>` have text content and no aria-label).
- Commands:
  - `npx vitest run src/components/molecules/Table` gives 23/23 pass (20 existing + 3 new).
  - `A11Y_ONLY='molecules/Table/' npx vitest run src/a11y` gives 17 pass, 1 skipped, and 4 fail. All 4 failures are "EXPECTED_FAILURES entry is stale (fixed?)", which is the expected signal. No new violations.
  - `npx vitest run` (full) gives 95 files, 2747 tests: 2731 pass, 16 fail. All 16 are stale-entry signals: 4 from F2 and 12 from the F1/F3/F4 fixes in flight (PieChart, AppSidebar, ContextMenu, FeedbackStates x7, wizard heading-order). No other failures.
  - `npx tsc --noEmit -p .` reports 0 errors in `molecules/Table` (5 errors elsewhere, outside this slice).

**EXPECTED_FAILURES keys to delete** (orchestrator applies them in `src/a11y/storyA11y.expectations.ts`):
1. `design-system-molecules-table--sticky-header` with rules `select-name` and `h/interactive-name` (H-TABLE-1)
2. `design-system-molecules-table--single-select` with rule `empty-table-header` (H-TABLE-2)
3. `design-system-molecules-table--expandable` with rule `empty-table-header` (H-TABLE-2)
4. `design-system-molecules-table--custom-toolbar` with rule `h/interactive-name` (H-TABLE-3)

## Boundaries
- Out of scope: `src/a11y/**` (shared; deletions belong to the orchestrator); other slices' files (PieChart, AppSidebar, TextInputSearch, Tabs, FeedbackStates, ContextMenu/hooks stories).
- Pre-existing items not touched (not findings of this sprint): inline `style={{ gap: 8 }}` and `minWidth: 70` in the pagination block (`Table.tsx:442-446`), and inline `width: 40/48` on the `<th>` elements in `TableHeader.tsx`. They are numeric px layout values, so they could be a P3 for a later token sweep.
- Stop when the 3 findings are verified. Do not re-audit the whole Table.

## Context digest
- H-TABLE-1 naming choice: `aria-label="Show items per page"`, not `aria-labelledby` on the "Show" text. "Show" alone is a vague name. The chosen label starts with the visible word "Show", so WCAG 2.5.3 Label in Name holds for voice users. No new prop was added, and the label is fixed English like the existing "Next page"/"Previous page" pagination labels.
- H-TABLE-2: the `aria-label` was removed from the `<th>` elements so the name comes from the text (no double source). The multi-select `<th aria-label="Select all">` contains a named checkbox, axe did not flag it, and it is unchanged.
- H-TABLE-3: the Export button uses `variant="primary"`, not `success`, to avoid the open sprint-5 P2 contrast issue (success Button 3.13:1). Filter uses `outlinePrimary`, per the AGENTS.md "Secondary outline" intent.
- Backward compatibility: no public prop was added, removed or renamed. `TableProps` is unchanged.
- InputSearch is being edited in parallel by F3 (default `useId`). The story passes no `id`, so it benefits from that change and does not depend on it.

## Self-check (QUALITY_CHECKLIST)
- **A (Accessibility):**
  - A5 label: `Table.tsx:451` (select named) and `Table.stories.tsx:293` (`ariaLabel` on InputSearch).
  - A10 names: `TableHeader.tsx:32,49` (text content in the header cells).
  - A1 keyboard: no new non-native interactive elements. Button and InputSearch are native-focusable library components.
  - A2 focus ring: inherited from Button/InputSearch tokens.
  - A3: no positive tabindex was added.
- **B (Security):** no `dangerouslySetInnerHTML`, eval or inline HTML-string handlers in the changed files (grep of the 4 files is clean). No overlays were touched.
- **C (Responsiveness):** the story wrapper is `flex:1; min-width:0` and the search box is `flex:1 1 auto; min-width:0; max-width:15rem` (`Table.stories.tsx:290-291`), so there is no fixed width that breaks at 375. The visually-hidden spans are absolutely positioned (tokens.css:1612) and do not change column widths. Not browser-verified, because I was told not to start Storybook. Please check CustomToolbar at 375/768/1440 on :6006.
- Legacy names: grep for AppShell, Avatar, Tooltip, TextInput and outlined/filled in the changed files returns nothing.

## Failed approaches
- `A11Y_ONLY='molecules-table'` matched nothing, because the regex is tested against the story file path, not the story id. Use `A11Y_ONLY='molecules/Table/'`.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/molecules/Table/Table.tsx | H-TABLE-1 aria-label on page-size Select (:451) | final |
| src/components/molecules/Table/parts/TableHeader.tsx | H-TABLE-2 visually-hidden header text (:30-34, :47-51) | final |
| src/components/molecules/Table/Table.stories.tsx | H-TABLE-3 CustomToolbar uses InputSearch + Button (:283-313) | final |
| src/components/molecules/Table/Table.test.tsx | 3 regression tests (:260-295) | final |

## Acceptance criteria
- Table tests 23/23 pass.
- After the orchestrator deletes the 4 keys, `A11Y_ONLY='molecules/Table/' npx vitest run src/a11y` is fully green (21 run, 1 skipped).
- No new axe or generic-check violations in any Table story.
- CustomToolbar renders without overflow at 375px (browser check, reviewer).

## Open questions
- Should the pagination labels ("Show items per page", "Next page", and so on) become overridable props for i18n? This would be a feature request for a later sprint, not a blocker.
