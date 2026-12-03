# VERDICT — Sprint 7 (OpenUI chart wrappers + AI/OpenUI story; Dashboard benefits, OpenUI showcase, 4 more graphs) — iteration 1

Date: 2026-12-03. Reviewer: compliance-reviewer. Read-only: no `src/**` file was edited. The only file written is this one, plus the ledger row.
Inputs: `_fleet/handoffs/12-orchestrator-sprint7-brief.md`, `12u-…`, `12v-…`, the ledger row 14x (orchestrator scope addition: OpenUI panel tabs, component table, Badge wrapper), `_fleet/QUALITY_CHECKLIST.md`, `git diff` of the 9 touched files plus the 2 new files.
Runtime checks ran against the running Storybook on :6006 (headless Chrome, puppeteer-core in the session scratchpad, axe-core from `node_modules`, tags wcag2a/2aa/21a/21aa/22aa, `prefers-reduced-motion: reduce`). The scripts are `sweep.cjs`, `probe.cjs`, `probe2.cjs` and `shot.cjs` in `/private/tmp/claude-501/-Users-gaurabkumar-Documents-my-code-common-componant-main/5d35da22-60d3-4bf6-b0a9-aa4b6315589e/scratchpad/review/`. Screenshots are in the same folder: `dash375-tab0.png`, `dash375-tab2.png`, `dash375-tab4.png`, `dash1440-tab4.png`.

## Summary

| Slice | Accessibility | Security | Responsiveness | Back-compat |
|---|---|---|---|---|
| U — OpenUI wrappers + AI/OpenUI story | FAIL (P2, docs link) | PASS | **FAIL (P1)** | PASS |
| V + 14x — Dashboard benefits, OpenUI panel, 4 graphs | PASS (P2 open) | PASS | **FAIL (P1)** | PASS |

Both slices fail for one shared reason. The OpenUI `Grid` wrapper always uses a fixed number of columns (`src/openui/components.tsx:319`, `GridBase columns={…}` with no `minWidth`, so it renders `repeat(N, minmax(0,1fr))`). In addition, the OpenUI `PieChart` wrapper (`:124`) keeps PieChart's 280px `minSize`. As a result, every multi-column OpenUI answer is clipped on phones, and the "Breakdown" pie legend is clipped even at 1440px. The wrapper code predates this sprint, but this sprint is the first to show it in a story and on the dashboard. One fix in `src/openui/components.tsx` clears both slices.

Tests reproduced:
- `npx vitest run src/openui src/portal/components/dashboardData.test.ts src/portal/pages/DashboardPage.test.tsx` → 4 files, 52/52 passed.
- Full `npx vitest run` → 94 files, **2035/2035** passed.
- `npm audit --omit=dev` → 0 vulnerabilities. `package.json` is unchanged.

---

## Slice U — OpenUI wrappers + `AI/OpenUI` story

### Accessibility: FAIL (P2 only)
- [PASS] A1 Keyboard: Replay is a library `Button` (`src/openui/OpenUI.stories.tsx:174`). Both scrollable `<pre>` blocks have `tabIndex=0` and a name (`:210-211`, `:249-250`). axe reports 0 `scrollable-region-focusable`.
- [PASS] A10 Names: all four new charts get `<svg role="img" aria-label>` from the optional trailing `label` (`components.tsx` AreaChart/Radar/Waterfall/Scatter `ariaLabel={props.label}`). This is tested with `getByRole("img",{name})`.
- [PASS] A10 Live region: streaming progress uses `role="status" aria-live="polite"` (`OpenUI.stories.tsx:177`), and the answer container has `aria-busy` (`:185`).
- [PASS] A9 Motion: with reduced motion, the final answer shows at once (`:88`, `:145-153`). Verified in the browser: the status text reads "Reduced motion: showing the final answer."
- [PASS] A4 Story canvas: axe reports 0 violations on agent-answer, streaming, chart-gallery, system-prompt and action-button, each in light, dark, infinia-light and infinia-dark at 375 and 1440 (40 runs).
- [FAIL] A4 / 1.4.1 + 1.4.3: the `[OpenUI](https://openui.com)` link in the docs description (`src/openui/OpenUI.stories.tsx:110`) fails axe `link-in-text-block` in all 4 themes. Against the surrounding text it scores 1.25:1 (light), 1.16 (dark), 1.39 (infinia-light) and 1.07 (infinia-dark), and it has no underline. In light it also fails `color-contrast`: #2563eb on #e0e0e0 = 3.91:1. The link colour comes from the shared Storybook docs theme (`.storybook/preview.css:196-199`), and this is the only `*.stories.tsx` description with a link (grep). That is why it is P2 rather than P1. The fix in the slice is trivial: drop the link or write the URL as code text.
- [P3, pre-existing, optional] The Bar/Line/Pie wrappers still have no `label` → `ariaLabel` (`components.tsx:83-125`). I agree with the handoff's open question: adding a trailing optional `label` is additive and keeps argument order.

### Security: PASS
- [PASS] B1/B4: no `dangerouslySetInnerHTML`, `innerHTML` writes, `eval` or `new Function` in `src/openui/*` or `src/entries/openui.ts`. The only `innerHTML` hits are test-time reads (`openui.test.tsx:98`, `OpenUIStories.test.tsx:84`). Model output passes zod validation and reaches the DOM only as React text and SVG attributes.
- [PASS] B2: `toNumber` (`components.tsx` near the end, `toNumber`) turns non-numeric values into NaN. Scatter drops points without finite x/y. The Waterfall base already skips NaN deltas (`charts/WaterfallChart.tsx:72-75`). Tests assert that no NaN reaches the DOM.
- [PASS] B7: story data is fictional demo data. No secrets.

### Responsiveness: FAIL
- [FAIL] C1/C3: the **Agent answer** story at 375px clips its content. `kpis = Grid(3, …)` (`OpenUI.stories.tsx:13`) makes three ~91px StatCards: "NCI 12,400,000" measures scrollWidth 231 against clientWidth 91, CTA 203/91, Entities 98/91, so the values are cut off. `trends = Grid(2, …)` (`:18`) squeezes the Area and Radar charts to 106px wide. All 4 themes behave the same. Root cause: `src/openui/components.tsx:319` (fixed Grid columns). Note that `documentElement` does not scroll horizontally (overflow 0), so the content is clipped, not scrolled.
- [FAIL] C1: the **Docs page** (`ai-openui--docs`) scrolls horizontally by **405px at 375** and 12px at 768. The cause is the long inline `` `<Renderer library={designSystemLibrary} response={text} isStreaming={streaming} onAction={…} />` `` code span in the docs description (`OpenUI.stories.tsx:113`): CODE right edge = 778px. All 4 themes are affected.
- [PASS] C1: the Chart gallery, System prompt, Streaming and ActionButton stories have 0 horizontal overflow at 375/768/1440 (Chart gallery charts are 293px wide at 375). The `<pre>` blocks scroll inside themselves.
- [PASS] C6: the new charts follow the theme. In infinia-dark the OpenUI series use green/coral (≥9:1).
- [P2, pre-existing library default] Open question "OpenUI BarChart colours in dark themes": the OpenUI wrappers pass no `colors`, so charts use the default palette `var(--button-primary-default-bg)` (`src/components/charts/BarChart.tsx:27`, unchanged since 55eeb33). In `dark` that is #2563eb on surface #1F2937 = **2.84:1**, below the 3:1 non-text minimum (1.4.11). Light (#0d0d0d, 19:1) and infinia-dark (green, 11.6:1) pass. Axis text passes (6.7:1 dark). This is library-wide and not caused by this slice, so it does not fail U. Recommend a dark-safe first chart colour.

### Back-compat: PASS
The 11 existing components keep their positional order (asserted at `openui.test.tsx`, last test). The new components are appended to `leaves`. `src/index.tsx` is untouched.

---

## Slice V + orchestrator 14x — Dashboard (`overview-dashboard--docs`)

### Accessibility: PASS (P2 open)
- [PASS] axe on the whole docs page reports 0 violations in light, dark and infinia-dark at 375 and 1440. axe on `.pt-openui` reports 0 for **each of the 6 example tabs** × 4 themes × 375/1440, except the one item below.
- [PASS] A1 Tabs: library `Tabs` with `TabsList ariaLabel="OpenUI example answers"` (`DashboardPage.tsx:252-259`). Verified that ArrowRight moves "KPI summary" → "Table" and selects it (`aria-selected=true`). The component reference is a focusable labelled region (`:295`) with a `:focus-visible` ring (`portal.css`, `.pt-openui__table:focus-visible`).
- [PASS] A6: the reference table has an sr-only `<caption>`, `th scope="col"`, and `th scope="row"` per component (`DashboardPage.tsx:297-319`). The new charts are `ChartFigure`s with a data table and a `Source:` line (9 figures, tested).
- [PASS] A10: the ActionButton follow-up goes to a persistent `role="status" aria-live="polite"` line (`DashboardPage.tsx` below the Tabs). Each live answer is a region named "Agent answer: {label}" (`:265`).
- [PASS] Data rule: every figure on the dashboard comes from INVENTORY/RELEASES/COMPLIANCE_REVIEWS/portal-stats.json/package.json/`toSpec()` (`dashboardData.ts` `buildBenefits`, `buildOpenuiExamples:433`, `openuiComponentRows`). Strings are serialised with `JSON.stringify`.
- [P2] A4 / 1.4.11, donut tints (open question): measured fills against the surface. Light: chart-1 4.13, chart-2 2.88, chart-3 2.54, and the tints at `DashboardPage.tsx:69-71` are **2.07 / 1.79 / 1.70:1**. Dark: the tints are 2.24 / 2.22 / 2.43. Neighbouring slices reach as low as 1.06:1 (light), separated only by a 2px surface stroke. The data table, and the legend that carries the values, give a full text equivalent, so this does not block (same relief accepted in Sprint 5). Still, the tints are clearly worse than the base palette. Recommended fix: group the smallest categories into "Other" (≤4 slices) or add validated `--pt-chart-4..8`.
- [P3, pre-existing library colour] In infinia-light, the `Badge("WCAG 2.2 AA","success")` in the KPI tab renders soft-success #039855 on #ecfdf3 = **3.53:1** at 10px (axe color-contrast, `dashboardData.ts` `note = Badge(…, "success")`). This is the library Badge success-soft token in infinia-light, not code changed in this sprint. Escalate together with the existing success-strong item.

### Security: PASS
- [PASS] B1/B4: grep for `dangerouslySetInnerHTML|innerHTML|eval|new Function|insertAdjacentHTML` is clean in `DashboardPage.tsx` and `dashboardData.ts`. OpenUI answers are built locally with `JSON.stringify`. `lastAction` is shown as a React text node. CodeBlock renders text. `package.json` is imported read-only for `exports`/`dependencies` (public metadata only).
- [PASS] B5: no inline handlers or style blocks. The new CSS is token-based (no hex in the added `portal.css` lines; grep exit 1).

### Responsiveness: FAIL
- [PASS] C1: the docs page has 0 horizontal page overflow at 375/768/1440 in all 4 themes. Benefits (`portal.css` `.pt-benefits` auto-fit `min(100%,16rem)`) and `.pt-openui__grid` (1 column ≤64rem) reflow. The reference table scrolls inside its focusable region (min-width 48rem, intended).
- [FAIL] C1/C3, OpenUI live examples at 375px (open question "StatCard clipping": **confirmed**). Live region width is 309px:
  - **KPI summary**: `row = Grid(3, …)` (`src/portal/components/dashboardData.ts:449`) gives 68px StatCards. Text is clipped: "Components 78" sw 97/cw 68, "Public exports 211" 84/68, "Automated tests 2,007" 112/68. The screenshot `dash375-tab0.png` shows "Compor", "21", "2,0".
  - **Trends**: `grid = Grid(2, …)` (`:479`) makes the Line and Area charts **72px** wide, which is unreadable (`dash375-tab2.png`).
  - **Breakdown**: `grid = Grid(2, …)` (`:497`) with `PieChart` at minSize 280 in a 120px card clips the donut (`dash375-tab4.png`). The scatter is 72px.
  - **Alerts & actions**: `row = Grid(3, …)` (`:508`) clips the ActionButton labels ("List new components" sw 84/cw 68, and likewise the other two).
  - Root cause: OpenUI `Grid` uses fixed columns (`src/openui/components.tsx:319`), and OpenUI `PieChart` does not shrink (`:124`).
- [FAIL] C3, Breakdown pie clipped **at 1440px** too: the pie box is 304px in a 256px card cell. The legend is cut ("Display & co…", the second legend row is hidden) (`dash1440-tab4.png`; `dashboardData.ts:497-499` → `components.tsx:124`).
- [PASS] C3 Slice V's own 4 ChartFigures: no clipping. The Pie `minSize={Math.min(260,width)}` clamp works, and the legend moves to the bottom below 520px.
- [PASS] C6: dark/infinia-dark use `theme={chartTheme}`. Reduced motion shows the final state (Reveal/CountUp).
- [PASS] C7: one `size="lg"` CTA in the OpenUI panel. The ActionButton row in the example has one primary.

### Back-compat: PASS
The existing 5 figures are kept (9 total, tested). The `Badge` wrapper now wraps the Badge in an inline-flex `<span alignSelf:flex-start>` (`components.tsx:254-258`). Its props and order are unchanged, and the markup gains one span, so this is not a breaking change.

---

## Ranked fix list

**P1 — blocks ship**
1. [component-author] Make the OpenUI `Grid` reflow: pass a responsive minimum to `GridBase` (e.g. `minWidth` so it renders `repeat(auto-fit, minmax(min(100%, Xrem), 1fr))`, with `columns` as the maximum), or collapse to 1 column below a container width (`src/openui/components.tsx:319`). This fixes the Agent-answer story at 375 (`OpenUI.stories.tsx:13,18`) and the dashboard KPI/Trends/Breakdown/Actions tabs (`dashboardData.ts:449,479,497,508`). Add a test that asserts the grid template is not a fixed `repeat(N, …)`.
2. [component-author] Let the OpenUI `PieChart` fit narrow cards: pass `minSize` smaller than 280 and put the legend at the bottom (`src/openui/components.tsx:124`). This fixes the Breakdown legend clipped at 1440 and the donut clipped at 375 (`dashboardData.ts:497-499`).
3. [component-author] Remove the 405px horizontal scroll on the `AI/OpenUI` docs page at 375: put the long `<Renderer …/>` inline code into a fenced code block or break it up (`src/openui/OpenUI.stories.tsx:113`).

**P2 — should fix before ship**
4. [component-author] Docs-description link fails `link-in-text-block` (all themes) and 3.91:1 contrast (light). Remove the link or render the URL as code (`src/openui/OpenUI.stories.tsx:110`). The underlying docs-theme link style (`.storybook/preview.css:196-199`) belongs to the orchestrator.
5. [component-author] Donut tints are 1.70–2.43:1 against the surface (`src/portal/pages/DashboardPage.tsx:69-73`). Group into "Other" or add validated `--pt-chart-4..8`.
6. [component-author] Pre-existing library chart default: the dark first series is 2.84:1 (`src/components/charts/BarChart.tsx:27`, same palette in Line/Area/Pie). Use a dark-safe series-1 token. This is not a Sprint 7 regression.

**P3 — nice to have**
7. [component-author] Add a trailing optional `label` → `ariaLabel` to the OpenUI Bar/Line/Pie wrappers for parity (`src/openui/components.tsx:83-125`).
8. [component-author] infinia-light soft-success Badge is 3.53:1 (library token, pre-existing). Escalate together with the success-strong item.

Re-review scope after the fix (iteration 2): re-run `probe2.cjs` (6 tabs × 4 themes × 375/1440) and `sweep.cjs` for `ai-openui--*`. The expected result is 0 clips in `.pt-openui__live` and in `#storybook-root` at 375, and 0 docs overflow.

---
---

# Iteration 2 — re-review (U, V, orchestrator OpenUI panel 14y/14z)

Date: 2026-12-03. Reviewer: compliance-reviewer. Read-only: no `src/**` file was edited. The only writes are this section and ledger row 14r.
Inputs: `_fleet/handoffs/12w-component-author-to-compliance-reviewer.md`, ledger rows 14x/14y/14z/14i2, `git diff` of the working tree.
Runtime: the running Storybook on :6006, headless Chrome with `prefers-reduced-motion: reduce`, axe-core with tags wcag2a/2aa/21a/21aa/22aa. The scripts are new (iteration-1 evidence was left untouched) and live in `/private/tmp/claude-501/-Users-gaurabkumar-Documents-my-code-common-componant-main/5d35da22-60d3-4bf6-b0a9-aa4b6315589e/scratchpad/review2/`:
- `sweep.cjs` → `sweep.log` / `sweep.json`. It covers 7 ids (`overview-dashboard--docs`, `ai-openui--docs` and the 5 `ai-openui--*` stories) × 4 themes × 375/768/1440 = **84 runs**, checking page overflow, un-scrolled offenders, clipped content inside the story/docs root, and axe on the root.
- `dash.cjs` → `dash.log` and `dash375-tab{0..4}.png`. It covers the redesigned panel: 5 tabs × 4 themes × 375/768/1440 = **60 runs**, plus a structure/keyboard/target/contrast pass and the donut slice ratios.
- `link.cjs` checks whether the preview.css link rule reaches docs links.

## Summary

| Slice | Accessibility | Security | Responsiveness | Back-compat |
|---|---|---|---|---|
| U: OpenUI wrappers + AI/OpenUI story | **PASS** | PASS | **PASS** | PASS |
| V: Dashboard benefits, 9 figures, donut | **PASS** | PASS | **PASS** | PASS |
| Orchestrator 14x/14y/14z: OpenUI panel redesign + preview.css + CI/stats | **PASS** (P3 notes) | PASS | **PASS** | n/a |

All iteration-1 blockers are closed: P1 1, 2 and 3, plus P2 4 and P2 5. The release gate on the Sprint 7 scope is **PASS**. The items still open are P2 6 (pre-existing library default chart palette) and some P3 notes. None of them blocks ship.

Tests and audit:
- Full `npx vitest run` → **94 files, 2039/2039 passed** (`review2/vitest.log`).
- `.github/workflows/deploy-storybook.yml` and `package.json` have no dependency changes, so `npm audit` is unchanged from iteration 1 (prod 0).

## Iteration-1 fixes, verified

| # | Item | Result | Evidence |
|---|---|---|---|
| P1 1 | OpenUI Grid fixed columns | **CLOSED** | `src/openui/components.tsx:329` renders `GridBase autoFit minItemWidth={gridTrackMin(columns)}`. In the library Grid (`src/components/molecules/Grid/index.tsx:72-73`) that becomes `repeat(auto-fit, minmax(max(min(100%,15rem), calc((100% - (N-1)gap)/N)), 1fr))`, so `columns` is the maximum and the grid wraps by container width. Unit-tested at `src/openui/openui.test.tsx:132`. Runtime: agent-answer / streaming / chart-gallery give **0 clips in 36/36 runs** (3 widths × 4 themes), including the 768px "NCI 12,400,000 AED" case that clipped with 12rem. |
| P1 2 | OpenUI PieChart 280px floor | **CLOSED** | `components.tsx:125-132`: `minSize={PIE_MIN_SIZE}` (160, `:350`) and `legendPosition="bottom"`. The chart-gallery story has 0 clips at 375/768/1440 × 4 themes. The dashboard no longer renders an OpenUI pie (the panel is chart-free since 14y). |
| P1 3 | AI/OpenUI docs 405px overflow at 375 | **CLOSED** | `src/openui/OpenUI.stories.tsx:116-119`: the long JSX moved into an untagged fenced block. `ai-openui--docs` has overflow 0, 0 offenders and 0 clips in 12/12 runs. The test at `OpenUIStories.test.tsx:44-48` limits inline code spans to ≤40 chars and allows no markdown links. |
| P2 4 | Docs link `link-in-text-block` / 3.91:1 | **CLOSED** (link removed) | `OpenUI.stories.tsx:110` now reads "OpenUI (openui.com)" as plain text. axe on `ai-openui--docs` reports **0 violations** in all 4 themes × 3 widths. Dropping the `tsx` fence tag avoids the syntax-theme contrast failures. |
| P2 5 | Donut tints 1.70–2.43:1 | **CLOSED** | Top 3 categories + "Other" via `componentShareGrouped` (`src/portal/components/dashboardData.ts:341-348`). Slice colours are `--pt-pie-1..3` and `--pt-pie-other` (`src/portal/portal.css:1178-1181`, color-mix of the chart tokens with text-primary, no raw hex), applied at `DashboardPage.tsx:71`. Measured in Chrome against the surface: light 5.71/4.17/3.72/6.48, dark 5.43/5.43/5.87/6.71, infinia-light 5.69/4.12/3.68/9.59, infinia-dark 6.67/6.73/7.19/11.4. All are ≥3:1 (1.4.11), matching the handoff numbers. The figure description names the categories inside "Other" (`DashboardPage.tsx:595`). Adjacent slices are still 1.0–2.6:1 against each other. They are separated by the 2px surface stroke, and the table and legend carry the values, so I accept this. |

---

## Slice U — OpenUI wrappers + `AI/OpenUI` story (iteration 2)

### Accessibility: PASS
- [PASS] A4: axe reports **0 violations** on all 6 `ai-openui--*` ids × 4 themes × 375/768/1440 (72 runs, `review2/sweep.log`). The iteration-1 `link-in-text-block` and `color-contrast` on the docs page are gone.
- [PASS] A1/A9/A10: carried from iteration 1, unchanged by the fix (Replay Button, focusable `<pre>`, `role="status"` progress, reduced-motion final answer). axe reports 0 `scrollable-region-focusable`.

### Security: PASS
- [PASS] B1/B4: grep for `dangerouslySetInnerHTML|innerHTML|outerHTML|insertAdjacentHTML|document.write|eval(|new Function` over `src/openui/*`, `src/entries/openui.ts` and the portal files finds only test-time reads (`openui.test.tsx:99`, `OpenUIStories.test.tsx:89`). `gridTrackMin` clamps `columns` to 1..4 (`components.tsx:362`) before building the CSS string, and zod already restricts it to an int 1–4 (`:326`). No model text reaches CSS.

### Responsiveness: PASS
- [PASS] C1/C3: 0 page overflow, 0 un-scrolled offenders and 0 clipped elements inside `#storybook-root` / `#storybook-docs` in all 72 runs.

### Back-compat: PASS
`Grid(columns, children)` and `PieChart(data, donut?)` keep their positional signatures and the schema is unchanged. A column count of N is now a maximum rather than a fixed count, which is a visual behaviour change only and is intended.

---

## Slice V — Dashboard (iteration 2 scope: donut)

### Accessibility: PASS
- [PASS] A4/1.4.11: donut slices ≥3:1 in 4 themes (table above). The data table gains a "Categories" column (tested in `DashboardPage.test.tsx`, "donut groups small categories into Other").
- [P3, carried, pre-existing library token] axe `color-contrast` in **infinia-light only**: soft-success Badge #039855 on #ecfdf3 = **3.53:1** at 10px. There are 2 nodes on `overview-dashboard--docs`: the OpenUI KPIs/Cards example `Badge(…,"success")` (`dashboardData.ts` kpis `tag`, cards `aa`) and the release timeline badge (`.pt-timeline__head`, pre-Sprint 7). This is a library token, not Sprint 7 code (iteration-1 P3 8).

### Security: PASS. ### Responsiveness: PASS
- [PASS] C1: `overview-dashboard--docs` has overflow 0, 0 offenders and 0 clips in 12/12 runs (4 themes × 375/768/1440).

---

## Orchestrator — OpenUI panel redesign (14y/14z), `.storybook/preview.css`, CI/stats

### Accessibility: PASS
- [PASS] A1 Keyboard:
  - The example `Tabs` have `TabsList ariaLabel="OpenUI example answers"` (`DashboardPage.tsx:303`). `Home` then `ArrowRight` moves focus and selection to "Table" (12/12 theme×width runs, `dash.log` KEY lines).
  - The `<details>` "Developer reference" summary is reached with Tab and shows `:focus-visible` true. `Enter` opens it (12/12).
  - The signature table is a focusable named region (`:379`) with a `:focus-visible` ring (`portal.css:2215`).
  - The DataTable inside the "Table" example scrolls horizontally at 375 in its own `tabindex=0` region (`ds-data-table__table`, sw 355 / cw 191). This is the intended Table scroll.
- [PASS] A2/2.5.8: example tabs are 44px tall (56–91 × 44). The summary row is full width × 36px. The header CTA is 213×34 (`size="md"`, `:278`), which is ≥24px (WCAG 2.5.8 AA) and ≥ `sm` (C5).
- [PASS] A3: no `outline: none` in the added CSS (grep of the `portal.css` diff, exit 1). The summary uses the browser's default `auto` focus ring (light rgb(0,95,204), dark rgb(153,200,255)), which is visible.
- [PASS] A4: measured text contrast on its rendered background (light / dark / infinia-light / infinia-dark):

  | Element | light | dark | infinia-light | infinia-dark |
  |---|---|---|---|---|
  | step number | 19.44 | 5.17 | 13.19 | 13.19 |
  | step and group muted text | 4.91 | 8.1 | 9.59 | 12.24 |
  | pane label | 6.48 | 6.71 | 9.59 | 11.4 |
  | group count | 14.72 | 16.12 | 18.88 | 18.88 |
  | step code | 19.44 | 13.34 | 18.88 | 17.58 |

  axe on `.pt-openui` reports 0 violations for every tab × theme × width, except the infinia-light Badge above. axe on `.pt-openui__ref` reports **0 violations with `<details>` closed and open** (24/24).
- [PASS] A6: the signature table has an sr-only `<caption>`, `th scope="col"` and `th scope="row"` (`DashboardPage.tsx:381-397`).
- [PASS] A10/semantics:
  - Headings are h2 "AI-ready with OpenUI" (`:268`), h3 "What the AI can build with" (`:338`), and h4 per group (`:352`).
  - Steps are an `<ol aria-label="How it works">` with decorative numbers marked `aria-hidden` (`:284-288`).
  - Each live answer is a region named "Agent answer: {label}" (`:323`).
  - The ActionButton follow-up is announced through the persistent `role="status" aria-live="polite"` line (`:331`).
- [PASS] A9: reduced motion shows the final state (Reveal). Tabs use `contentAnimation="none"` (`:300`).

### Security: PASS
- [PASS] B1: the examples are built locally with `JSON.stringify` around every interpolated repo string (`dashboardData.ts:450-451`). They are parsed by the OpenUI Renderer into React nodes. `CodeBlock` renders text. The friendly copy is static (`DashboardPage.tsx:83-115`). There is no HTML sink.
- [PASS] B5: no inline handlers, `<style>` or `<script>`. The added CSS is token-only (no new hex).
- [PASS] B4/B7 CI and stats:
  - `deploy-storybook.yml` only adds `fetch-depth: 0` on `actions/checkout@v4`. Permissions are unchanged (`contents: read`, `pages: write`, `id-token: write`, `:13-16`). No new action, secret or script.
  - `generate-portal-stats.mjs:116-129` adds a shallow-clone guard that calls `git rev-parse --is-shallow-repository` through `execFileSync("git", args)` with an argument array (`:29`, no shell). On a shallow clone it keeps the committed growth rows instead of collapsing to one release.
  - `previous` is declared at `:332`, before `growth()` is called at `:341`, so there is no temporal-dead-zone error. The repo is not shallow (`git rev-parse` → `false`), so local generation is unchanged.

### Responsiveness: PASS
- [PASS] C1/C3: 60/60 tab runs show **0 clips** inside the active tab panel and **0 page overflow**. Live pane widths are 275 (375), 668 (768) and 596 (1440).
  - Header, steps and panes collapse to one column at ≤56rem / ≤64rem (`portal.css:2031-2034, 2045-2047, 2111-2113`).
  - Step code wraps (`overflow-wrap:anywhere`, `:2080`): sw = cw in every run.
  - The groups reflow: 4 × 309px stacked at 375, 2 × 343px at 768, and 217/217/434/217 at 1440 with Charts in 2 columns.
  - The opened signature table scrolls inside its region at 375 (sw 512 / cw 273) and causes 0 page overflow.
  - Screenshots: `review2/dash375-tab0.png` (KPIs reflow to 1 column, no truncation) and `dash375-tab4.png` (4 ActionButtons stacked, full labels).
- [PASS] C6: the panel follows all 4 themes, with no light islands.
- [PASS] C7: 0 `variant="primary"` Buttons in the section (default variant CTA ×1). The Follow-ups example has a single `"primary"` ActionButton.

### `.storybook/preview.css` docs-link underline: the author's report is CONFIRMED (P3 latent, owner orchestrator)
The rules at `.storybook/preview.css:202-204` (`#storybook-docs .sbdocs-p a`, `.sbdocs-li a`, `.sbdocs-content > p a`) **do not match** the autodocs description markup. In the running Storybook, the description `<p>` has **no class** and sits at `div.sbdocs-content > div > div > p` (`review2/link.cjs`). A synthetic link appended to that paragraph computes `text-decoration-line: none`. No docs page currently contains a markdown link (grep of `*.mdx` / `*.stories.tsx` for `](`), so this fails nothing today. It is a latent 1.4.1 gap. Fix: use a descendant selector, e.g. `#storybook-docs .sbdocs-content p a:not([aria-hidden])`, or `#storybook-docs .sbdocs-content a[href]:not(.sbdocs-anchor)` and exclude the heading anchors (`a.css-1ofkq6d`, which have empty text).

---

## Ranked fix list (iteration 2)

**P0 / P1:** none.

**P2 — should fix (pre-existing, not a Sprint 7 regression)**
1. [component-author] Library default chart series-1 in `dark` is #2563eb on #1F2937 = 2.84:1 (`src/components/charts/BarChart.tsx:27`, same palette in Line/Area/Pie). The OpenUI chart wrappers inherit it, and so does the OpenUI PieChart, which passes no `colors` (`src/openui/components.tsx:125-132`; author open question). Use a dark-safe series token, or have the OpenUI wrappers pass a validated token list.

**P3 — nice to have**
2. [orchestrator] Make the docs-link underline reach real docs links (`.storybook/preview.css:202-204`, see above). It is latent: no link exists today.
3. [orchestrator] The summary focus ring uses the browser default instead of the `--color-focus-ring` token (`portal.css:2202-2207`). Add `.pt-openui__dev summary:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 2px }` for consistency with `.pt-openui__table:focus-visible` (`:2215`).
4. [orchestrator] `aria-label` on a role-less `<span>` (`DashboardPage.tsx:356`, group count) is ignored or prohibited by most AT. The count is read as a bare number. Use visually hidden text ("4 components") or drop the label.
5. [orchestrator] `.pt-openui__groups` at ≥64rem hard-codes `1fr 1fr 2fr 1fr` (`portal.css:2190`), which assumes Charts is the third of exactly four groups (`src/entries/openui.ts:61-69`). Key the wide track to `.pt-openui__group--wide` (e.g. `grid-column: span 2` on a 5-track grid) so that reordering the spec groups cannot misplace it.
6. [orchestrator] The header CTA is `size="md"` (34px tall, `DashboardPage.tsx:278`). It passes WCAG 2.5.8 and C5, but it is below the house 44px target on touch. Optionally add a coarse-pointer min-height.
7. [component-author] Add a trailing optional `label` → `ariaLabel` to the OpenUI Bar/Line/Pie wrappers for parity (`src/openui/components.tsx:83-133`). Carried from iteration 1.
8. [component-author] The infinia-light soft-success Badge is 3.53:1 (library token, user-locked Infinia palette). Escalate together with the success-strong item. Carried.

Iteration loop: **closed at iteration 2/3**. No FAIL remains in any dimension for U, V or the orchestrator panel.
