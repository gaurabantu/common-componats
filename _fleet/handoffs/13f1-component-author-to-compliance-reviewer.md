# Handoff: component-author (Sprint 8 phase 2, slice F1 charts) -> compliance-reviewer

- **Task:** Fix H-CHART-1 — interactive PieChart nested focusable slice buttons inside `<svg role="img">` (axe `nested-interactive`, WCAG 4.1.2).
- **Status:** ready

## Objective
Verify that interactive PieCharts expose their slice buttons to assistive tech (svg is a named `group`, not an `img`), that static charts are unchanged, and that the `EXPECTED_FAILURES` key below can be deleted.

## Output format
Per-slice verdict block in the Sprint 8 verdict file (`_fleet/VERDICT-sprint8.md`): A / B / C PASS|FAIL with file:line or command-output evidence, and for each defect a severity (P1/P2/P3).

## Sources and tools
- Fix: `src/components/charts/PieChart.tsx:302-305` (comment + `role={ariaLabel ? (interactive ? "group" : "img") : undefined}`); `interactive` is defined at `PieChart.tsx:224` (`Boolean(onSliceClick || onActiveIndexChange)`), and the same flag drives slice `tabIndex`/`role="button"`/`aria-label` (`PieChart.tsx:326-328`). So the svg role and the slice focusability cannot diverge.
- Regression tests: `src/components/charts/ChartsExtended.test.tsx:333-359` (in `describe("PieChart active slice")`): (1) interactive + ariaLabel gives `group` named "Groups share", no `img` with that name, 3 buttons inside the group, none under `[role=img]`, all tabindex=0; (2) `onActiveIndexChange` alone also gives `group`; (3) static + ariaLabel keeps `img`, no buttons, no `[tabindex]`.
- Story that triggered it: `src/components/charts/Charts.stories.tsx:596` `PieChartActiveSlice` (unchanged; no story edit was needed).
- Commands:
  - `npx vitest run src/components/charts` → 2 files, 74/74 pass (71 before + 3 new).
  - `A11Y_ONLY='components/charts/' npx vitest run src/a11y` → 1 failed / 34 passed / 1 skipped; the one failure is the expected signal `design-system-molecules-charts--pie-chart-active-slice: EXPECTED_FAILURES entry is stale (fixed?) — remove it: expected [ 'nested-interactive' ] to deeply equal []`.
  - `A11Y_REPORT=<abs path> A11Y_ONLY='components/charts/' npx vitest run src/a11y` → report has 34 chart stories, **0 findings in every one**, including pie-chart-active-slice. So removing the entry leaves no other rule failing (the stale assertion fires before the "other findings" assertion, so this report is the evidence).
  - `npx vitest run` (full) → 95 files; Tests 16 failed / 2731 passed (2747). All 16 are "EXPECTED_FAILURES entry is stale" signals from `src/a11y/stories.a11y.test.tsx`: 1 = mine (pie-chart-active-slice), 15 = other slices' in-flight fixes (inputsearch--sizes, appsidebar--collapsed-rail, contextmenu--controlled-grid, 7× feedback-states/offline-banner, wizard-with-error-in-card, 4× table). No non-harness failures.
  - `npx tsc --noEmit -p .` → no errors mentioning PieChart.

### EXPECTED_FAILURES deletion (for the orchestrator)
- Delete key `"design-system-molecules-charts--pie-chart-active-slice"` (rules `["nested-interactive"]`, H-CHART-1) from `src/a11y/storyA11y.expectations.ts:12-15`. No `SKIPPED_STORIES` change.

## Self-check (QUALITY_CHECKLIST A/B/C) for the touched code
- **A1/A2 keyboard:** slices still tabIndex=0 when interactive; Enter/Space → `onSliceClick` (`PieChart.tsx:326`, `:343-353`), covered by the existing test "onSliceClick makes slices keyboard buttons" (`ChartsExtended.test.tsx:~326`).
- **A10 / 4.1.2 name-role:** svg `role=group` + `aria-label` when interactive (`PieChart.tsx:305-306`). Each slice is `role=button` with the name "Name: value (pct%)" (`:327-328`). Static charts stay a single named `img` (`:305`), and the `<title>` per slice is unchanged.
- **A3 focus ring:** unchanged by this fix. Note there is no `.ds-chart-pie-slice:focus-visible` rule in any CSS (`grep -rn ds-chart-pie-slice src` → only `PieChart.tsx:322`), so focus visibility depends on the browser's default outline on SVG paths. This was already the case before the fix and is not in H-CHART-1 scope. See open questions.
- **B1-B7:** no `dangerouslySetInnerHTML`/eval/inline-string handlers added. The change is a single attribute expression.
- **C1-C7:** no layout, size, colour or motion change. Viewport, dark-mode and reduced-motion behaviour is identical to before.
- Legacy-name grep: no AppShell/Avatar/Tooltip/TextInput/outlined/filled in the diff.
- Backward compatibility: no prop added, removed or renamed. Only the computed svg role changes, and only when `ariaLabel` is set AND (`onSliceClick` or `onActiveIndexChange`) is set. Consumers querying `getByRole("img", {name})` on an *interactive* pie would need `group`; the repo has none (`openui.test.tsx:91-94` and `OpenUIStories.test.tsx:56-79` query img on static charts and still pass).

## Boundaries
- Owned/edited: `src/components/charts/PieChart.tsx`, `src/components/charts/ChartsExtended.test.tsx` (PieChart describe block only). Nothing else.
- Not touched: `src/a11y/**` (shared; orchestrator applies the deletion), other chart files, stories.
- Out of scope: the other 9 charts (`BarChart.tsx:423`, `AreaChart.tsx:281`, `LineChart.tsx:248`, etc.) also use `role={ariaLabel ? "img" : undefined}`, but none of them has focusable children (`grep tabIndex src/components/charts/*.tsx` → PieChart only). So they are correct as-is and need no change.
- Stop when: the verdict block for F1 is written.

## Context digest
- Chose `role="group"` over `graphics-document`: group is widely supported by AT, is an allowed role on `<svg>`, takes `aria-label`, and passes axe. `graphics-*` roles have patchy support.
- The role is keyed on the existing `interactive` flag so it is impossible to get focusable slices inside an img.
- Without `ariaLabel` the svg still gets no role (unchanged). An interactive pie without `ariaLabel` exposes the slice buttons with no group name. That is acceptable but not ideal (optional, see open questions).
- Fix needed no story change. The PieChartActiveSlice story's other 3 pies are static (the second has `activeOnHover` but no callback, so it is not interactive) and remain `img`/no-role.

## Failed approaches
- `A11Y_ONLY='pie-chart'` matched nothing: the regex filters story *file paths*, not story ids. Use `A11Y_ONLY='components/charts/'`.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/components/charts/PieChart.tsx` | svg role = group when interactive, img when static (lines 302-305) | final |
| `src/components/charts/ChartsExtended.test.tsx` | 3 regression tests (lines 333-359) | final |

## Acceptance criteria
- `npx vitest run src/components/charts` → 74/74.
- After the orchestrator deletes the key: `A11Y_ONLY='components/charts/' npx vitest run src/a11y` fully green (34 passed, 1 skipped).
- axe on `design-system-molecules-charts--pie-chart-active-slice` → 0 violations (browser sweep on :6006 optional; jsdom report already 0).

## Open questions
- (Optional, pre-existing, not H-CHART-1) No token-based focus ring for pie slices (`--color-focus-ring` not used). Candidate P3 for a later sprint: add a `.ds-chart-pie-slice:focus-visible` outline in chart CSS.
- (Optional, pre-existing) With only `onActiveIndexChange` (no `onSliceClick`), slices are `role=button` but Enter/Space do nothing. Arguably they should be focusable non-button items (e.g. `role="img"` + aria-label, or listbox options). It is not flagged by axe, so I left it unchanged to avoid API/semantics churn mid-phase.
