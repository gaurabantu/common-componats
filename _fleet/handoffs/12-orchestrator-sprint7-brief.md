# Sprint 7 — OpenUI chart coverage + Storybook dashboard benefits & graphs (shared brief)

Same conventions, boundaries, quality bar and handoff rules as `_fleet/handoffs/05-orchestrator-sprint1-brief.md` — **read it first** ("Conventions", "Handoff", "Final reply"). Started 2026-12-03.

## User request
"Check my library component project and tell me if OpenUI is supported; add it in the Storybook dashboard with benefits; also add graphs and other benefits in Storybook, and run it."

## Orchestrator findings (verified)
- OpenUI IS supported: `ui-common-components/openui` entry (`src/entries/openui.ts`, `src/openui/components.tsx`, `@openuidev/react-lang` + `zod` deps, tests in `src/openui/openui.test.tsx`, built to `dist/openui.*`). 11 components: Stack, Grid, Card, StatCard, DataTable, BarChart, LineChart, PieChart, Alert, Badge, ActionButton.
- Gaps: commit 55eeb33 added AreaChart, ComposedChart, WaterfallChart, RadarChart, ScatterChart, PolarChart to `src/components/charts`, but OpenUI wraps only Bar/Line/Pie. No Storybook story shows OpenUI at all. The Overview/Dashboard page (`src/portal/pages/DashboardPage.tsx`) shows only Bar + Line charts and has no "benefits" section and no OpenUI mention.

## Sprint-wide rules
- Backward compatibility mandatory; existing OpenUI prop ORDER of existing components must not change (OpenUI Lang args are positional). New props go last and optional.
- Dashboard data rule (from Sprint 5b): every number on the dashboard comes from the repo (data.ts, tokens.css, portal-stats.json, cited VERDICT lines, or the OpenUI library object itself) — no invented figures. Every chart is a `ChartFigure` with a data-table fallback and `Source:` line.
- Run `npx vitest run <your files>` and the full `npx vitest run`; record counts. Do not start Storybook (orchestrator does).
- Handoff: `_fleet/handoffs/12{u|v}-component-author-to-compliance-reviewer.md`.

## Slice U — OpenUI: new chart wrappers + Storybook story
Owns: `src/openui/**`, `src/entries/openui.ts` (granted this sprint), new `src/openui/OpenUI.stories.tsx`, `src/portal/data.ts` ONLY the RELEASES/roadmap text if you add a changelog line (optional; keep version unchanged).
- Add OpenUI wrappers (defineComponent + zod, plain data only, short literal descriptions) for **AreaChart** (data, xKey, series, stacked?), **RadarChart** (data, angleKey, series), **WaterfallChart** (data: {name, value, isTotal?}[] ), **ScatterChart** (series: {name, data:{x,y,size?,name?}[]}[], xName?, yName?). Coerce numeric strings like `toChartData`. Add them to `leaves`, `createLibrary` components, the "Charts" component group, and re-exports.
- Extend `openui.test.tsx`: prompt lists the 4 new names; a rendered answer containing each new chart renders (svg present / figure name).
- New story `src/openui/OpenUI.stories.tsx`, title `"AI/OpenUI"`, with: (1) **Agent answer** — Renderer + designSystemLibrary with a realistic answer using KPIs, Alert, a table and several charts incl. the new ones; (2) **Streaming** — the same answer revealed line by line on a timer with a Replay button (respect reduced motion: show final state); (3) **Chart gallery** — one answer per chart type; (4) **System prompt** — the output of `designSystemLibrary.prompt()` in a scrollable `<pre>` with a heading; (5) an `ActionButton` story logging `onAction` to the Actions panel. Add `docs` description explaining the 3-line integration (prompt on server, Renderer on client, extend()).

## Slice V — Storybook Overview/Dashboard: benefits, OpenUI showcase, more graphs
Owns: `src/portal/pages/DashboardPage.tsx`, `src/portal/pages/DashboardPage.test.tsx`, `src/portal/components/dashboardData.ts` (+ its test), `src/portal/portal.css` (dashboard rules only).
- **Benefits section** ("Why teams use it") — card grid, each benefit backed by a real figure where possible: AI-ready via OpenUI (component count from `designSystemLibrary`/`openuiComponents` keys — import from `src/openui/components`, NOT the entry, and compute, don't hard-code), WCAG 2.2 AA (compliance reviews passed), native-SVG charts with zero chart deps (count of chart exports in `src/components/charts/index.ts` — 9), themes + tokens (THEMES / token count), tree-shaken subpath entries (`/charts`, `/shell`, `/table`, `/openui`), tested (STATS.tests). Use existing icons (`src/portal/icons.tsx`), Card/IconBox styling consistent with page.
- **OpenUI showcase panel** — "AI-ready with OpenUI": short explanation, a 3-line code snippet (import Renderer/designSystemLibrary; prompt(); <Renderer>), a LIVE `Renderer` rendering a small sample answer (StatCards + BarChart + Alert — only components existing today), and a link button to the `AI/OpenUI` story (`portalLinkProps("AI/OpenUI")`; Slice U creates it). Import `Renderer` from `@openuidev/react-lang` and the library via `src/entries/openui.ts`.
- **More graphs** (all from real data, each a ChartFigure with table + Source): Pie/donut — components share by category (componentsByCategory totals); Radar — compliance by dimension (final pass rate per A/B/C, from complianceByDimension); Area — library growth (stacked area variant of growthSeries or exports vs modules); Waterfall — public exports added per release (deltas of growthSeries, total at end). Add a heading "Chart types" / description: "All 9 chart types ship in ui-common-components/charts". Keep existing 5 charts.
- Update `DashboardPage.test.tsx` (figure count 5 → 9, benefits region, OpenUI showcase renders the sample, link to AI/OpenUI). Responsive: no horizontal overflow at 375/768/1440; dark themes via `chartTheme`.
