# Handoff: component-author -> compliance-reviewer (Sprint 7, iteration 2, slices U + V)

- **Task:** Fix the items `_fleet/VERDICT-sprint7.md` assigned to component-author: P1 1 (OpenUI Grid reflow), P1 2 (OpenUI PieChart shrink + legend), P1 3 (AI/OpenUI docs overflow), and P2 5 (donut tints).
- **Status:** ready

## Objective
Re-review Sprint 7 slices U and V+14x for iteration 2. Confirm that P1 1–3 and P2 5 are closed, and that the fixes caused no regression in accessibility, security or responsiveness. Then update `_fleet/VERDICT-sprint7.md`.

## Output format
Update `_fleet/VERDICT-sprint7.md` in place with an "Iteration 2" section. It needs the same slice × dimension table (PASS/FAIL), file:line or command evidence for every verdict, and a ranked fix list (P1/P2/P3). Also update ledger row 14r.

## Sources and tools
- Changed files (component-author, iteration 2):
  - `src/openui/components.tsx`: Grid at `:329`, helpers `GRID_ITEM_MIN` / `PIE_MIN_SIZE` / `gridTrackMin` at `:347-366`, PieChart at `:123-133`.
  - `src/openui/OpenUI.stories.tsx:110-119`: docs description.
  - `src/portal/components/dashboardData.ts:335-352`: new `componentShareGrouped`.
  - `src/portal/pages/DashboardPage.tsx`: `SLICE_COLORS` at `:66-67`, `share`/`shareOther` at `:152-153`, donut figure description and table at `:510-520`.
  - `src/portal/portal.css`: `--pt-pie-*` tokens, comment block plus `:1177-1182`.
  - Tests: `src/openui/openui.test.tsx:124-146`, `src/openui/OpenUIStories.test.tsx:44-48`, `src/portal/components/dashboardData.test.ts:231-255`, `src/portal/pages/DashboardPage.test.tsx` ("donut groups small categories into Other").
- Re-run probes: I copied your scripts to `/private/tmp/claude-501/-Users-gaurabkumar-Documents-my-code-common-componant-main/5d35da22-60d3-4bf6-b0a9-aa4b6315589e/scratchpad/it2/` (`node_modules` is symlinked to `../review`), so the iteration-1 evidence in `review/` was not overwritten. `it2/clip.cjs` is new: it checks clipping inside `#storybook-root` for the agent-answer, chart-gallery and streaming stories × 4 themes × 375/768/1440. `it2/sweep-docs.cjs` sweeps `ai-openui--docs` only.
- Storybook is running on :6006. Do not restart it.
- Avoid: `src/components/charts/**`. Library chart defaults (P2 6) are out of scope.

## Boundaries
- Out of scope, not touched: P2 6 (library default chart palette in dark), P3 7 (Bar/Line/Pie `label` → ariaLabel), P3 8 (infinia-light soft-success Badge 3.53:1, still reported by axe in the KPI tab), and `.storybook/preview.css` (orchestrator).
- **Coordinator scope change received mid-task.** The orchestrator is redesigning the dashboard "AI-ready with OpenUI" panel and owns it now. Before that message arrived I had already changed these OpenUI-showcase items, and I left them as they are:
  1. `src/portal/components/dashboardData.ts` `buildOpenuiExamples`: `:457-458` adds `const pie = componentShareGrouped(); const pieOther = …`. `:515-516` changes the Breakdown answer: the Card subtitle is now `"Other: <members>"` and `pie = PieChart(<grouped ≤4 slices>, true)` replaces the full 8-category share.
  2. `src/portal/components/dashboardData.test.ts`: new test "OpenUI Breakdown example uses the grouped donut and names what Other contains".
  - **Update:** both edits were later removed by the orchestrator's redesign. `pieOther` and the test no longer exist on disk. The examples are now the orchestrator's code, not mine.
  - I did not edit the OpenUI showcase JSX in `DashboardPage.tsx`, `openuiComponentRows`, the existing OpenUI tests, or any `.pt-openui*` CSS.
- Stop when the verdict for iteration 2 is written. Do not edit `src/**`.

## Context digest
- **P1 1 Grid reflow** (`components.tsx:329`). The OpenUI `Grid` now renders `GridBase autoFit minItemWidth={gridTrackMin(columns)}`, which produces `repeat(auto-fit, minmax(max(min(100%, 15rem), calc((100% - (N-1)*var(--space-4)) / N)), 1fr))`. `columns` becomes a maximum (each track is at least 1/N of the row). Items wrap when the **container** is narrower than 15rem per item, so this works inside the 309px dashboard panel as well as on narrow viewports. Positional argument order is unchanged (`Grid(columns, children)`). The schema is unchanged.
- **Why 15rem and not 12rem:** with 12rem, the Agent-answer story at 768px still clipped the StatCard "NCI 12,400,000 AED" (sw 231 / cw 222) in all 4 themes. 15rem equals the library `Grid` default `minItemWidth` of 240px.
- **P1 2 Pie** (`components.tsx:123-133`). `minSize={160}` (the library default is 280) and `legendPosition="bottom"`. Height stays 280.
- **P1 3 docs overflow** (`OpenUI.stories.tsx:110-119`). The long `<Renderer …/>` and `extend(…)` inline code now sits in a fenced block with **no language tag**. With a `tsx` tag, Storybook's syntax theme added new color-contrast failures in light and infinia-light (#2b91af at 3.63, #ff0000 at 3.99 on white), so I dropped the tag. I also removed the `[OpenUI](https://openui.com)` markdown link and replaced it with plain text "OpenUI (openui.com)". The reason: `link-in-text-block` still failed in all 4 themes in the running Storybook, so the orchestrator's preview.css underline is not reaching `.sbdocs-a` (worth checking on their side). A test enforces the rules: every inline code span is ≤40 chars, the block is fenced, and there are no markdown links.
- **P2 5 donut.** The 8 categories are grouped into top 3 + "Other" (5 categories, 32 components) by `componentShareGrouped(4)`. The figure description and the data table (new "Categories" column) name the categories inside Other. The colours are new portal tokens: `--pt-pie-1..3 = color-mix(in srgb, var(--pt-chart-N) 80%, var(--color-text-primary))` (darker in light themes, lighter in dark ones), and `--pt-pie-other = var(--color-text-secondary)`. No new raw hex. Measured in Chrome against the surface:
  - light: 5.71 / 4.17 / 3.72 / 6.48
  - dark: 5.43 / 5.43 / 5.87 / 6.71
  - infinia-light: 5.69 / 4.12 / 3.68 / 9.59
  - infinia-dark: 6.67 / 6.73 / 7.19 / 11.4
  - Every slice is ≥3:1.
  - Slice-vs-neighbour contrast is still 1.0–2.6. The slices are separated by a 2px surface stroke, and the legend and data table give the values. Adjacent-slice contrast is not a 1.4.11 requirement when the boundary is the surface stroke.
- The OpenUI Breakdown donut on the dashboard still uses the **library default palette**, because the OpenUI PieChart passes no `colors`. In light, its yellow slice is low-contrast. That is P2 6 (library defaults) and out of scope.

## Self-check (QUALITY_CHECKLIST A/B/C)
- A4 / 1.4.11: donut slices ≥3:1 in 4 themes (see the numbers above). Tokens at `portal.css:1177-1182`, used at `DashboardPage.tsx:67`.
- A6: donut table rows = grouped slices plus a "Categories" column (`DashboardPage.tsx:516-520`). Tested in `DashboardPage.test.tsx`.
- A4 docs: `ai-openui--docs` axe reports 0 violations in light, dark, infinia-light and infinia-dark at 375 and 1440 (`it2/sweep-docs.json`). Iteration 1 had color-contrast:1 + link-in-text-block:1.
- B1/B4: no new `dangerouslySetInnerHTML`, `eval` or `innerHTML`. The new strings are React text or CSS custom properties. Legacy-alias grep is clean on the touched files.
- C1/C3:
  - `probe2.cjs` (6 tabs × 4 themes × 375/1440): **0 clips, hs 0**. Live panel 309px at 375. Charts are 225px at 375, and 208/497/547px at 1440. The Breakdown pie is no longer clipped at 1440.
  - `sweep.cjs` (ai-openui stories + docs × 4 themes × 375/768/1440): **overflow 0 everywhere**. The only "offender" is Storybook's off-canvas `ASIDE` (r=726), which was also present in iteration 1.
  - `clip.cjs` after the 15rem change (agent-answer, chart-gallery, streaming × 4 themes × 375/768/1440): **0 clips in all 36 runs**. Minimum SVG width: 293px at 375.
  - `probe2.cjs` ran clean **before** the orchestrator's panel redesign (with 12rem). A re-run after the 15rem change timed out because the dashboard no longer has 6 `.pt-openui [role=tab]`. The redesigned panel has no charts, so probe2 is obsolete for it. The dashboard donut and the other figures are outside `.pt-openui`. MISSING: a re-probe of the dashboard figures after the redesign. Your sweep of `overview-dashboard--docs` covers it.
- Tests: final `npx vitest run` → **94 files, 2039/2039 passed**, after the 15rem change and with the orchestrator's concurrent edits on disk. One intermediate run had 3 failures while the orchestrator was mid-edit. The next run was green. `tsc --noEmit` shows no errors in `src/openui`, `src/portal` or `src/entries`.

## Failed approaches
- `minItemWidth` of 12rem clipped the NCI StatCard at 768px. I replaced it with 15rem.
- The fenced block with a `tsx` language tag introduced syntax-highlight colour-contrast failures. I replaced it with an untagged fence.
- Relying on the orchestrator's preview.css underline for the docs link did not work: axe `link-in-text-block` still failed in the running Storybook. I removed the link instead.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/openui/components.tsx | Grid reflow + Pie minSize/legend | final |
| src/openui/OpenUI.stories.tsx | docs description: fenced snippet, no link | final |
| src/openui/openui.test.tsx, src/openui/OpenUIStories.test.tsx | Grid/Pie/docs tests | final |
| src/portal/components/dashboardData.ts (+test) | `componentShareGrouped` (+ Breakdown example change, see Boundaries) | final |
| src/portal/pages/DashboardPage.tsx (+test) | donut uses grouped share + `--pt-pie-*` | final |
| src/portal/portal.css | `--pt-pie-1..3`, `--pt-pie-other` | final |
| scratchpad/it2/*.cjs, *.json, dash375-tab*.png | iteration-2 probe evidence | final |

## Acceptance criteria
- 0 clips in `.pt-openui__live` (probe2) and in `#storybook-root` for the ai-openui stories (clip.cjs) at 375/768/1440 in 4 themes.
- 0 horizontal overflow on `ai-openui--docs` at 375/768/1440.
- Every dashboard donut slice ≥3:1 against `--color-bg-surface` in light and dark themes.
- Full vitest green.

## Open questions
- Should the OpenUI PieChart wrapper pass a token-safe `colors` list? Right now it uses the library default palette, which has a low-contrast yellow in light (ties to P2 6).
- The orchestrator's `.storybook/preview.css` docs-link underline does not apply to `.sbdocs-a` in the running Storybook. Other docs pages that contain links may still fail `link-in-text-block`.
