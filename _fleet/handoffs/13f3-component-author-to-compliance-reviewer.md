# Handoff: component-author (Sprint 8 slice F3 — nav/inputs) -> compliance-reviewer

- **Task:** Fix H-SIDEBAR-1, H-SEARCH-1 and H-TABS-1 from `_fleet/handoffs/13h-component-author-to-orchestrator.md`, with a regression test for each source fix.
- **Status:** ready

## Objective
Check that the three F3 fixes close their findings without regressions: the AppSidebar collapsed rail has no dangling `aria-controls` and no incorrect "expanded" state, InputSearch gets a unique default id per instance (an explicit `id` still wins), and the segmented Tabs no longer crash without ResizeObserver.

## Output format
Add a Sprint 8 F3 section to the Sprint 8 verdict file the orchestrator names (e.g. `_fleet/VERDICT-sprint8.md`). For each of A, S and R, give PASS or FAIL with `file:line` evidence and the commands you ran. List each defect with its severity (P1/P2/P3) and a reproduction.

## Sources and tools
- Source diffs: `git diff src/components/molecules/AppSidebar src/components/atoms/TextInputSearch src/components/molecules/Tabs`
- Harness proof: `A11Y_ONLY='AppSidebar|TextInputSearch|/Tabs/' npx vitest run src/a11y` should give exactly 2 failures, both "EXPECTED_FAILURES entry is stale (fixed?)". `A11Y_ONLY` matches story **file paths**, not story ids.
- Component tests: `npx vitest run src/components/molecules/AppSidebar src/components/atoms/TextInputSearch src/components/molecules/Tabs` (44/44)
- Storybook is already running on :6006. Do not start or kill it. Relevant stories: `design-system-molecules-appsidebar--collapsed-rail`, `design-system-atoms-inputsearch--sizes`, `design-system-molecules-tabs--segmented-one-box`.

## Boundaries
- Do not edit `src/a11y/**`. The orchestrator deletes the EXPECTED_FAILURES entries listed below after phase 2.
- F1 (PieChart), F2 (Table) and F4 (FeedbackStates, ContextMenu, hooks stories) are separate slices. Their stale-entry failures in the full suite are expected and are not F3 defects.
- No public prop was removed or renamed. Do not ask for a flyout submenu redesign of the rail in this sprint (see Open questions).

## Context digest
- **H-SIDEBAR-1** (`src/components/molecules/AppSidebar/index.tsx:396,437-438,454`): new `submenuShown = isOpen && !collapsed`. It drives `aria-expanded`, drives `aria-controls` (now omitted when the submenu is not rendered) and gates the `<ul>` render, so the three can no longer diverge. Internal expand state is kept, so expanding the rail again restores the open submenu (covered by the test).
- **H-SEARCH-1** (`src/components/atoms/TextInputSearch/index.tsx:100,132-134`): `id` no longer defaults to `"search"`. It becomes `idProp ?? "search-" + useId()`, with non `[A-Za-z0-9_-]` characters stripped so the id is CSS-selector safe (React 19 useId returns «r0»-style ids). The `${id}-label` and `${id}-error` derivations are unchanged. JSDoc is on the `id` prop at `:31-35`. Repo grep: nothing depended on the literal `"search"`, `"search-label"` or `"search-error"`.
- The H-SEARCH-1 **landmark-unique** rule is a story-level problem: unique ids still left 3 `role=search` landmarks all named "Search input". The Sizes story now passes distinct `ariaLabel`s (`TextInputSearch.stories.tsx:161,170,178`). Pages with several searches must give each one its own `ariaLabel`. The library cannot invent unique names.
- **H-TABS-1** (`src/components/molecules/Tabs/index.tsx:204-213`): `typeof ResizeObserver === "undefined" ? null : new ResizeObserver(...)`, plus `ro?.observe` and `ro?.disconnect`. This matches the Drawer and SegmentedControl guard. The effect only runs for `variant="segmented"`, so the dashboard's `variant="minimal"` Tabs are unaffected. When RO exists, behaviour is the same as before (a test asserts observe(tablist) and disconnect on unmount).
- Regression tests:
  - AppSidebar: `AppSidebar.test.tsx:197`
  - TextInputSearch: `TextInputSearch.test.tsx:35-66` (unique default, explicit id wins)
  - Tabs: `Tabs.test.tsx:62-98` (no RO, and RO still used)
  - Each new test was checked to FAIL with the source fix reverted (git stash of the index.tsx files) and to pass with it applied.
- Self-check (QUALITY_CHECKLIST):
  - A5/A10 names and labels: `TextInputSearch/index.tsx:273-275` (label `for` binds each instance's own input). A1/4.1.2 state: `AppSidebar/index.tsx:437-438`. A3 focus ring is unchanged (`AppSidebar.css:300`, `:304`). No new interactive elements.
  - B: no `dangerouslySetInnerHTML`, eval or inline handlers added. The ids come from useId, not user input.
  - C: no layout or CSS changes. `AppSidebar.css:104` (`prefers-reduced-motion`) is unchanged. The Tabs pill still resyncs on window resize and scroll without RO (`Tabs/index.tsx:209-211`).

## Failed approaches
- The first AppSidebar test held the parent button reference across the collapse toggle and still saw `aria-expanded="true"`. Cause: the rail remounts the button inside `AppSidebarTooltipHost`, so the reference was stale. The test re-queries the button after each toggle. This is not a component bug.
- `A11Y_ONLY='appsidebar|inputsearch|tabs'` (story ids) matched nothing because the regex is matched against file paths.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/molecules/AppSidebar/index.tsx | H-SIDEBAR-1 fix | final |
| src/components/molecules/AppSidebar/AppSidebar.test.tsx | regression test (:197) | final |
| src/components/atoms/TextInputSearch/index.tsx | H-SEARCH-1 fix (useId default id, JSDoc) | final |
| src/components/atoms/TextInputSearch/TextInputSearch.test.tsx | regression tests (:35-66) | final |
| src/components/atoms/TextInputSearch/TextInputSearch.stories.tsx | Sizes story: distinct ariaLabels (landmark-unique) | final |
| src/components/molecules/Tabs/index.tsx | H-TABS-1 RO guard | final |
| src/components/molecules/Tabs/Tabs.test.tsx | regression tests (:62-98) | final |

**EXPECTED_FAILURES keys for the orchestrator to delete** (`src/a11y/storyA11y.expectations.ts`):
- `design-system-atoms-inputsearch--sizes`: rules `h/duplicate-id`, `landmark-unique` (whole entry)
- `design-system-molecules-appsidebar--collapsed-rail`: rule `aria-valid-attr-value` (whole entry)
- H-TABS-1 has no entry. The harness RO stub (`stories.a11y.test.tsx` beforeAll) can now be removed if desired, but that is optional and the call belongs to the orchestrator.

## Acceptance criteria
- `A11Y_ONLY='AppSidebar|TextInputSearch|/Tabs/' npx vitest run src/a11y` gives 2 failed (both stale-entry, for the two keys above) and 27 passed. Recorded 2026-12-03.
- Component tests: 3 files, 44/44 passed.
- Full `npx vitest run` (2026-12-03): 95 files, 2747 tests, **2731 passed, 16 failed**. All 16 are "EXPECTED_FAILURES entry is stale" (my 2, plus 14 from F1/F2/F4 in flight). There were no other failures. `tsc --noEmit` reports no errors in the touched files.
- After the orchestrator deletes the 2 keys, F3 contributes 0 failures.

## Open questions
- Collapsed rail: clicking a parent still toggles hidden expand state, with no visible effect until the rail is expanded again (this predates the change). Possible follow-up: a flyout submenu in the rail, or have a parent click expand the rail. That is a UX decision for the orchestrator or user, not an AA defect.
