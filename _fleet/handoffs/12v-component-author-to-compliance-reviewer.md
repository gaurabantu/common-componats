# Handoff: component-author (Slice V) -> compliance-reviewer

- **Task:** Sprint 7 Slice V — Overview/Dashboard: "Why teams use it" benefits, live OpenUI showcase, 4 more chart types (Pie, Radar, Area, Waterfall)
- **Status:** ready

## Objective
Review the Slice V dashboard changes against `_fleet/QUALITY_CHECKLIST.md` A/B/C and the Sprint 5b data rule (every figure comes from the repo), and return a PASS/FAIL verdict per dimension with file:line evidence.

## Output format
Add a Slice V section to the Sprint 7 verdict (`_fleet/VERDICT-sprint7.md`, shared with Slice U): Accessibility / Security / Responsiveness each PASS or FAIL, findings as P1/P2/P3 with `file:line` or a command + output, plus the vitest counts you reproduced.

## Sources and tools
- Brief: `_fleet/handoffs/12-orchestrator-sprint7-brief.md` (Slice V + sprint-wide rules); data rule origin `_fleet/handoffs/10-orchestrator-portal-dashboard-brief.md`.
- Changed files: `src/portal/pages/DashboardPage.tsx`, `src/portal/pages/DashboardPage.test.tsx`, `src/portal/components/dashboardData.ts`, `src/portal/components/dashboardData.test.ts`, `src/portal/portal.css` (appended block from line 1934).
- Commands: `npx vitest run src/portal/components/dashboardData.test.ts src/portal/pages/DashboardPage.test.tsx` (35/35); full `npx vitest run` (94 files, 2033/2033 at time of writing — Slice U may change this); `npx tsc --noEmit -p tsconfig.json 2>&1 | grep src/portal/` (empty; 5 repo-wide errors, pre-existing baseline).
- Visual checks (375/768/1440, light/dark/infinia-dark, reduced motion) need Storybook, which the orchestrator runs — this slice did NOT start Storybook, so nothing here was checked in a browser.

## Boundaries
- Out of scope: `src/openui/**`, `src/entries/openui.ts`, `src/openui/OpenUI.stories.tsx` (Slice U). The dashboard only imports `designSystemLibrary` (entry) and `openuiComponents` (`src/openui/components`) — read-only.
- No library component source, tokens.css, `src/index.tsx`, `.storybook/*`, `package.json` or `dist/` changed. No barrel exports needed (portal-only change).
- Stop after the verdict; do not fix — send findings back.

## Context digest
- **Benefits** (`DashboardPage.tsx:202-214`, data `dashboardData.ts:268` `buildBenefits`): 6 cards (5 without test stats), each with a computed figure, description, `Source:` line. OpenUI count = `Object.keys(openuiComponents).length` computed in the page and passed in, so `dashboardData.ts` (also imported by ComponentsPage/WelcomePage) does not load OpenUI/zod. Today 11; becomes 15 automatically once Slice U lands. Chart types = `chartTypeNames(charts)` (PascalCase `*Chart` exports) = 9, cross-checked in tests against the `export { default as XChart }` lines of `src/components/charts/index.ts`. Subpath entries come from `package.json` `exports` (`/charts /shell /table /openui`), "Zero chart-library dependencies" is derived from `package.json` `dependencies`.
- **OpenUI showcase** (`DashboardPage.tsx:217-252`): explanation, 3-line `CodeBlock` snippet (`OPENUI_SNIPPET`, :84), live `<Renderer library={designSystemLibrary} response={openuiSample}>` (:245) in a labelled region, the raw OpenUI Lang answer in a `<details>`, and a `Button` link `portalLinkProps("AI/OpenUI", "component")` (:234). Uses `"component"` kind so it lands on the story's first entry whether or not Slice U adds autodocs.
- **Sample answer** (`dashboardData.ts:382` `buildOpenuiSample`): Stack > Grid(2, 2 StatCards: Components, Releases) + BarChart (components per category) + success Alert ("N of M compliance reviews passed …"). All numbers from INVENTORY / RELEASES / COMPLIANCE_REVIEWS; strings serialised with `JSON.stringify` (no string concatenation of untrusted text). Only Stack/Grid/StatCard/BarChart/Alert — tested.
- **New charts** under heading "Chart types" (`DashboardPage.tsx:437`, description "All 9 chart types ship in ui-common-components/charts …", 9 computed): Pie/donut `componentShare` (:456), Radar `complianceRates` % per dimension first vs final (:488), stacked Area `layerGrowth` atoms/molecules/charts per release (:521), Waterfall `exportDeltas` (:558). All `ChartFigure` (titled figure + data table + `Source:` caption), `theme={chartTheme}` (:137). Existing 5 charts unchanged → 9 figures.
- **Waterfall decision:** releases whose export count did not change (6 of 12 today) are omitted from bars and table and counted in the description; first release is the opening bar, a `Total` bar closes at current runtime exports (211). Tested on real and synthetic histories (incl. a decrease).
- **Pie colours:** only 3 validated series colours exist (`--pt-chart-1..3`); slices 4–8 are `color-mix()` tints/shades of those with `--color-bg-surface` / `--color-text-primary` (`DashboardPage.tsx:65`) — no new hex. Slices separated by a `--color-bg-surface` stroke; legend + data table carry the values (same relief the existing chart palette comment documents).
- **Pie min size:** `PieChart` defaults `minSize=280` (min-width on its box) which would overflow a ~300px phone frame; passed `minSize={Math.min(260, width)}` (:465).

### Self-check (QUALITY_CHECKLIST A/B/C) — evidence
- A1 structure/headings: new sections are `section` + `aria-labelledby` h2 (`DashboardPage.tsx:202,205,217,219`); benefit titles h3 inside a labelled `ul` (`Reveal as="ul" aria-label="Benefits"`).
- A2 charts: each new chart is a `figure` with `aria-labelledby`/`describedby`, SVG frame `aria-hidden`, real `<table>` with `th scope` (ChartFigure, unchanged) — test `DashboardPage.test.tsx` "every chart is a named figure…" now asserts 9 + the 4 new names.
- A3 focus: link Button (library focus ring); `<details>` summary reuses `.pt-chart__data summary:focus-visible` with `--color-focus-ring` (`portal.css:1306`); CodeBlock copy button is the library's.
- A4 contrast: all new text uses `--color-text-primary` / `--color-text-secondary` on `--color-bg-surface` / `--color-bg-page` (`portal.css:1934-2029`), same pairs already passing on the dashboard. Pie tint slices are graphics; not ≥3:1 guaranteed vs surface — relief = legend + table (P3 candidate, see Open questions).
- A5 targets: CTA `Button size="lg"`; summary `min-height: 2.75rem` (existing rule).
- A6 live/motion: figures use existing `CountUp` (sr-only final value; tests read `.pt-sr-only`), `Reveal` honours reduced motion (motion.tsx).
- B1-B3: no `dangerouslySetInnerHTML`, `eval`, `new Function`, inline HTML; grep of both TS files is empty. OpenUI answer rendered by the library `Renderer` from a locally built string; CodeBlock renders text only.
- C1 reflow: `.pt-benefits` `minmax(min(100%,16rem),1fr)` (`portal.css:1939`), `.pt-openui__grid` 2 → 1 column ≤64rem (`portal.css:1996-2003`), inline code wraps (`portal.css:2015`), snippet `CodeBlock wrap`, charts use measured width, pie minSize clamp (:465).
- C2 dark: `theme={chartTheme}` on all 4 new charts; colours are tokens / `--pt-chart-*` which switch for dark/infinia-dark.
- Legacy names: none of AppShell/Avatar/Tooltip/TextInput/"outlined"/"filled" in changed TS.

## Failed approaches
- `centerLabel={<tspan>}` on PieChart: centre label is an HTML div overlay, not SVG — switched to `<span className="pt-pie-center">`.
- A StatCard with change/trend fields for "latest version" in the sample read as a fake delta; dropped to plain label/value StatCards.
- Putting the OpenUI import inside `dashboardData.ts` would pull zod/react-lang into ComponentsPage and WelcomePage (they import that module) — count is passed in instead.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/portal/pages/DashboardPage.tsx | Benefits section, OpenUI showcase (live Renderer), Chart types section with Pie/Radar/Area/Waterfall | final |
| src/portal/pages/DashboardPage.test.tsx | 8 tests (+3 new; figure count 5 → 9) | final |
| src/portal/components/dashboardData.ts | `subpathEntries`, `RUNTIME_DEPENDENCIES`, `chartTypeNames`, `buildBenefits`, `componentShare`, `complianceRates`, `layerGrowth`, `exportDeltas`, `buildOpenuiSample` | final |
| src/portal/components/dashboardData.test.ts | 27 tests (+10 new) | final |
| src/portal/portal.css | appended Sprint 7 dashboard block (lines ~1934-2029) | final |

## Acceptance criteria
- Slice tests 35/35 and full vitest green (2033/2033 at hand-off; re-run after Slice U merges — benefit OpenUI figure is dynamic, no test hard-codes 11).
- No portal tsc errors.
- Every new figure traceable to repo data (tests in `dashboardData.test.ts` "Sprint 7 …" describe block).
- In Storybook (orchestrator run): no horizontal overflow at 375/768/1440; charts legible in light, dark, infinia-light, infinia-dark; reduced motion shows final state; `Open the AI/OpenUI stories` lands on Slice U's story.

## Open questions
- Pie: 8 categories with tinted slices — if the reviewer judges tints insufficient, alternatives are grouping the smallest categories into "Other" or adding validated `--pt-chart-4..8` colours (portal.css palette, needs the dataviz validator).
- Live sample `Grid(2)` of StatCards at 375px is unverified visually (Grid uses fixed `repeat(2, minmax(0,1fr))`); check for clipping in the browser run.
- OpenUI BarChart wrapper does not take a `theme`; in dark themes its tooltip/axis colours come from token vars that already switch, but verify visually.
