import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { COMPLIANCE_REVIEWS, INVENTORY, RELEASES, THEMES } from "../data";
import {
  ALL_ITEMS,
  COMPONENT_TOTAL,
  RUNTIME_DEPENDENCIES,
  STATS,
  buildBenefits,
  buildKpis,
  buildOpenuiExamples,
  openuiComponentRows,
  chartTypeNames,
  complianceRates,
  componentShare,
  componentShareGrouped,
  exportDeltas,
  layerGrowth,
  subpathEntries,
  complianceByDimension,
  complianceSummary,
  componentsByCategory,
  countTokens,
  growthSeries,
  sumLayers,
  testsTimeline,
  themeCoverage,
} from "./dashboardData";
import { PREVIEWS } from "./previews";
import * as charts from "../../components/charts";

const ROOT = path.resolve(__dirname, "../../..");
/** Read from disk: vitest's `?raw` CSS import is empty (css processing is off), so no `?raw` here. */
const tokensCss = readFileSync(path.join(ROOT, "src/design-system/tokens.css"), "utf8");

function walk(dir: string, out: string[] = []): string[] {
  for (const n of readdirSync(dir)) {
    const p = path.join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

/** Every `title: "…"` of a Storybook meta / MDX `<Meta title="…">` in src. */
const STORY_TITLES = new Set(
  walk(path.join(ROOT, "src"))
    .filter((f) => /\.stories\.tsx$|\.mdx$/.test(f))
    .flatMap((f) => {
      const src = readFileSync(f, "utf8");
      return [...src.matchAll(/(?:^\s*title:\s*|<Meta title=)"([^"]+)"/gm)].map((m) => m[1]);
    }),
);

describe("dashboard KPIs — every figure comes from repository data", () => {
  const kpis = Object.fromEntries(buildKpis(tokensCss).map((k) => [k.id, k]));

  it("components = shipped INVENTORY rows (legacy aliases excluded)", () => {
    const expected = INVENTORY.flatMap((g) => g.items).filter((i) => i.status !== "legacy").length;
    expect(kpis.components.value).toBe(expected);
    expect(COMPONENT_TOTAL).toBe(expected);
  });

  it("hooks = runtime use* exports of the ui-common-hooks barrel", () => {
    const barrel = readFileSync(path.join(ROOT, "packages/ui-common-hooks/src/index.ts"), "utf8");
    const names = new Set([...barrel.matchAll(/\b(use[A-Z]\w*)\b/g)].map((m) => m[1]));
    expect(kpis.hooks.value).toBe(STATS.library.hooks);
    expect(STATS.library.hooks).toBe(names.size);
  });

  it("themes, releases and tokens match their sources", () => {
    expect(kpis.themes.value).toBe(THEMES.length);
    expect(kpis.releases.value).toBe(RELEASES.length);
    const names = new Set([...tokensCss.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(?:^|[\s{;])(--[\w-]+)\s*:/g)].map((m) => m[1]));
    expect(kpis.tokens.value).toBe(countTokens(tokensCss));
    expect(kpis.tokens.value).toBe(names.size);
    expect(names.size).toBeGreaterThan(200);
  });

  it("tests tile reads the generated vitest totals (omitted when the JSON has none)", () => {
    if (STATS.tests) {
      expect(kpis.tests.value).toBe(STATS.tests.passed);
      expect(STATS.tests.total).toBeGreaterThanOrEqual(STATS.tests.passed);
    } else {
      expect(kpis.tests).toBeUndefined();
    }
  });

  it("WCAG tile = reviews whose final verdict passed all three dimensions", () => {
    expect(kpis.wcag.value).toBe(8);
    expect(kpis.wcag.suffix).toBe(`/ ${COMPLIANCE_REVIEWS.length}`);
    expect(complianceSummary().rounds).toBe(COMPLIANCE_REVIEWS.reduce((n, r) => n + r.rounds, 0));
  });

  it("every KPI names its source", () => {
    for (const k of Object.values(kpis)) expect(k.source.length).toBeGreaterThan(5);
  });
});

describe("generated portal-stats.json matches the working tree", () => {
  it("component folders per layer", () => {
    const count = (layer: string) =>
      readdirSync(path.join(ROOT, "src/components", layer)).filter((n) => {
        const p = path.join(ROOT, "src/components", layer, n);
        return statSync(p).isDirectory() && readdirSync(p).length > 0;
      }).length;
    expect(STATS.library.components.atoms).toBe(count("atoms"));
    expect(STATS.library.components.molecules).toBe(count("molecules"));
  });

  it("growth is ordered oldest → newest and ends at the current package version", () => {
    const pkg = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8"));
    expect(STATS.growth.length).toBeGreaterThan(1);
    expect(STATS.growth[STATS.growth.length - 1].version).toBe(pkg.version);
    const dates = STATS.growth.map((g) => g.date);
    expect([...dates].sort()).toEqual(dates);
    expect(growthSeries().map((r) => r["Component modules"])).toEqual(STATS.growth.map((g) => sumLayers(g.components)));
  });

  it("has a props entry for every inventory item that names one", () => {
    const missing = ALL_ITEMS.filter((i) => i.props && !STATS.props[i.props]).map((i) => i.props);
    expect(missing).toEqual([]);
  });
});

describe("chart data", () => {
  it("components by category sums to the KPI", () => {
    const rows = componentsByCategory();
    expect(rows).toHaveLength(INVENTORY.length);
    expect(rows.reduce((n, r) => n + r.Stable + r.New, 0)).toBe(COMPONENT_TOTAL);
  });

  it("compliance by dimension counts first-round and final passes", () => {
    const rows = complianceByDimension();
    expect(rows.map((r) => r.dimension)).toEqual(["Accessibility", "Security", "Responsiveness"]);
    expect(rows.map((r) => r["Passed final review"])).toEqual([8, 8, 8]);
    expect(rows.map((r) => r["Passed first review"])).toEqual([0, 6, 6]);
  });

  it("test timeline is monotonic and cites a verdict line per gate", () => {
    const rows = testsTimeline();
    const values = rows.map((r) => r.Tests);
    expect([...values].sort((a, b) => a - b)).toEqual(values);
    for (const r of rows.slice(0, COMPLIANCE_REVIEWS.length)) expect(r.source).toMatch(/^_fleet\/VERDICT-[\w-]+\.md:\d+$/);
  });

  it("theme coverage lists the 10 non-base themes with their own blocks", () => {
    const { rows, baseTokens } = themeCoverage(tokensCss);
    expect(rows.map((r) => r.id).sort()).toEqual(
      ["atlas-dark", "atlas-light", "blue-mist", "custom", "dark", "green", "green-mist", "infinia-dark", "infinia-light", "mist"].sort(),
    );
    expect(baseTokens).toBeGreaterThan(100);
    for (const r of rows) expect(r["Tokens set"]).toBeGreaterThan(0);
  });
});

describe("gallery inventory is complete and linked", () => {
  it("every inventory story title exists", () => {
    const missing = ALL_ITEMS.filter((i) => i.story && !STORY_TITLES.has(i.story)).map((i) => i.story);
    expect(missing).toEqual([]);
  });

  it("every Atoms / Molecules component story is in the gallery", () => {
    const linked = new Set(ALL_ITEMS.map((i) => i.story));
    const notComponents = new Set([
      "Design System/Molecules/Stepper · Icons",
      "Design System/Molecules/Feedback states/Real-world usage",
      "Design System/Molecules/FeedbackStates", // overview page of the Feedback states family
    ]);
    const orphans = [...STORY_TITLES].filter(
      (t) => /^Design System\/(Atoms|Molecules)\//.test(t) && !linked.has(t) && !notComponents.has(t),
    );
    expect(orphans).toEqual([]);
  });

  it("every item has a preview", () => {
    expect(ALL_ITEMS.filter((i) => !PREVIEWS[i.name]).map((i) => i.name)).toEqual([]);
  });

  it("uses canonical export names (no TextInput / Avatar / Tooltip-as-ToolTip renames)", () => {
    const names = ALL_ITEMS.map((i) => i.name);
    expect(names).not.toContain("TextInput");
    expect(names).not.toContain("Avatar");
    expect(names).toContain("Avtar");
    expect(names).toContain("Input");
  });
});

describe("Sprint 7 — benefits and extra chart data come from the repository", () => {
  const pkg = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const chartsIndex = readFileSync(path.join(ROOT, "src/components/charts/index.ts"), "utf8");
  const chartTypes = chartTypeNames(charts as unknown as Record<string, unknown>);

  it("chart types = the *Chart default exports of src/components/charts/index.ts (9)", () => {
    const declared = [...chartsIndex.matchAll(/export \{ default as (\w+Chart)\b/g)].map((m) => m[1]).sort();
    expect(chartTypes).toEqual(declared);
    expect(chartTypes).toHaveLength(9);
  });

  it("subpath entries = package.json exports without a file extension", () => {
    expect(subpathEntries()).toEqual(["/charts", "/shell", "/table", "/openui"]);
    expect(subpathEntries(pkg.exports)).toEqual(subpathEntries());
  });

  it("runtime dependencies are read from package.json and include no chart library", () => {
    expect(RUNTIME_DEPENDENCIES).toEqual(Object.keys(pkg.dependencies ?? {}));
    expect(RUNTIME_DEPENDENCIES.filter((d) => /chart|d3|recharts|echarts|plotly|nivo|victory/i.test(d))).toEqual([]);
  });

  it("benefit figures match their sources (OpenUI count is passed in, never typed)", () => {
    const b = Object.fromEntries(buildBenefits({ tokensCss, openuiComponentCount: 7, chartTypes }).map((x) => [x.id, x]));
    expect(b.openui.value).toBe(7);
    expect(b.wcag.value).toBe(complianceSummary().passedAll);
    expect(b.wcag.unit).toBe(`/ ${COMPLIANCE_REVIEWS.length} reviews`);
    expect(b.charts.value).toBe(9);
    expect(b.charts.description).toMatch(/^Zero chart-library dependencies/);
    expect(b.themes.value).toBe(THEMES.length);
    expect(b.themes.description).toContain(String(countTokens(tokensCss)));
    expect(b.entries.value).toBe(4);
    if (STATS.tests) expect(b.tested.value).toBe(STATS.tests.passed);
    for (const x of Object.values(b)) expect(x.source.length).toBeGreaterThan(5);
  });

  it("component share sums to the KPI and is sorted largest first", () => {
    const rows = componentShare();
    expect(rows.reduce((n, r) => n + r.value, 0)).toBe(COMPONENT_TOTAL);
    expect([...rows].sort((a, b) => b.value - a.value)).toEqual(rows);
  });

  it("grouped component share: ≤4 slices, Other last, totals preserved, members named", () => {
    const all = componentShare();
    const rows = componentShareGrouped();
    expect(rows.length).toBeLessThanOrEqual(4);
    expect(rows.reduce((n, r) => n + r.value, 0)).toBe(COMPONENT_TOTAL);
    if (all.length > 4) {
      expect(rows[3].name).toBe("Other");
      expect(rows[3].includes.split(", ")).toEqual(all.slice(3).map((r) => r.name));
      expect(rows.slice(0, 3).map((r) => r.name)).toEqual(all.slice(0, 3).map((r) => r.name));
    }
    // Few categories: nothing is grouped.
    const few = componentShareGrouped(4, all.slice(0, 2));
    expect(few.map((r) => r.name)).toEqual(all.slice(0, 2).map((r) => r.name));
  });

  it("compliance rates are percentages of completed reviews", () => {
    const rows = complianceRates();
    const n = COMPLIANCE_REVIEWS.length;
    expect(rows.map((r) => r.dimension)).toEqual(["Accessibility", "Security", "Responsiveness"]);
    expect(rows.map((r) => r["Final review %"])).toEqual([8, 8, 8].map((v) => Math.round((v / n) * 100)));
    expect(rows.map((r) => r["First review %"])).toEqual([0, 6, 6].map((v) => Math.round((v / n) * 100)));
  });

  it("layer growth mirrors the generated growth rows", () => {
    const rows = layerGrowth();
    expect(rows).toHaveLength(STATS.growth.length);
    rows.forEach((r, i) => expect(r.Atoms + r.Molecules + r.Charts).toBe(sumLayers(STATS.growth[i].components)));
  });

  it("export deltas add up to today's runtime exports and drop unchanged releases", () => {
    const { rows, unchanged, total } = exportDeltas();
    const last = STATS.growth[STATS.growth.length - 1];
    expect(total).toBe(last.runtimeExports);
    expect(rows[rows.length - 1]).toMatchObject({ name: "Total", isTotal: true, value: null });
    const sum = rows.slice(0, -1).reduce((n, r) => n + (r.value ?? 0), 0);
    expect(sum).toBe(total);
    expect(rows.slice(1, -1).every((r) => r.value !== 0)).toBe(true);
    expect(unchanged.length + rows.length - 1).toBe(STATS.growth.length);
  });

  it("export deltas on a synthetic history (increase, no change, decrease)", () => {
    const g = (version: string, runtimeExports: number) => ({ version, date: "2026-01-01", commit: "x", components: { atoms: 0, molecules: 0, charts: 0 }, runtimeExports });
    const stats = { ...STATS, growth: [g("1", 10), g("2", 15), g("3", 15), g("4", 12)] };
    const { rows, unchanged, total } = exportDeltas(stats);
    expect(rows.map((r) => [r.name, r.value])).toEqual([["v1", 10], ["v2", 5], ["v4", -3], ["Total", null]]);
    expect(rows.map((r) => r.Exports)).toEqual([10, "+5", "-3", 12]);
    expect(unchanged).toEqual(["v3"]);
    expect(total).toBe(12);
  });

  it("OpenUI examples: chart-free, cover every non-chart component, figures come from the repo", () => {
    const examples = buildOpenuiExamples();
    expect(examples.length).toBeGreaterThanOrEqual(4);
    const used = new Set(examples.flatMap((ex) => [...ex.answer.matchAll(/=\s*([A-Z]\w*)\(/g)].map((m) => m[1])));
    for (const name of ["Stack", "Grid", "Card", "StatCard", "DataTable", "Alert", "Badge", "ActionButton"]) expect(used).toContain(name);
    for (const name of used) expect(name).not.toMatch(/Chart$/);
    for (const ex of examples) {
      expect(ex.answer.startsWith("root = Stack(")).toBe(true);
      const inAnswer = new Set([...ex.answer.matchAll(/=\s*([A-Z]\w*)\(/g)].map((m) => m[1]));
      for (const u of ex.uses) expect(inAnswer).toContain(u);
      expect(ex.answer).not.toMatch(/<|>/);
    }
    const all = examples.map((e) => e.answer).join("\n");
    expect(all).toContain(`"${COMPONENT_TOTAL}"`);
    expect(all).toContain(`v${RELEASES[0].version}`);
  });

  it("openuiComponentRows: group order, shortened child unions, ungrouped names kept", () => {
    const rows = openuiComponentRows({
      components: {
        Extra: { signature: "Extra(a: string)" },
        Stack: { signature: "Stack(children: (StatCard | Card | Grid)[])", description: "Root" },
        StatCard: { signature: "StatCard(label: string, value: string)", description: "KPI" },
      },
      componentGroups: [
        { name: "Layout", components: ["Stack"] },
        { name: "Figures", components: ["StatCard", "Missing"] },
      ],
    });
    expect(rows.map((r) => [r.name, r.group])).toEqual([["Stack", "Layout"], ["StatCard", "Figures"], ["Extra", "Other"]]);
    expect(rows[0].signature).toBe("Stack(children: Component[])");
    expect(rows[1].signature).toBe("StatCard(label: string, value: string)");
  });
});
