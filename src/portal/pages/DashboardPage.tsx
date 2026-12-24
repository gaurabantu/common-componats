import React, { useCallback, useMemo, useRef, useState } from "react";
import Badge from "../../components/atoms/Badge";
import Button from "../../components/atoms/Button";
import IconBox from "../../components/atoms/IconBox";
import StatCard from "../../components/molecules/StatCard";
import CodeBlock from "../../components/molecules/CodeBlock";
import * as charts from "../../components/charts";
import { AreaChart, BarChart, LineChart, PieChart, RadarChart, WaterfallChart } from "../../components/charts";
import { Renderer, type ActionEvent } from "@openuidev/react-lang";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/molecules/Tabs";
import { designSystemLibrary } from "../../entries/openui";
import { openuiComponents } from "../../openui/components";
import { COMPLIANCE_REVIEWS, INVENTORY, PRODUCT, RELEASES, THEMES } from "../data";
import {
  IconAccessibility,
  IconBell,
  IconTable,
  IconLayout,
  IconArrowRight,
  IconBook,
  IconChart,
  IconCheckCircle,
  IconGit,
  IconHook,
  IconLayers,
  IconPackage,
  IconPalette,
  IconShield,
  IconSparkle,
  IconSwatch,
  IconTag,
} from "../icons";
import { portalLinkProps } from "../navigation";
import { TOKENS_CSS, useThemeKey } from "../tokens/useTokens";
import { PortalPage, SectionHeading } from "../components/Portal";
import { ChartFigure } from "../components/ChartFigure";
import {
  STATS,
  buildBenefits,
  buildKpis,
  COMPONENT_TOTAL,
  buildOpenuiExamples,
  openuiComponentRows,
  chartTypeNames,
  complianceByDimension,
  complianceRates,
  componentShareGrouped,
  componentsByCategory,
  exportDeltas,
  growthSeries,
  layerGrowth,
  testsTimeline,
  themeCoverage,
  type Benefit,
  type Kpi,
} from "../components/dashboardData";
import { CountUp, Reveal, useHeroIntro } from "../components/motion";

const KPI_ICON: Record<string, { icon: React.ReactNode; tone?: "neutral" | "strong" | "success" | "info" }> = {
  components: { icon: <IconPackage />, tone: "strong" },
  hooks: { icon: <IconHook /> },
  themes: { icon: <IconPalette /> },
  tokens: { icon: <IconSwatch /> },
  tests: { icon: <IconCheckCircle />, tone: "success" },
  releases: { icon: <IconTag /> },
  wcag: { icon: <IconAccessibility />, tone: "success" },
};

const SERIES_COLORS = ["var(--pt-chart-1)", "var(--pt-chart-2)", "var(--pt-chart-3)"];
/** Donut slices: the three series hues deepened to ≥3:1 on the surface + "Other" (portal.css --pt-pie-*). */
const SLICE_COLORS = ["var(--pt-pie-1)", "var(--pt-pie-2)", "var(--pt-pie-3)", "var(--pt-pie-other)"];

const BENEFIT_ICON: Record<string, { icon: React.ReactNode; tone: "neutral" | "strong" | "success" | "info" | "primary" }> = {
  openui: { icon: <IconSparkle />, tone: "info" },
  wcag: { icon: <IconAccessibility />, tone: "success" },
  charts: { icon: <IconChart />, tone: "primary" },
  themes: { icon: <IconPalette />, tone: "neutral" },
  entries: { icon: <IconLayers />, tone: "neutral" },
  tested: { icon: <IconCheckCircle />, tone: "success" },
};

/** How the integration works, one line of code per step (mirrors src/entries/openui.ts docs). */
const OPENUI_STEPS = [
  { title: "Give the agent the library", text: "Generated locally on your server — no OpenUI Cloud.", code: "designSystemLibrary.prompt()" },
  { title: "The agent answers in OpenUI Lang", text: "Compact, streamable calls to your components.", code: `StatCard("Components", "${COMPONENT_TOTAL}")` },
  { title: "Render it in your app", text: "Real components, your tokens, streaming-ready.", code: "<Renderer library={designSystemLibrary} response={answer} />" },
] as const;

/** Dashboard-facing copy for each OpenUI group (the spec's own text is written for the model). */
const OPENUI_GROUP_META: Record<string, { icon: React.ReactNode; tone: "neutral" | "strong" | "success" | "info"; blurb: string }> = {
  Layout: { icon: <IconLayout />, tone: "neutral", blurb: "Arrange the answer" },
  Figures: { icon: <IconTable />, tone: "info", blurb: "Numbers and records" },
  Charts: { icon: <IconChart />, tone: "strong", blurb: "Trends and comparisons" },
  "Status & actions": { icon: <IconBell />, tone: "success", blurb: "Tell and guide the user" },
};

/** One plain-language line per component for the dashboard; falls back to the spec's first sentence. */
const OPENUI_FRIENDLY: Record<string, string> = {
  Stack: "Stacks the answer top to bottom",
  Grid: "Places items side by side",
  Card: "Groups related content under a title",
  StatCard: "A headline number with its trend",
  DataTable: "Rows and columns of records",
  BarChart: "Compare values across categories",
  LineChart: "Show a trend over time",
  PieChart: "Show parts of a whole",
  AreaChart: "Show volume building up over time",
  RadarChart: "Compare across several dimensions",
  WaterfallChart: "Explain how a total was reached",
  ScatterChart: "Show how two measures relate",
  Alert: "Success, warning or error messages",
  Badge: "A short status label",
  ActionButton: "Suggests the user's next question",
};

const splitName = (name: string) => name.replace(/([a-z])([A-Z])/g, "$1 $2");
const firstSentence = (text: string) => text.split(/(?<=\.)\s|:\s/)[0].replace(/\.$/, "");
const DARK = new Set(["dark", "infinia-dark", "atlas-dark"]);

const CHANGE_LABEL = { added: "Added", changed: "Changed", fixed: "Fixed", docs: "Docs" } as const;

function KpiTile({ kpi }: { kpi: Kpi }) {
  const meta = KPI_ICON[kpi.id] ?? { icon: <IconSparkle /> };
  return (
    <div data-reveal-item className="pt-kpi" title={`Source: ${kpi.source}`}>
      <StatCard
        size="sm"
        label={kpi.label}
        value={<CountUp value={kpi.value} />}
        unit={kpi.suffix}
        icon={meta.icon}
        iconTone={meta.tone ?? "neutral"}
        description={kpi.description}
      />
    </div>
  );
}

function BenefitCard({ benefit }: { benefit: Benefit }) {
  const meta = BENEFIT_ICON[benefit.id] ?? { icon: <IconSparkle />, tone: "neutral" as const };
  const titleId = `pt-benefit-${benefit.id}`;
  return (
    <li data-reveal-item className="pt-benefit">
      <div className="pt-benefit__head">
        <IconBox size="md" tone={meta.tone}>
          {meta.icon}
        </IconBox>
        <h3 id={titleId} className="pt-benefit__title">
          {benefit.title}
        </h3>
      </div>
      <p className="pt-benefit__figure">
        <CountUp value={benefit.value} />
        {benefit.unit ? <span className="pt-benefit__unit"> {benefit.unit}</span> : null}
      </p>
      <p className="pt-benefit__desc">{benefit.description}</p>
      <p className="pt-small pt-muted pt-benefit__source">Source: {benefit.source}</p>
    </li>
  );
}

export function DashboardPage() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroIntro(heroRef);
  const themeKey = useThemeKey();
  const chartTheme = DARK.has(themeKey) ? "dark" : "light";

  const kpis = useMemo(() => buildKpis(TOKENS_CSS), []);
  const byCategory = useMemo(componentsByCategory, []);
  const growth = useMemo(() => growthSeries(), []);
  const compliance = useMemo(() => complianceByDimension(), []);
  const tests = useMemo(() => testsTimeline(), []);
  const coverage = useMemo(() => themeCoverage(TOKENS_CSS), []);
  const chartTypes = useMemo(() => chartTypeNames(charts as unknown as Record<string, unknown>), []);
  const benefits = useMemo(
    () => buildBenefits({ tokensCss: TOKENS_CSS, openuiComponentCount: Object.keys(openuiComponents).length, chartTypes }),
    [chartTypes],
  );
  const openuiExamples = useMemo(() => buildOpenuiExamples(), []);
  const openuiRows = useMemo(() => openuiComponentRows(designSystemLibrary.toSpec()), []);
  const openuiGroups = useMemo(() => {
    const groups: { name: string; rows: typeof openuiRows }[] = [];
    for (const r of openuiRows) {
      const g = groups.find((x) => x.name === r.group);
      if (g) g.rows.push(r);
      else groups.push({ name: r.group, rows: [r] });
    }
    return groups;
  }, [openuiRows]);
  const [exampleId, setExampleId] = useState("kpis");
  const [lastAction, setLastAction] = useState<string | null>(null);
  const handleOpenuiAction = useCallback((event: ActionEvent) => {
    setLastAction(event.humanFriendlyMessage || JSON.stringify(event.params));
  }, []);
  const share = useMemo(() => componentShareGrouped(SLICE_COLORS.length), []);
  const shareOther = share.find((r) => r.name === "Other");
  const rates = useMemo(() => complianceRates(), []);
  const layers = useMemo(() => layerGrowth(), []);
  const deltas = useMemo(() => exportDeltas(), []);
  const latest = RELEASES[0];
  const whatsNew = INVENTORY.flatMap((g) => g.items.filter((i) => i.status === "new" && i.story).map((i) => ({ ...i, group: g.title }))).slice(0, 6);
  const firstGrowth = growth[0];
  const lastGrowth = growth[growth.length - 1];

  return (
    <PortalPage section="Overview" title="Dashboard" bare>
      {/* Hero */}
      <section ref={heroRef} className="pt-dash-hero" aria-labelledby="pt-dash-title">
        <span data-hero-item className="pt-eyebrow">
          Overview / Dashboard
        </span>
        <h2 id="pt-dash-title" data-hero-item className="pt-dash-hero__title">
          {PRODUCT.name}
        </h2>
        <p data-hero-item className="pt-dash-hero__lead">
          The state of the library at a glance — components, tokens, tests, releases and compliance, all read from the repository.
        </p>
        <ul data-hero-item className="pt-chips" aria-label="Library facts">
          <li>v{PRODUCT.version}</li>
          <li>tokens {PRODUCT.tokensVersion}</li>
          <li>{PRODUCT.standard}</li>
          <li>{THEMES.length} themes</li>
          <li>React 18+ · TypeScript</li>
        </ul>
        <div data-hero-item className="pt-dash-hero__ctas">
          <Button size="lg" icon={<IconArrowRight />} iconPosition="right" {...portalLinkProps("Overview/Components")}>
            Browse components
          </Button>
          <Button size="lg" variant="outlinePrimary" icon={<IconBook />} {...portalLinkProps("Overview/Getting Started")}>
            Get started
          </Button>
        </div>
      </section>

      {/* KPIs */}
      <Reveal as="section" stagger aria-label="Key figures" className="pt-grid pt-grid--kpi pt-dash-kpis">
        {kpis.map((k) => (
          <KpiTile key={k.id} kpi={k} />
        ))}
      </Reveal>
      <p className="pt-small pt-muted pt-dash-note">
        Figures are computed from <code className="pt-inline-code">src/portal/data.ts</code>, <code className="pt-inline-code">tokens.css</code> and{" "}
        <code className="pt-inline-code">portal-stats.json</code> (generated {STATS.generatedAt}). Hover a tile for its source.
      </p>

      {/* Benefits */}
      <section aria-labelledby="pt-dash-benefits" className="pt-stack">
        <div className="pt-section-heading">
          <div>
            <h2 id="pt-dash-benefits">Why teams use it</h2>
            <p>Each benefit is backed by a figure read from the repository.</p>
          </div>
        </div>
        <Reveal as="ul" stagger className="pt-benefits" aria-label="Benefits">
          {benefits.map((b) => (
            <BenefitCard key={b.id} benefit={b} />
          ))}
        </Reveal>
      </section>

      {/* OpenUI showcase */}
      <Reveal as="section" aria-labelledby="pt-dash-openui" className="pt-panel pt-openui">
        <div className="pt-openui__head">
          <IconBox size="md" tone="info">
            <IconSparkle />
          </IconBox>
          <div className="pt-openui__intro">
            <h2 id="pt-dash-openui">AI-ready with OpenUI</h2>
            <p>
              Your AI assistant answers with real design-system components — KPI cards, tables, alerts and follow-up buttons — instead of plain
              text. Themed by the same tokens as the rest of your app.
            </p>
          </div>
          <div className="pt-openui__head-actions">
            <Badge tone="outline" size="sm">
              {openuiRows.length} components
            </Badge>
            <Button size="lg" icon={<IconArrowRight />} iconPosition="right" {...portalLinkProps("AI/OpenUI", "component")}>
              Open the AI/OpenUI stories
            </Button>
          </div>
        </div>

        <ol className="pt-openui__steps" aria-label="How it works">
          {OPENUI_STEPS.map((step, i) => (
            <li key={step.title} className="pt-openui__step">
              <span className="pt-openui__step-num" aria-hidden="true">
                {i + 1}
              </span>
              <div className="pt-openui__step-body">
                <strong>{step.title}</strong>
                <span className="pt-small pt-muted">{step.text}</span>
                <code className="pt-openui__step-code">{step.code}</code>
              </div>
            </li>
          ))}
        </ol>

        <div className="pt-openui__playground">
          <Tabs value={exampleId} onValueChange={(v) => { setExampleId(v); setLastAction(null); }} variant="minimal" listLayout="wrap" contentAnimation="none" size="sm">
            <div className="pt-openui__bar">
              <span className="pt-small pt-muted">Try an example</span>
              <TabsList ariaLabel="OpenUI example answers">
                {openuiExamples.map((ex) => (
                  <TabsTrigger key={ex.id} value={ex.id}>
                    {ex.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {openuiExamples.map((ex) => (
              <TabsContent key={ex.id} value={ex.id} className="pt-openui__example">
                <p className="pt-openui__ask">
                  <span className="pt-muted">User asks</span> &ldquo;{ex.question}&rdquo;
                </p>
                <div className="pt-openui__panes">
                  <div className="pt-openui__pane pt-openui__pane--code">
                    <span className="pt-openui__pane-label">Agent writes (OpenUI Lang)</span>
                    <CodeBlock code={ex.answer} language="openui" wrap showCopy={false} />
                  </div>
                  <div className="pt-openui__pane">
                    <span className="pt-openui__pane-label">User sees</span>
                    <div className="pt-openui__live" role="region" aria-label={`Agent answer: ${ex.label}`}>
                      <Renderer library={designSystemLibrary} response={ex.answer} onAction={handleOpenuiAction} />
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
          <p className="pt-small pt-muted pt-openui__status" role="status" aria-live="polite">
            {lastAction ? <>ActionButton sent back: &ldquo;{lastAction}&rdquo; — your app passes this to the agent as the next request.</> : null}
          </p>
        </div>

        <div className="pt-openui__ref">
          <div className="pt-openui__ref-head">
            <h3 id="pt-openui-ref-title">What the AI can build with</h3>
            <p className="pt-small pt-muted">
              {openuiRows.length} design-system components in {openuiGroups.length} groups — the assistant picks the right one for each answer.
            </p>
          </div>
          <ul className="pt-openui__groups" aria-labelledby="pt-openui-ref-title">
            {openuiGroups.map((g) => {
              const meta = OPENUI_GROUP_META[g.name] ?? { icon: <IconSparkle />, tone: "neutral" as const, blurb: "" };
              return (
                <li key={g.name} className={g.rows.length > 4 ? "pt-openui__group pt-openui__group--wide" : "pt-openui__group"}>
                  <div className="pt-openui__group-head">
                    <IconBox size="sm" tone={meta.tone}>
                      {meta.icon}
                    </IconBox>
                    <div>
                      <h4>{g.name}</h4>
                      <span className="pt-small pt-muted">{meta.blurb}</span>
                    </div>
                    <span className="pt-openui__group-count">
                      {g.rows.length}
                      <span className="pt-sr-only"> components</span>
                    </span>
                  </div>
                  <ul className="pt-openui__comp-list">
                    {g.rows.map((r) => (
                      <li key={r.name}>
                        <strong>{splitName(r.name)}</strong>
                        <span className="pt-small pt-muted">{OPENUI_FRIENDLY[r.name] ?? firstSentence(r.description)}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>

          <details className="pt-openui__dev">
            <summary>Developer reference — call signatures</summary>
            <p className="pt-small pt-muted">
              From <code className="pt-inline-code">designSystemLibrary.toSpec()</code>: what the agent reads in its system prompt. Arguments are
              positional; <code className="pt-inline-code">?</code> marks optional ones.
            </p>
            <div className="pt-openui__table" role="region" aria-label="OpenUI call signatures" tabIndex={0}>
              <table>
                <caption className="pt-sr-only">OpenUI components and their call signatures</caption>
                <thead>
                  <tr>
                    <th scope="col">Component</th>
                    <th scope="col">Signature (OpenUI Lang)</th>
                  </tr>
                </thead>
                <tbody>
                  {openuiRows.map((r) => (
                    <tr key={r.name}>
                      <th scope="row">
                        <code className="pt-inline-code">{r.name}</code>
                      </th>
                      <td>
                        <code className="pt-openui__sig">{r.signature}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </Reveal>

      {/* Charts */}
      <SectionHeading title="Library health" description="Native-SVG charts from ui-common-components/charts, coloured with tokens." />
      <Reveal stagger className="pt-chart-grid">
        <div data-reveal-item>
          <ChartFigure
            title="Components by category"
            description="Shipped components per gallery category, split into stable and new."
            source="Source: INVENTORY in src/portal/data.ts (legacy aliases excluded)."
            table={{
              columns: [
                { key: "category", label: "Category" },
                { key: "Stable", label: "Stable", numeric: true },
                { key: "New", label: "New", numeric: true },
              ],
              rows: byCategory,
            }}
          >
            {(width) => (
              <BarChart
                width={width}
                height={260}
                data={byCategory}
                xAxisKey="category"
                series={[
                  { dataKey: "Stable", name: "Stable" },
                  { dataKey: "New", name: "New" },
                ]}
                colors={SERIES_COLORS}
                stacked
                theme={chartTheme}
                showYAxis
                yTickCount={4}
                xTickInterval={width < 480 ? "auto" : 0}
                xTickFormatter={(v) => {
                  const word = String(v).split(" ")[0];
                  return word === "Application" ? "App" : word;
                }}
                barSize={20}
              />
            )}
          </ChartFigure>
        </div>
        <div data-reveal-item>
          <ChartFigure
            title="Library growth across releases"
            description={
              firstGrowth && lastGrowth
                ? `Component modules grew from ${firstGrowth["Component modules"]} (${firstGrowth.version}) to ${lastGrowth["Component modules"]} (${lastGrowth.version}); public exports from ${firstGrowth["Public exports"]} to ${lastGrowth["Public exports"]}.`
                : "Component modules and public exports per release."
            }
            source="Source: git — last commit of each package.json version (current version: working tree); folders in src/components and runtime exports of src/index.tsx (portal-stats.json)."
            table={{
              columns: [
                { key: "version", label: "Release" },
                { key: "date", label: "Date" },
                { key: "Component modules", label: "Component modules", numeric: true },
                { key: "Public exports", label: "Public exports", numeric: true },
              ],
              rows: growth,
            }}
          >
            {(width) => (
              <LineChart
                width={width}
                height={260}
                data={growth}
                xAxisKey="version"
                series={[
                  { dataKey: "Public exports", name: "Public exports" },
                  { dataKey: "Component modules", name: "Component modules" },
                ]}
                colors={SERIES_COLORS}
                theme={chartTheme}
                curve="linear"
                showYAxis
                yTickCount={4}
              />
            )}
          </ChartFigure>
        </div>
        <div data-reveal-item>
          <ChartFigure
            title="Compliance by dimension"
            description={`Reviews that passed each dimension in the first round and in the final verdict (${COMPLIANCE_REVIEWS.length} completed reviews).`}
            source={`Source: ${COMPLIANCE_REVIEWS.map((r) => r.file.replace("_fleet/", "")).join(", ")} in _fleet/, summarised in COMPLIANCE_REVIEWS (lines cited and tested).`}
            table={{
              columns: [
                { key: "dimension", label: "Dimension" },
                { key: "checklist", label: "Checklist" },
                { key: "Passed first review", label: "Passed first review", numeric: true },
                { key: "Passed final review", label: "Passed final review", numeric: true },
              ],
              rows: compliance,
            }}
          >
            {(width) => (
              <BarChart
                width={width}
                height={260}
                data={compliance}
                xAxisKey="dimension"
                series={[
                  { dataKey: "Passed first review", name: "Passed first review" },
                  { dataKey: "Passed final review", name: "Passed final review" },
                ]}
                colors={[SERIES_COLORS[1], SERIES_COLORS[0]]}
                theme={chartTheme}
                showYAxis
                yTickCount={COMPLIANCE_REVIEWS.length}
                barSize={26}
              />
            )}
          </ChartFigure>
        </div>
        <div data-reveal-item>
          <ChartFigure
            title="Theme coverage"
            description={`Tokens each theme sets in its own tokens.css block; Classic and Blue are the base palette (${coverage.baseTokens} tokens).`}
            source="Source: src/design-system/tokens.css, parsed at runtime."
            table={{
              columns: [
                { key: "theme", label: "Theme" },
                { key: "Tokens set", label: "Tokens set", numeric: true },
              ],
              rows: coverage.rows,
            }}
          >
            {(width) => (
              <BarChart
                width={width}
                height={260}
                data={coverage.rows}
                xAxisKey="theme"
                orientation="horizontal-bars"
                series={[{ dataKey: "Tokens set", name: "Tokens set" }]}
                colors={SERIES_COLORS}
                theme={chartTheme}
                showLegend={false}
                showYAxis
                yTickCount={4}
                barSize={14}
                margin={{ left: 96, right: 16, top: 8, bottom: 24 }}
              />
            )}
          </ChartFigure>
        </div>
        <div data-reveal-item className="pt-chart-grid__wide">
          <ChartFigure
            title="Automated tests at each compliance gate"
            description={`Vitest suite size when each review closed${STATS.tests ? `, and today (${STATS.tests.passed} passing in ${STATS.tests.files} files)` : ""}.`}
            source="Source: the npx vitest run totals recorded in each _fleet/VERDICT-*.md final round; today from portal-stats.json."
            height={220}
            table={{
              columns: [
                { key: "milestone", label: "Milestone" },
                { key: "Tests", label: "Tests", numeric: true },
                { key: "source", label: "Recorded in" },
              ],
              rows: tests,
            }}
          >
            {(width) => (
              <LineChart
                width={width}
                height={220}
                data={tests}
                xAxisKey="milestone"
                series={[{ dataKey: "Tests", name: "Tests" }]}
                colors={SERIES_COLORS}
                theme={chartTheme}
                showLegend={false}
                showYAxis
                yTickCount={4}
                curve="linear"
              />
            )}
          </ChartFigure>
        </div>
      </Reveal>

      {/* More chart types */}
      <SectionHeading
        title="Chart types"
        description={`All ${chartTypes.length} chart types ship in ui-common-components/charts — the same data, read four more ways.`}
      />
      <Reveal stagger className="pt-chart-grid">
        <div data-reveal-item>
          <ChartFigure
            title="Component share by category"
            description={`How the ${share.reduce((n, r) => n + r.value, 0)} shipped components split across gallery categories (donut).${shareOther ? ` The ${share.length - 1} largest categories are shown; the rest are grouped as Other (${shareOther.includes}).` : ""}`}
            source="Source: INVENTORY in src/portal/data.ts (legacy aliases excluded)."
            height={300}
            table={{
              columns: [
                { key: "name", label: "Slice" },
                { key: "includes", label: "Categories" },
                { key: "value", label: "Components", numeric: true },
              ],
              rows: share,
            }}
          >
            {(width) => (
              <PieChart
                width={width}
                height={300}
                data={share}
                innerRadius="55%"
                colors={SLICE_COLORS}
                stroke="var(--color-bg-surface)"
                strokeWidth={2}
                theme={chartTheme}
                minSize={Math.min(260, width)}
                legendPosition={width < 520 ? "bottom" : "right"}
                centerLabel={<span className="pt-pie-center">{share.reduce((n, r) => n + r.value, 0)}</span>}
              />
            )}
          </ChartFigure>
        </div>
        <div data-reveal-item>
          <ChartFigure
            title="Compliance pass rate by dimension"
            description={`Percent of the ${COMPLIANCE_REVIEWS.length} completed reviews passing each dimension, first round vs final verdict (radar).`}
            source="Source: COMPLIANCE_REVIEWS in src/portal/data.ts (from _fleet/VERDICT-*.md, lines cited and tested)."
            height={300}
            table={{
              columns: [
                { key: "dimension", label: "Dimension" },
                { key: "First review %", label: "First review %", numeric: true },
                { key: "Final review %", label: "Final review %", numeric: true },
              ],
              rows: rates,
            }}
          >
            {(width) => (
              <RadarChart
                width={width}
                height={300}
                data={rates}
                angleKey="dimension"
                series={[
                  { dataKey: "Final review %", name: "Final review %" },
                  { dataKey: "First review %", name: "First review %" },
                ]}
                colors={[SERIES_COLORS[0], SERIES_COLORS[1]]}
                radiusDomain={[0, 100]}
                radiusTickCount={5}
                theme={chartTheme}
              />
            )}
          </ChartFigure>
        </div>
        <div data-reveal-item>
          <ChartFigure
            title="Component modules by layer"
            description="Atoms, molecules and chart modules at each release (stacked area)."
            source="Source: git — last commit of each package.json version; folders per layer in src/components (portal-stats.json)."
            table={{
              columns: [
                { key: "version", label: "Release" },
                { key: "Atoms", label: "Atoms", numeric: true },
                { key: "Molecules", label: "Molecules", numeric: true },
                { key: "Charts", label: "Charts", numeric: true },
              ],
              rows: layers,
            }}
          >
            {(width) => (
              <AreaChart
                width={width}
                height={260}
                data={layers}
                xAxisKey="version"
                series={[
                  { dataKey: "Atoms", name: "Atoms" },
                  { dataKey: "Molecules", name: "Molecules" },
                  { dataKey: "Charts", name: "Charts" },
                ]}
                colors={SERIES_COLORS}
                stacked
                curve="linear"
                theme={chartTheme}
                showYAxis
                yTickCount={4}
                xTickInterval={width < 480 ? "auto" : 0}
              />
            )}
          </ChartFigure>
        </div>
        <div data-reveal-item>
          <ChartFigure
            title="Public exports added per release"
            description={`Runtime exports added by each release, ending at ${deltas.total} today (waterfall)${
              deltas.unchanged.length ? `; ${deltas.unchanged.length} releases with no change are omitted` : ""
            }.`}
            source="Source: runtime exports of src/index.tsx at the last commit of each package.json version (portal-stats.json)."
            table={{
              columns: [
                { key: "name", label: "Release" },
                { key: "Exports", label: "Exports added", numeric: true },
              ],
              rows: deltas.rows.map((r) => ({ name: r.name, Exports: r.Exports })),
            }}
          >
            {(width) => (
              <WaterfallChart
                width={width}
                height={260}
                data={deltas.rows}
                increaseColor="var(--pt-chart-1)"
                decreaseColor="var(--pt-chart-2)"
                totalColor="var(--pt-chart-3)"
                theme={chartTheme}
                showYAxis
                yTickCount={4}
                xTickInterval={width < 480 ? "auto" : 0}
              />
            )}
          </ChartFigure>
        </div>
      </Reveal>

      {/* Releases + what's new */}
      <div className="pt-dash-split">
        <Reveal as="section" aria-labelledby="pt-dash-releases" className="pt-panel">
          <div className="pt-panel__head">
            <h2 id="pt-dash-releases">Recent releases</h2>
            <a className="pt-link" {...portalLinkProps("Overview/Release Notes")}>
              All release notes <IconArrowRight />
            </a>
          </div>
          <ol className="pt-timeline">
            {RELEASES.slice(0, 5).map((r) => (
              <li key={r.version} className="pt-timeline__item" data-current={r.status === "current" ? "true" : undefined}>
                <span className="pt-timeline__dot" aria-hidden="true" />
                <div className="pt-timeline__head">
                  <strong>v{r.version}</strong>
                  <span className="pt-small pt-muted">{r.date}</span>
                  {r.status === "current" ? (
                    <Badge variant="success" size="sm">
                      Current
                    </Badge>
                  ) : null}
                </div>
                <p className="pt-timeline__summary">{r.summary}</p>
                <p className="pt-small pt-muted">
                  {(Object.keys(CHANGE_LABEL) as (keyof typeof CHANGE_LABEL)[])
                    .map((t) => [t, r.changes.filter((c) => c.type === t).length] as const)
                    .filter(([, n]) => n > 0)
                    .map(([t, n]) => `${n} ${CHANGE_LABEL[t].toLowerCase()}`)
                    .join(" · ")}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal as="section" aria-labelledby="pt-dash-new" className="pt-panel">
          <div className="pt-panel__head">
            <h2 id="pt-dash-new">What’s new</h2>
            {latest ? (
              <Badge tone="outline" size="sm">
                Latest v{latest.version}
              </Badge>
            ) : null}
          </div>
          <ul className="pt-new-grid" aria-label="New components">
            {whatsNew.map((item) => (
              <li key={item.name}>
                <a className="pt-new-card" {...portalLinkProps(item.story as string, "component")}>
                  <IconBox size="sm" tone="info">
                    <IconSparkle />
                  </IconBox>
                  <span className="pt-new-card__body">
                    <strong>{item.name}</strong>
                    <span className="pt-small pt-muted">{item.group}</span>
                  </span>
                  <IconArrowRight />
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-row">
            <Button size="sm" variant="outlinePrimary" icon={<IconShield />} {...portalLinkProps("Governance/Accessibility")}>
              Governance
            </Button>
            <Button size="sm" variant="ghost" icon={<IconGit />} {...portalLinkProps("Overview/Roadmap")}>
              Roadmap
            </Button>
          </div>
        </Reveal>
      </div>
    </PortalPage>
  );
}
