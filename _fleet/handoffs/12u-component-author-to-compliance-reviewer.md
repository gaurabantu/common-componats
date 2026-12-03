# Handoff: component-author (Slice U) -> compliance-reviewer

- **Task:** Sprint 7 Slice U — OpenUI wrappers for AreaChart / RadarChart / WaterfallChart / ScatterChart + `AI/OpenUI` Storybook story
- **Status:** ready

## Objective
Review the Slice U OpenUI changes (4 new chart wrappers, library wiring, tests, `AI/OpenUI` story) against `_fleet/QUALITY_CHECKLIST.md` A/B/C and the Sprint 7 brief, and record PASS/FAIL per dimension.

## Output format
Your usual verdict file (`_fleet/VERDICT-sprint7.md`, slice U section): per dimension A / B / C a PASS/FAIL with file:line or command+output evidence; defects ranked P1–P3; non-defects labelled optional.

## Sources and tools
- Code: `src/openui/components.tsx` (wrappers lines 128–233, `toNumber` 341), `src/entries/openui.ts` (createLibrary + "Charts" group + re-exports), `src/openui/OpenUI.stories.tsx`.
- Tests: `npx vitest run src/openui` (2 files, 17 tests). `src/openui/OpenUIStories.test.tsx` renders every story (named `*Stories.test.tsx`, not `*.stories.test.tsx`, because `vitest.config.ts:12` excludes `**/*.stories.*`).
- Chart APIs consumed (unchanged): `src/components/charts/{AreaChart,RadarChart,WaterfallChart,ScatterChart}.tsx`; `ariaLabel` from `ChartLayoutProps` (`Chart.types.ts:259-262`) gives the SVG `role="img"`.
- Live prompt text: render `designSystemLibrary.prompt()` (shown verbatim in the "System prompt" story).
- Axe/browser checks of the story need Storybook — orchestrator starts it; do not start it yourself unless the orchestrator says so.

## Boundaries
- Out of scope: `src/portal/**` (Slice V — DashboardPage/dashboardData/portal.css are mid-edit by that slice), `src/index.tsx`, `src/components/charts/**` (no chart code was changed), `package.json`, `dist/`.
- `src/portal/data.ts` RELEASES/roadmap: NOT touched (optional item skipped).
- Stop after the verdict; do not fix Slice V test failures.

## Context digest
- **Backward compatible:** existing 11 components and their positional prop order are untouched; a test asserts BarChart/StatCard order in the prompt (`openui.test.tsx`, last test). New components are appended to `leaves` after PieChart, so Card/Grid/Stack unions only grew.
- **Signatures (positional, as the prompt shows them):** `AreaChart(data, xKey, series, stacked?, label?)`, `RadarChart(data, angleKey, series, label?)`, `WaterfallChart(data: {name, value: number|string, isTotal?}[], label?)`, `ScatterChart(series: {name, data: {x, y, size?, name?}[]}[], xName?, yName?, label?)`.
- **Added beyond the brief (optional, last):** `label` on all four → chart `ariaLabel` → `<svg role="img" aria-label>`. Reason: an AI-rendered chart otherwise has no accessible name (Bar/Line/Pie wrappers still have none — pre-existing, not changed to keep scope; flag as P3 if you agree).
- **Coercion:** Area/Radar reuse `toChartData`; Waterfall/Scatter use new `toNumber` (strips commas; non-numeric → NaN). Scatter drops points whose x/y are not finite (`components.tsx:216`), and switches `bubble` on only when some point has a finite size. Test asserts no `NaN` reaches the DOM.
- **Charts group** in `entries/openui.ts` now lists 7 charts + a short note ("Pass numbers as numbers. Put one chart per Card…").
- **Story** (`title: "AI/OpenUI"`, args/argTypes on meta, first story "Agent answer" acts as Playground with editable `response`/`isStreaming`; `onAction` uses `argTypes: { action: "onAction" }` → Actions panel). Stories: Agent answer, Streaming (450 ms/line, Replay, `role=status` progress, reduced motion → final state at once), Chart gallery (7 sections, source `<pre>` + rendered answer), System prompt, ActionButton. Story data is illustrative demo data (the "repo figures only" rule applies to the dashboard, not this story).
- Storybook story id for Slice V's link: title `AI/OpenUI` → `ai-openui--docs` / `ai-openui--agent-answer`.

## Self-check (QUALITY_CHECKLIST A/B/C)
- **A1 keyboard:** Replay is a library `Button` (`OpenUI.stories.tsx:174`); scrollable `<pre>` blocks are focusable `tabIndex={0}` (`:210`, `:249`) with names (`aria-label` `:211`, `aria-labelledby` `:250`).
- **A names:** new charts named via `ariaLabel` (`components.tsx:147,169,186,229`); test `getByRole("img", { name })` for all four (`openui.test.tsx`, `OpenUIStories.test.tsx`).
- **A live regions:** streaming progress `role="status" aria-live="polite"` (`OpenUI.stories.tsx:177`), container `aria-busy` while streaming (`:185`).
- **A contrast (computed):** `<pre>` text-primary on fill-muted — classic 17.83:1 (#0d0d0d/#f5f5f5), dark 9.37:1 (#F3F4F6/#374151), mist 14.72:1 (#0d0d0d/#e0e0e0); hint text-secondary on bg-page — classic 4.91:1, dark 8.1:1.
- **A target size:** Replay/ActionButton use Button `size="sm"` (≥24px, meets 2.5.8 minimum; not 44px — same as existing ActionButton wrapper).
- **B:** no `dangerouslySetInnerHTML` / `eval` / `new Function` in `src/openui/*` or `src/entries/openui.ts` (grep empty). Model text only flows as zod-validated plain data into React text nodes; prompt shown as `<pre>` text child.
- **C motion:** `prefersReducedMotion()` (`OpenUI.stories.tsx:88`, used `:145`) → final answer at once; charts honour reduced motion themselves (`ChartLayoutProps.chartAnimation`).
- **C responsive:** page `minWidth: 0` + `maxWidth: 72rem` (`:92`); toolbar `flexWrap: wrap` (`:173`); `<pre>` scrolls horizontally/vertically (`:215`, `:254`) and system prompt wraps (`pre-wrap`). Not browser-verified at 375/768/1440 (no Storybook run) — please verify.
- **Tokens:** only `var(--space-*|--color-*|--radius-md|--border-width-thin|--text-h2-size|--text-body-size)` in story styles; no hex/px.
- **Legacy names:** grep for AppShell/Avatar/Tooltip/TextInput/outlined/filled in touched files → empty.

## Failed approaches
- Named the story smoke test `OpenUI.stories.test.tsx` first — silently not collected (vitest excludes `**/*.stories.*`); renamed to `OpenUIStories.test.tsx`.
- Guessed tokens `--font-size-lg/xs` don't exist in tokens.css; replaced with `--text-h2-size` / `--text-body-size`, `1px` border with `--border-width-thin`.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/openui/components.tsx | +AreaChart, RadarChart, WaterfallChart, ScatterChart wrappers, `numeric` schema, `toNumber`, leaves | final |
| src/entries/openui.ts | 4 new comps in `createLibrary`, Charts group (+note), re-exports | final |
| src/openui/openui.test.tsx | prompt lists 4 new names; positional order; render + names; NaN coercion; label optional; old order unchanged (10 tests, was 5) | final |
| src/openui/OpenUI.stories.tsx | `AI/OpenUI` story (5 stories + docs description) | final |
| src/openui/OpenUIStories.test.tsx | renders every story; streaming timer/Replay/reduced-motion; onAction (7 tests) | final |

### Barrel exports needed
None in `src/index.tsx` (main entry must not import OpenUI). The `ui-common-components/openui` entry already re-exports the 4 new wrappers (`src/entries/openui.ts`).

## Test results
- `npx vitest run src/openui` → 2 files, **17/17 pass**, 0 console warnings.
- Full `npx vitest run` → 94 files, **2019/2020 pass**; the 1 failure is `src/portal/pages/DashboardPage.test.tsx:36` ("expected length 5 but got 9") — Slice V's in-progress dashboard (figures 5→9) with its test not yet updated; not in Slice U scope.
- `npx tsc --noEmit -p tsconfig.json | grep -E "src/openui|src/entries/openui"` → empty.

## Acceptance criteria
- Prompt contains `AreaChart(`, `RadarChart(`, `WaterfallChart(`, `ScatterChart(` in the Charts group; old signatures unchanged.
- Each new chart renders an SVG from an OpenUI answer, including numeric strings, with no NaN.
- `AI/OpenUI` story has the 5 required stories + 3-line integration docs; reduced motion shows the final state.
- A/B/C PASS with evidence; Storybook axe + 375/768/1440 checks done by reviewer/orchestrator.

## Open questions
- Should Bar/Line/Pie wrappers also gain an optional trailing `label` (→ `ariaLabel`) for parity? Additive and backward compatible; left out to keep scope.
- Optional: add a RELEASES changelog line in `src/portal/data.ts` — skipped to avoid touching a file adjacent to Slice V's work.
