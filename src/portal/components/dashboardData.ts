/**
 * Dashboard figures — every value is derived from repository data, never typed in:
 *
 * | Figure                    | Source                                                                  |
 * |---------------------------|-------------------------------------------------------------------------|
 * | Components / categories   | `INVENTORY` (src/portal/data.ts; completeness enforced by tests)        |
 * | Hooks                     | runtime `use*` exports of packages/ui-common-hooks/src/index.ts (gen.)  |
 * | Themes                    | `THEMES` (src/portal/data.ts) = the Storybook theme toolbar             |
 * | Design tokens             | distinct custom properties parsed from tokens.css (`?raw`, runtime)    |
 * | Tests                     | `vitest run --reporter=json` totals (generated JSON)                   |
 * | Releases                  | `RELEASES` (src/portal/data.ts)                                         |
 * | WCAG 2.2 AA status        | `COMPLIANCE_REVIEWS` (summarised from _fleet/VERDICT-*.md, cited)      |
 * | Growth across releases    | git: last commit of each package.json version (generated JSON)         |
 * | Theme coverage            | tokens declared by each theme's own selectors in tokens.css (runtime)  |
 * | Benefits                  | openuiComponents keys, *Chart exports, package.json exports/deps, above |
 * | Pie / Radar / Area / Wf.  | INVENTORY, COMPLIANCE_REVIEWS, growth (generated JSON) — see functions  |
 *
 * "gen." = `src/portal/components/stats/portal-stats.json`, written by `generate-portal-stats.mjs`.
 */
import {
  COMPLIANCE_DIMENSIONS,
  COMPLIANCE_REVIEWS,
  INVENTORY,
  PRODUCT,
  RELEASES,
  THEMES,
  type ComplianceReview,
} from "../data";
import { parseTokenBlocks } from "../tokens/parseTokens";
import rawStats from "./stats/portal-stats.json";
import pkg from "../../../package.json";

/* ---------- generated stats (typed view of the JSON) ---------- */

export interface PropInfo {
  name: string;
  type: string;
  required: boolean;
  from?: string;
  doc?: string;
  deprecated?: boolean;
  values?: string[];
}

export interface PortalStats {
  generatedAt: string;
  tests: { files: number; total: number; passed: number; failed: number; runAt: string; command: string } | null;
  library: { components: { atoms: number; molecules: number; charts: number }; runtimeExports: number; hooks: number };
  growth: {
    version: string;
    date: string;
    commit: string;
    components: { atoms: number; molecules: number; charts: number };
    runtimeExports: number;
  }[];
  props: Record<string, { file: string; extends: string[]; props: PropInfo[] }>;
}

export const STATS = rawStats as unknown as PortalStats;

/* ---------- KPIs ---------- */

export const ALL_ITEMS = INVENTORY.flatMap((g) => g.items.map((item) => ({ ...item, group: g.id })));
/** Shipped components (legacy aliases are listed in the gallery but not counted). */
export const COMPONENT_TOTAL = ALL_ITEMS.filter((i) => i.status !== "legacy").length;
export const NEW_TOTAL = ALL_ITEMS.filter((i) => i.status === "new").length;

export const sumLayers = (c: { atoms: number; molecules: number; charts: number }) => c.atoms + c.molecules + c.charts;

/** Distinct custom properties declared anywhere in tokens.css. */
export function countTokens(tokensCss: string): number {
  return new Set(parseTokenBlocks(tokensCss).flatMap((b) => b.tokens.map((t) => t.name))).size;
}

export interface ComplianceSummary {
  reviews: number;
  passedAll: number;
  /** Review rounds summed over all reviews. */
  rounds: number;
}

export function complianceSummary(reviews: ComplianceReview[] = COMPLIANCE_REVIEWS): ComplianceSummary {
  return {
    reviews: reviews.length,
    passedAll: reviews.filter((r) => COMPLIANCE_DIMENSIONS.every((d) => r.final[d.id] === "pass")).length,
    rounds: reviews.reduce((n, r) => n + r.rounds, 0),
  };
}

export interface Kpi {
  id: string;
  label: string;
  value: number;
  /** Shown after the count, e.g. "/ 5". */
  suffix?: string;
  description: string;
  /** Where the number comes from (rendered as the tile's footnote / title). */
  source: string;
}

export function buildKpis(tokensCss: string): Kpi[] {
  const compliance = complianceSummary();
  const kpis: Kpi[] = [
    {
      id: "components",
      label: "Components",
      value: COMPONENT_TOTAL,
      description: `${NEW_TOTAL} new · ${INVENTORY.length} categories`,
      source: "INVENTORY in src/portal/data.ts",
    },
    {
      id: "hooks",
      label: "Hooks",
      value: STATS.library.hooks,
      description: "ui-common-hooks",
      source: "use* exports of packages/ui-common-hooks/src/index.ts",
    },
    {
      id: "themes",
      label: "Themes",
      value: THEMES.length,
      description: "Light, dark, mist & brand",
      source: "THEMES in src/portal/data.ts (Storybook theme toolbar)",
    },
    {
      id: "tokens",
      label: "Design tokens",
      value: countTokens(tokensCss),
      description: "CSS custom properties",
      source: "parsed from src/design-system/tokens.css",
    },
  ];
  if (STATS.tests) {
    kpis.push({
      id: "tests",
      label: "Automated tests",
      value: STATS.tests.passed,
      description: `${STATS.tests.files} test files · run ${STATS.tests.runAt}`,
      source: `${STATS.tests.command} (portal-stats.json)`,
    });
  }
  kpis.push(
    {
      id: "releases",
      label: "Releases",
      value: RELEASES.length,
      description: `Latest v${RELEASES[0]?.version ?? "—"}`,
      source: "RELEASES in src/portal/data.ts",
    },
    {
      id: "wcag",
      label: "WCAG 2.2 AA reviews passed",
      value: compliance.passedAll,
      suffix: `/ ${compliance.reviews}`,
      description: `A11y, security & responsive · ${compliance.rounds} review rounds`,
      source: "_fleet/VERDICT-*.md (COMPLIANCE_REVIEWS)",
    },
  );
  return kpis;
}

/* ---------- chart data ---------- */

export function componentsByCategory() {
  return INVENTORY.map((g) => {
    const shipped = g.items.filter((i) => i.status !== "legacy");
    const fresh = shipped.filter((i) => i.status === "new").length;
    return { category: g.title, id: g.id, Stable: shipped.length - fresh, New: fresh };
  });
}

export function growthSeries(stats: PortalStats = STATS) {
  return stats.growth.map((g) => ({
    version: `v${g.version}`,
    date: g.date,
    commit: g.commit,
    "Component modules": sumLayers(g.components),
    "Public exports": g.runtimeExports,
  }));
}

export function complianceByDimension(reviews: ComplianceReview[] = COMPLIANCE_REVIEWS) {
  return COMPLIANCE_DIMENSIONS.map((d) => ({
    dimension: d.label,
    checklist: d.checklist,
    "Passed first review": reviews.filter((r) => r.firstRound[d.id] === "pass").length,
    "Passed final review": reviews.filter((r) => r.final[d.id] === "pass").length,
  }));
}

/** Test-suite size at each completed compliance review, then today (generated). */
export function testsTimeline(stats: PortalStats = STATS) {
  const rows: { milestone: string; Tests: number; source: string }[] = COMPLIANCE_REVIEWS.map((r) => ({
    milestone: r.id === "portal" ? "Portal" : r.title.split(" — ")[0],
    Tests: r.testsAtFinal,
    source: r.testsSource,
  }));
  if (stats.tests) rows.push({ milestone: "Today", Tests: stats.tests.passed, source: "portal-stats.json" });
  return rows;
}

/**
 * Tokens each theme declares in its own selector blocks (shared blocks such as the mist family or
 * the dark/infinia-dark pair count for every theme they name). Classic and Blue are the base
 * palette, so they are reported separately as `baseTokens`.
 */
export function themeCoverage(tokensCss: string) {
  const blocks = parseTokenBlocks(tokensCss);
  const base = new Set<string>();
  const perTheme = new Map<string, Set<string>>();
  for (const b of blocks) {
    if (b.themes.length === 0 || b.themes.includes("blue")) {
      b.tokens.forEach((t) => base.add(t.name));
      continue;
    }
    for (const theme of b.themes) {
      const set = perTheme.get(theme) ?? new Set<string>();
      b.tokens.forEach((t) => set.add(t.name));
      perTheme.set(theme, set);
    }
  }
  const rows = THEMES.filter((t) => t.dataTheme && perTheme.has(t.dataTheme)).map((t) => ({
    theme: t.name,
    id: t.id,
    "Tokens set": perTheme.get(t.dataTheme as string)?.size ?? 0,
  }));
  return { rows, baseTokens: base.size };
}

/* ---------- Sprint 7: chart types, benefits, OpenUI sample ---------- */

/** Package subpath entries (`./charts`, `./shell`, …) — read from package.json `exports`, not typed in. */
export function subpathEntries(exportsMap: Record<string, unknown> = pkg.exports as Record<string, unknown>): string[] {
  return Object.keys(exportsMap)
    .filter((k) => /^\.\/[a-z][a-z-]*$/.test(k) && k !== "./package.json")
    .map((k) => k.slice(1));
}

/** Runtime dependencies of the published package (used to show "no chart library" is true). */
export const RUNTIME_DEPENDENCIES = Object.keys((pkg as { dependencies?: Record<string, string> }).dependencies ?? {});

/** Chart component names exported by a charts module (`*Chart`, PascalCase) — e.g. `src/components/charts`. */
export function chartTypeNames(chartsModule: Record<string, unknown>): string[] {
  return Object.keys(chartsModule)
    .filter((k) => /^[A-Z]\w*Chart$/.test(k) && chartsModule[k] != null)
    .sort();
}

export interface Benefit {
  id: string;
  title: string;
  /** Headline figure (always computed). */
  value: number;
  /** Shown after the figure, e.g. "/ 5" or "chart types". */
  unit?: string;
  description: string;
  source: string;
}

export interface BenefitInputs {
  tokensCss: string;
  /** `Object.keys(openuiComponents).length` — passed in so this module does not load OpenUI. */
  openuiComponentCount: number;
  /** `chartTypeNames(charts)` for `src/components/charts`. */
  chartTypes: string[];
}

/** "Why teams use it" — each card's figure is derived from the repository. */
export function buildBenefits({ tokensCss, openuiComponentCount, chartTypes }: BenefitInputs): Benefit[] {
  const compliance = complianceSummary();
  const entries = subpathEntries();
  const chartLibs = RUNTIME_DEPENDENCIES.filter((d) => /chart|d3|recharts|echarts|plotly|nivo|victory/i.test(d));
  const benefits: Benefit[] = [
    {
      id: "openui",
      title: "AI-ready with OpenUI",
      value: openuiComponentCount,
      unit: "components",
      description: "Agents answer with real KPIs, tables, charts and alerts through ui-common-components/openui — same tokens, same themes.",
      source: "openuiComponents in src/openui/components.tsx",
    },
    {
      id: "wcag",
      title: "WCAG 2.2 AA, reviewed",
      value: compliance.passedAll,
      unit: `/ ${compliance.reviews} reviews`,
      description: "Every compliance review checks accessibility, security and responsiveness (A1–A10, B1–B7, C1–C7).",
      source: "_fleet/VERDICT-*.md (COMPLIANCE_REVIEWS)",
    },
    {
      id: "charts",
      title: "Native SVG charts",
      value: chartTypes.length,
      unit: "chart types",
      description: `${chartLibs.length === 0 ? "Zero chart-library dependencies" : `${chartLibs.length} chart dependencies`} — ${chartTypes.join(", ")}.`,
      source: "*Chart exports of src/components/charts/index.ts; dependencies in package.json",
    },
    {
      id: "themes",
      title: "Themes on tokens",
      value: THEMES.length,
      unit: "themes",
      description: `${countTokens(tokensCss)} CSS custom properties drive colour, spacing, radius and motion — switch with one data-theme attribute.`,
      source: "THEMES in src/portal/data.ts; tokens parsed from src/design-system/tokens.css",
    },
    {
      id: "entries",
      title: "Tree-shaken entries",
      value: entries.length,
      unit: "subpath entries",
      description: `Import only what a page needs: ${entries.map((e) => `ui-common-components${e}`).join(", ")}.`,
      source: "exports in package.json",
    },
  ];
  if (STATS.tests) {
    benefits.push({
      id: "tested",
      title: "Tested",
      value: STATS.tests.passed,
      unit: "tests",
      description: `${STATS.tests.files} Vitest files covering roles, keyboard, callbacks and a11y attributes.`,
      source: `${STATS.tests.command} (portal-stats.json, ${STATS.tests.runAt})`,
    });
  }
  return benefits;
}

/** Pie: shipped components per gallery category, largest first. */
export function componentShare() {
  return componentsByCategory()
    .map((r) => ({ name: r.category, value: r.Stable + r.New }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
}

/**
 * Donut: the largest `maxSlices - 1` categories plus one "Other" slice (kept last) for the rest,
 * so every slice can take a colour with ≥3:1 contrast against the surface. `includes` names the
 * categories behind each slice (for the data table and description).
 */
export function componentShareGrouped(maxSlices = 4, rows = componentShare()) {
  if (rows.length <= maxSlices) return rows.map((r) => ({ ...r, includes: r.name }));
  const keep = rows.slice(0, Math.max(1, maxSlices - 1));
  const rest = rows.slice(keep.length);
  return [
    ...keep.map((r) => ({ ...r, includes: r.name })),
    { name: "Other", value: rest.reduce((n, r) => n + r.value, 0), includes: rest.map((r) => r.name).join(", ") },
  ];
}

/** Radar: share of completed reviews that passed each dimension, first round vs final verdict (percent). */
export function complianceRates(reviews: ComplianceReview[] = COMPLIANCE_REVIEWS) {
  const n = reviews.length || 1;
  return complianceByDimension(reviews).map((r) => ({
    dimension: r.dimension,
    "First review %": Math.round((r["Passed first review"] / n) * 100),
    "Final review %": Math.round((r["Passed final review"] / n) * 100),
  }));
}

/** Stacked area: component modules per layer at each release. */
export function layerGrowth(stats: PortalStats = STATS) {
  return stats.growth.map((g) => ({
    version: `v${g.version}`,
    date: g.date,
    Atoms: g.components.atoms,
    Molecules: g.components.molecules,
    Charts: g.components.charts,
  }));
}

/**
 * Waterfall: public exports added per release. The first release is the starting bar, releases
 * that did not change the export count are left out (reported as `unchanged`), and a total bar
 * closes the chart (= current runtime exports).
 */
export function exportDeltas(stats: PortalStats = STATS) {
  const rows: { name: string; value: number | null; isTotal?: boolean; Exports: number | string }[] = [];
  const unchanged: string[] = [];
  stats.growth.forEach((g, i) => {
    const delta = i === 0 ? g.runtimeExports : g.runtimeExports - stats.growth[i - 1].runtimeExports;
    if (i > 0 && delta === 0) {
      unchanged.push(`v${g.version}`);
      return;
    }
    rows.push({ name: `v${g.version}`, value: delta, Exports: i === 0 ? delta : `${delta > 0 ? "+" : ""}${delta}` });
  });
  const last = stats.growth[stats.growth.length - 1];
  if (last) rows.push({ name: "Total", value: null, isTotal: true, Exports: last.runtimeExports });
  return { rows, unchanged, total: last?.runtimeExports ?? 0 };
}

/* ---------- OpenUI: component reference + example answers ---------- */

export interface OpenuiSpecLike {
  components: Record<string, { signature: string; description?: string }>;
  componentGroups?: { name: string; components: string[] }[];
}

export interface OpenuiComponentRow {
  name: string;
  group: string;
  description: string;
  /** Call signature as the model writes it; child unions are shortened to `Component[]`. */
  signature: string;
}

/**
 * One row per component in the library's prompt spec (`designSystemLibrary.toSpec()`), in group
 * order. Takes the spec as an argument so this module never imports OpenUI (zod + react-lang).
 */
export function openuiComponentRows(spec: OpenuiSpecLike): OpenuiComponentRow[] {
  const groupOf = new Map<string, string>();
  const order: string[] = [];
  for (const g of spec.componentGroups ?? []) {
    for (const c of g.components) {
      groupOf.set(c, g.name);
      order.push(c);
    }
  }
  for (const name of Object.keys(spec.components)) if (!order.includes(name)) order.push(name);
  return order
    .filter((name) => spec.components[name])
    .map((name) => ({
      name,
      group: groupOf.get(name) ?? "Other",
      description: spec.components[name].description ?? "",
      signature: spec.components[name].signature.replace(/\((?:[A-Z]\w*(?:\s*\|\s*)?)+\)\[\]/g, "Component[]"),
    }));
}

export interface OpenuiExample {
  id: string;
  label: string;
  /** What a user would ask the assistant to get this answer. */
  question: string;
  /** Components the answer uses, for the caption. */
  uses: string[];
  /** The agent's answer in OpenUI Lang. */
  answer: string;
}

/**
 * Example agent answers for the dashboard's OpenUI showcase — compact, chart-free answers (KPIs,
 * a table, status, cards, follow-ups) that together use every non-chart component. Every figure
 * comes from the repository (data.ts, portal-stats.json, COMPLIANCE_REVIEWS). Charts are shown
 * in the AI/OpenUI stories instead.
 */
export function buildOpenuiExamples(stats: PortalStats = STATS): OpenuiExample[] {
  const q = (s: string) => JSON.stringify(s);
  const j = (v: unknown) => JSON.stringify(v);
  const compliance = complianceSummary();
  const growth = growthSeries(stats);
  const first = growth[0];
  const last = growth[growth.length - 1];
  const exportsChange = first && last ? last["Public exports"] - first["Public exports"] : 0;
  const recent = RELEASES.slice(0, 4);
  const latest = RELEASES[0];
  const latestAdded = latest ? latest.changes.filter((c) => c.type === "added").length : 0;
  const testsNow = stats.tests?.passed;
  const passed = `${compliance.passedAll} of ${compliance.reviews} compliance reviews passed accessibility, security and responsiveness.`;

  const kpis = [
    "root = Stack([row, tag])",
    "row = Grid(2, [comp, exp, tests, themes])",
    `comp = StatCard("Components", ${q(String(COMPONENT_TOTAL))}, "", ${q(`+${NEW_TOTAL}`)}, "up", "new")`,
    `exp = StatCard("Public exports", ${q(String(last?.["Public exports"] ?? 0))}, "", ${q(`+${exportsChange}`)}, "up", ${q(`since ${first?.version ?? "first release"}`)})`,
    `tests = StatCard("Tests", ${q(testsNow != null ? testsNow.toLocaleString("en-US") : "—")}, "", "", "neutral", "", "all passing")`,
    `themes = StatCard("Themes", ${q(String(THEMES.length))}, "", "", "neutral", "", "light, dark and brand")`,
    `tag = Badge(${q(PRODUCT.standard)}, "success")`,
  ].join("\n");

  const table = [
    "root = Stack([card, more])",
    `card = Card([tbl, cur], "Recent releases", ${q(`${RELEASES.length} releases of ${PRODUCT.packageName}`)})`,
    `tbl = DataTable("Last ${recent.length} releases", ${j([
      { key: "version", header: "Version" },
      { key: "date", header: "Date" },
      { key: "added", header: "Added", align: "right" },
      { key: "fixed", header: "Fixed", align: "right" },
    ])}, ${j(
      recent.map((r) => ({
        version: `v${r.version}`,
        date: r.date,
        added: r.changes.filter((c) => c.type === "added").length,
        fixed: r.changes.filter((c) => c.type === "fixed").length,
      })),
    )})`,
    `cur = Badge(${q(`Current: v${latest?.version ?? PRODUCT.version}`)}, "primary")`,
    `more = ActionButton("Show the full changelog", "List every change in the last ${recent.length} releases")`,
  ].join("\n");

  const status = [
    "root = Stack([ok, warn, info])",
    `ok = Alert("success", ${q(passed)}, ${q(PRODUCT.standard)})`,
    `warn = Alert("warning", ${q(`${NEW_TOTAL} components are new — check their stories before adopting.`)}, "New components")`,
    `info = Alert("info", ${q(`${THEMES.length} themes ship with the library; switch them from the toolbar.`)})`,
  ].join("\n");

  const cards = [
    "root = Stack([grid])",
    "grid = Grid(2, [a11y, rel])",
    `a11y = Card([pass, aa], "Accessibility", "Compliance reviews")`,
    `pass = StatCard("Passed", ${q(`${compliance.passedAll} / ${compliance.reviews}`)})`,
    `aa = Badge(${q(PRODUCT.standard)}, "success")`,
    `rel = Card([ver, cur], "Latest release", ${q(latest?.date ?? "")})`,
    `ver = StatCard("Version", ${q(`v${latest?.version ?? PRODUCT.version}`)}, "", ${q(`+${latestAdded}`)}, "up", "added")`,
    `cur = Badge("Current", "primary")`,
  ].join("\n");

  const actions = [
    "root = Stack([info, row])",
    `info = Alert("info", "Pick a follow-up — the assistant answers with the matching components.", "What next?")`,
    "row = Grid(2, [a1, a2, a3, a4])",
    `a1 = ActionButton("New components", "List the new components with their stories", "primary")`,
    `a2 = ActionButton("Compare themes", "Compare token coverage across themes", "secondary")`,
    `a3 = ActionButton("Last review", "Summarise the last compliance review")`,
    `a4 = ActionButton("Release notes", "What changed in the latest release?")`,
  ].join("\n");

  return [
    { id: "kpis", label: "KPIs", question: "How big is the library today?", uses: ["Grid", "StatCard", "Badge"], answer: kpis },
    { id: "table", label: "Table", question: "What changed in the last releases?", uses: ["Card", "DataTable", "Badge", "ActionButton"], answer: table },
    { id: "status", label: "Status", question: "Is the library safe to adopt?", uses: ["Alert"], answer: status },
    { id: "cards", label: "Cards", question: "Give me the accessibility and release summary.", uses: ["Grid", "Card", "StatCard", "Badge"], answer: cards },
    { id: "actions", label: "Follow-ups", question: "What should I look at next?", uses: ["Alert", "Grid", "ActionButton"], answer: actions },
  ];
}
