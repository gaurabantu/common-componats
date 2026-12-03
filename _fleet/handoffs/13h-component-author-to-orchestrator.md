# Handoff: component-author (Sprint 8 slice H) -> orchestrator

- **Task:** Story-wide accessibility harness (axe-core + generic checks over every `src/**/*.stories.tsx` story), report only — no component source changed.
- **Status:** ready

## Objective
Fan out the 10 findings below (grouped by component dir) to phase-2 fixers; each fix must delete its `EXPECTED_FAILURES` / `SKIPPED_STORIES` entry in `src/a11y/storyA11y.expectations.ts` so the harness proves it.

## Output format
Phase-2 fixers produce: the source fix at the cited `file:line`, removal of the matching entry key(s) in `src/a11y/storyA11y.expectations.ts`, `npx vitest run src/a11y` green (the harness fails on stale entries and on any unlisted rule), plus their own handoff `_fleet/handoffs/13{x}-component-author-to-compliance-reviewer.md`.

## Sources and tools
- Harness: `src/a11y/stories.a11y.test.tsx` (glob + `composeStories` + `it.each` named `<Title> / <Story>`), helpers `src/a11y/storyA11y.ts`, expectations `src/a11y/storyA11y.expectations.ts`.
- Run: `npx vitest run src/a11y` (~35 s, 687 tests). Triage env vars: `A11Y_ONLY=<regex on story file path>` (e.g. `A11Y_ONLY=Table/Table.stories`), `A11Y_REPORT=/abs/out.json` (all findings with nodes), `A11Y_PROGRESS=/abs/prog.txt` (per-story ms — use to find a hanging story).
- Checks per story: axe-core 4.11.1 (all default rules incl. best-practice) on `document.body` (so portalled overlays are included), minus globally disabled `color-contrast`, `region`, `landmark-one-main`, `page-has-heading-one`, `bypass` (jsdom has no CSS / stories are fragments — justified in `storyA11y.ts:15-22`). Generic checks (`storyA11y.ts:57-99`): `h/interactive-name` (button, a[href], input, select, textarea, role=button|tab|menuitem*|switch|checkbox|radio|combobox|slider|option|spinbutton, via dom-accessibility-api), `h/positive-tabindex`, `h/duplicate-id`, `h/img-alt` (img without alt, unnamed role=img), `h/aria-hidden-focusable`.
- Avoid: do not import `.storybook/preview.tsx` into tests (needs the Storybook channel; its only decorator sets `data-theme`).

## Boundaries
- Nothing under `src/components/**`, `src/stories/**`, `src/openui/**`, `src/portal/**`, `vitest.config.ts`, `.storybook/*` was edited. Only new files under `src/a11y/`.
- Contrast, touch-target size, focus-ring visibility and reduced-motion are NOT measurable in jsdom — this harness does not cover them (browser sweeps do).
- Play functions are not run (render-only per brief); interactive states (open menus, error states reached by clicking) are only checked where a story renders them by default.
- Stop condition for phase 2: entry removed + harness green + full suite green. Do not add rules to `AXE_DISABLED_RULES` to clear a finding.

## Context digest
- Totals: **83 story files, 685 stories** (+2 meta tests = 687). Rendered 684, skipped 1 (hang). **Clean: 668. Failing: 16 stories (axe/generic) + 1 hang = 17 stories, 10 distinct findings.** Two Tabs stories initially crashed (`ResizeObserver is not defined`); the harness now stubs ResizeObserver (`stories.a11y.test.tsx` beforeAll) and both pass a11y — the unguarded constructor is recorded as finding H-TABS-1 (not enforced by the harness).
- Suite stays green: `npx vitest run` -> **95 files, 2734 tests passed** (2026-12-03, after this slice; includes slice C's concurrent work). `tsc --noEmit` clean for `src/a11y`.
- Stale guard verified: adding a bogus rule to the Table single-select entry makes the test fail with "EXPECTED_FAILURES entry is stale (fixed?) — remove it". A meta test also fails if any expectation/skip key is not a real story id (skipped when `A11Y_ONLY` is set).
- Severity scale used: **P1** = WCAG 2.2 A/AA failure in shipped library component code; **P2** = ARIA-validity/structure defect in library code with limited AT impact, or a story that breaks Storybook itself; **P3** = best-practice rule or defect confined to story/demo code.
- Classification: all 10 are real defects (none are pure harness artefacts); the jsdom artefacts are handled by the documented global rule disables + ResizeObserver stub.

### Findings by component directory

| ID | Component dir | Story id(s) | Rule | Element | Likely cause (file:line) | Sev | Real bug / artefact |
|----|---------------|-------------|------|---------|--------------------------|-----|---------------------|
| H-CHART-1 | `src/components/charts` | `design-system-molecules-charts--pie-chart-active-slice` | `nested-interactive` (axe, serious) | `<svg role="img" aria-label="Groups share">` containing `<path role="button" tabindex="0">` slices | `PieChart.tsx:302` sets role=img on the svg whenever `ariaLabel` is given; `PieChart.tsx:323-324` makes slices focusable buttons when interactive -> children of role=img are presentational, keyboard users land on unnamed/unannounced stops (WCAG 4.1.2). Fix: role=group (or `graphics-document`) when interactive, keep role=img only for static charts. | P1 | Real (library) |
| H-TABLE-1 | `src/components/molecules/Table` | `design-system-molecules-table--sticky-header` | `select-name` (axe, critical) + `h/interactive-name` | pagination page-size `<select class="ds-select">` | `Table/Table.tsx:447` `<Select>` has no label/aria-label; adjacent "Show" TextView (:443) is not associated (WCAG 1.3.1 / 4.1.2). Affects every data Table with pagination. | P1 | Real (library) |
| H-TABLE-2 | `src/components/molecules/Table` | `...table--single-select`, `...table--expandable` | `empty-table-header` (axe best-practice, minor) | `<th aria-label="Select">`, `<th aria-label="Expand">` | `Table/parts/TableHeader.tsx:43` and `:30` — named only via aria-label, no text content. Fix: visually-hidden text child. | P3 | Real (best practice) |
| H-TABLE-3 | `src/components/molecules/Table` (story) | `...table--custom-toolbar` | `h/interactive-name` | `<input placeholder="Search..." type="search">` | `Table/Table.stories.tsx:289` raw input, placeholder only (checklist A5). It also inlines px padding/radius (AGENTS.md Never: hardcoded spacing/radii). Fix: use `InputSearch`/`Input` with aria-label. | P3 | Real (story code) |
| H-SIDEBAR-1 | `src/components/molecules/AppSidebar` | `design-system-molecules-appsidebar--collapsed-rail` | `aria-valid-attr-value` (axe, critical) | `<button class="app-sidebar__parent" aria-expanded="true" aria-controls="sb-…-sub-chat">` | `AppSidebar/index.tsx:434-435` always emits aria-expanded/aria-controls; `:450` renders the submenu only when `isOpen && !collapsed` -> dangling IDREF and "expanded" announced for a hidden submenu in the rail. Fix: in collapsed mode omit aria-controls and report aria-expanded=false (or render submenu as flyout). | P2 | Real (library) |
| H-SEARCH-1 | `src/components/atoms/TextInputSearch` | `design-system-atoms-inputsearch--sizes` | `h/duplicate-id` + `landmark-unique` (axe, moderate) | 3x `<label id="search-label" for="search">`, 3x `role="search"` with same name | `TextInputSearch/index.tsx:96` default `id = "search"` -> `labelId` `:129`; 2+ instances without explicit id share ids, label `for` binds only the first input. Fix: default id from `useId()`. (Already on the queued-fixes list: "InputSearch default id=search".) | P2 | Real (library) |
| H-FEEDBACK-1 | `src/components/molecules/FeedbackStates` | `...feedbackstates--offline`, `...feedbackstates--all-variants`, `...feedback-states-offlinebanner--{playground,slim-warning,slim-neutral,custom-copy-with-dismiss}`, `...feedback-states-real-world-usage--metrics-dashboard-offline` (7 stories) | `aria-allowed-role` (axe, minor) | `<aside class="ds-offline-banner" role="status" aria-live="polite">` | `FeedbackStates/OfflineBanner.tsx:95` — role=status not permitted on `<aside>` (ARIA in HTML). Fix: render `<div role="status">`. Checklist A8 (role=status + aria-live) stays satisfied. | P3 | Real (library) |
| H-FEEDBACK-2 | `src/stories/molecules` (story) | `design-system-molecules-feedback-states-real-world-usage--wizard-with-error-in-card` | `heading-order` (axe, moderate) | `<h3 class="card-title">Step 1: Basic info</h3>` after `<h1>` | `src/stories/molecules/FeedbackStates.realworld.stories.tsx:463` `<CardTitle>` defaults to h3 (`Card/index.tsx:377`); story should pass `as="h2"`. | P3 | Real (story code) |
| H-CTX-1 | `src/components/molecules/ContextMenu` (story) | `design-system-molecules-contextmenu--controlled-grid` | `aria-required-children` + `aria-required-parent` (axe, critical) | `<div role="grid">` -> `<div role="gridcell">` with no `role="row"` | `ContextMenu/ContextMenu.stories.tsx:102-107` demo markup. Fix: wrap cells in role=row (or drop grid roles). | P3 | Real (story code) |
| H-HOOKS-1 | `src/stories/hooks` (story) | `design-system-hooks-ui-common-hooks--use-mount-unmount-story` (SKIPPED — hangs) | n/a (render loop) | whole story | `src/stories/hooks/UICommonHooks.stories.tsx:942-946` — `Child` declared inside `render`: each setLog creates a new component type -> unmount + remount -> useMount/useUnmount setLog -> endless loop. Blocked the jsdom event loop (30 s timeout never fired); in Storybook it will spin the CPU and the log grows forever. Fix: hoist `Child` to module scope (pass `onLog` prop). Then remove the SKIPPED_STORIES entry. | P2 | Real (story code) |
| H-TABS-1 | `src/components/molecules/Tabs` | `...tabs--segmented-one-box`, `...tabs--segmented-text-only` | n/a (crash: `ReferenceError: ResizeObserver is not defined`) | — | `Tabs/index.tsx:204` constructs ResizeObserver without the `typeof ResizeObserver === "undefined"` guard that Drawer (`Drawer/index.tsx:260`) and SegmentedControl (`SegmentedControl/index.tsx:166`) use -> consumer jsdom tests crash. Harness stubs RO so a11y is still checked (both stories clean). Not enforced by EXPECTED_FAILURES; fixer may then remove nothing. | P3 | Real (robustness), not a11y |

### Counts by severity
- **P1: 2** (H-CHART-1, H-TABLE-1)
- **P2: 3** (H-SIDEBAR-1, H-SEARCH-1, H-HOOKS-1)
- **P3: 5** (H-TABLE-2, H-TABLE-3, H-FEEDBACK-1, H-FEEDBACK-2, H-CTX-1) + H-TABS-1 robustness = 6
- Harness artefacts: 0 open (jsdom limits handled by documented global disables + RO stub).

### Suggested fan-out (disjoint files)
1. charts: `PieChart.tsx` (H-CHART-1).
2. Table: `Table.tsx`, `parts/TableHeader.tsx`, `Table.stories.tsx` (H-TABLE-1/2/3).
3. AppSidebar `index.tsx` (H-SIDEBAR-1) + TextInputSearch `index.tsx` (H-SEARCH-1) + Tabs `index.tsx` (H-TABS-1).
4. FeedbackStates `OfflineBanner.tsx` + stories `FeedbackStates.realworld.stories.tsx`, `UICommonHooks.stories.tsx`, `ContextMenu.stories.tsx` (H-FEEDBACK-1/2, H-HOOKS-1, H-CTX-1).
All share `src/a11y/storyA11y.expectations.ts` — one entry block per finding; fixers should only delete their own keys (or the orchestrator applies deletions serially) to avoid edit conflicts.

## Failed approaches
- First full run (no progress logging) appeared to hang for >9 min with no output: cause was H-HOOKS-1 (synchronous render loop blocks the event loop, so vitest's per-test timeout cannot fire). Added `A11Y_PROGRESS` per-story logging to locate it; then skipped it with a reason. If a future story hangs, use the same env var.
- While developing, the per-story block was gated behind an env flag so other agents' concurrent full-suite runs would not see red; the gate is removed in the final file.
- Did not load `.storybook/preview.tsx` via `setProjectAnnotations`: it calls `addons.getChannel()` at module load (ThemeShowcase.test.tsx has to mock `@storybook/preview-api` for that) and only adds a `data-theme` decorator, irrelevant without CSS.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/a11y/stories.a11y.test.tsx` | harness: glob all stories, composeStories, axe + generic checks, EXPECTED_FAILURES / stale guard, RO stub, triage env vars | final |
| `src/a11y/storyA11y.ts` | `runAxe`, `genericChecks`, `runStoryA11y`, `formatFindings`, `AXE_DISABLED_RULES` (with justification) | final |
| `src/a11y/storyA11y.expectations.ts` | `EXPECTED_FAILURES` (16 story keys, each with finding id + file:line note) and `SKIPPED_STORIES` (1) | final (shrinks as fixes land) |

## Acceptance criteria
- `npx vitest run src/a11y` -> 687 passed (current). After each fix: same count, entry removed, still green.
- `npx vitest run` -> 95 files / 2734 tests green (current).
- End state of phase 2: `EXPECTED_FAILURES` and `SKIPPED_STORIES` empty (or remaining entries explicitly accepted with reason by compliance-reviewer).

## Open questions
- H-TABLE-2 / H-FEEDBACK-1 are best-practice/minor (not strict AA failures): fix or accept? Recommend fix — both are one-line changes.
- Should the harness also run a second pass with play functions (interactive states: open menus/popovers/error states)? Would roughly double runtime and needs `@storybook/test` in jsdom; proposed for a later sprint.
- Self-check note (QUALITY_CHECKLIST A, for the harness itself): A3 positive tabindex -> `storyA11y.ts` check 2; A5 labels -> axe `label`/`select-name` + check 1; A10 names/decorative -> check 1 + check 4 + check 5; A7 dialog names -> axe `aria-dialog-name`. B/C dimensions: not applicable (test-only code, no runtime UI).
