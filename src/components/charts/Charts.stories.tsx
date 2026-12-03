import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import {
  LineChart,
  BarChart,
  PieChart,
  AreaChart,
  ComposedChart,
  WaterfallChart,
  RadarChart,
  ScatterChart,
  PolarChart,
  pieLabelNamePercent,
} from "./index";

const lineData = [
  { name: "Jan", uv: 4000, pv: 2400, amt: 2400 },
  { name: "Feb", uv: 3000, pv: 1398, amt: 2210 },
  { name: "Mar", uv: 2000, pv: 9800, amt: 2290 },
  { name: "Apr", uv: 2780, pv: 3908, amt: 2000 },
  { name: "May", uv: 1890, pv: 4800, amt: 2181 },
  { name: "Jun", uv: 2390, pv: 3800, amt: 2500 },
];

const barData = [
  { name: "A", uv: 4000, pv: 2400 },
  { name: "B", uv: 3000, pv: 1398 },
  { name: "C", uv: 2000, pv: 9800 },
  { name: "D", uv: 2780, pv: 3908 },
  { name: "E", uv: 1890, pv: 4800 },
];

const pieData = [
  { name: "Group A", value: 400 },
  { name: "Group B", value: 300 },
  { name: "Group C", value: 300 },
  { name: "Group D", value: 200 },
];

const meta: Meta<typeof LineChart> = {
  title: "Design System/Molecules/Charts",
  component: LineChart,
  tags: ["autodocs"],
  parameters: { layout: "padded", storyMedium: true },
  argTypes: {
    height: { control: { type: "number", min: 120, max: 600 } },
    width: { control: "text" },
    theme: { control: "radio", options: ["light", "dark"] },
    showGrid: { control: "boolean" },
    showLegend: { control: "boolean" },
    showTooltip: { control: "boolean" },
    showCrosshair: { control: "boolean" },
    legendPosition: { control: "select", options: ["top", "bottom", "left", "right"] },
    curve: { control: "select", options: ["linear", "monotone", "step", "stepBefore", "stepAfter"] },
    showDots: { control: "boolean" },
    strokeWidth: { control: { type: "number", min: 1, max: 6 } },
    dotSize: { control: { type: "number", min: 0, max: 12 } },
    chartAnimation: { control: "boolean" },
    data: { control: false },
    series: { control: false },
    xAxisKey: { control: "text" },
    colors: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof LineChart>;

export const Playground: Story = {
  render: (args) => <LineChart {...args} />,
  args: {
    data: lineData,
    xAxisKey: "name",
    series: [
      { dataKey: "uv", name: "UV" },
      { dataKey: "pv", name: "PV" },
    ],
    width: "100%",
    height: 300,
    showGrid: true,
    showTooltip: true,
    showLegend: true,
    legendPosition: "bottom",
    theme: "light",
    chartAnimation: true,
    showDots: true,
    curve: "monotone",
  },
};

export const LineChartDefault: StoryObj<typeof LineChart> = {
  render: (args) => <LineChart {...args} />,
  args: {
    data: lineData,
    xAxisKey: "name",
    series: [
      { dataKey: "uv", name: "UV" },
      { dataKey: "pv", name: "PV" },
    ],
    width: "100%",
    height: 300,
    showGrid: true,
    showTooltip: true,
    showLegend: true,
    legendPosition: "bottom",
  },
};

export const LineChartCustomColors: StoryObj<typeof LineChart> = {
  render: (args) => <LineChart {...args} />,
  args: {
    data: lineData,
    xAxisKey: "name",
    series: [
      { dataKey: "uv", name: "UV", color: "var(--color-accent-lavender-40)" },
      { dataKey: "pv", name: "PV", color: "var(--color-state-success)" },
    ],
    colors: ["var(--color-accent-lavender-40)", "var(--color-state-success)", "var(--color-state-warning)"],
    curve: "monotone",
    dotSize: 6,
    showDots: true,
    strokeWidth: 3,
    height: 320,
  },
};

export const BarChartDefault: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: barData,
    xAxisKey: "name",
    series: [
      { dataKey: "uv", name: "UV" },
      { dataKey: "pv", name: "PV" },
    ],
    layout: "vertical",
    barSize: 24,
    barGap: 8,
    radius: 4,
    height: 300,
  },
};

export const BarChartHorizontal: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: barData,
    xAxisKey: "name",
    series: [{ dataKey: "uv", name: "UV" }],
    layout: "horizontal",
    barSize: 20,
    height: 280,
  },
};

export const PieChartDefault: StoryObj<typeof PieChart> = {
  render: (args) => <PieChart {...args} />,
  args: {
    data: pieData,
    innerRadius: 0,
    outerRadius: "80%",
    showLabels: false,
    paddingAngle: 0,
    width: 320,
    height: 320,
  },
};

export const PieChartDonut: StoryObj<typeof PieChart> = {
  render: (args) => <PieChart {...args} />,
  args: {
    data: pieData,
    innerRadius: "60%",
    outerRadius: "80%",
    showLabels: true,
    paddingAngle: 2,
    width: 320,
    height: 320,
  },
};

export const AreaChartDefault: StoryObj<typeof AreaChart> = {
  render: (args) => <AreaChart {...args} />,
  args: {
    data: lineData,
    xAxisKey: "name",
    series: [
      { dataKey: "uv", name: "UV" },
      { dataKey: "pv", name: "PV" },
    ],
    stacked: false,
    curve: "monotone",
    strokeWidth: 2,
    height: 300,
  },
};

export const AreaChartStacked: StoryObj<typeof AreaChart> = {
  render: (args) => <AreaChart {...args} />,
  args: {
    data: lineData,
    xAxisKey: "name",
    series: [
      { dataKey: "uv", name: "UV" },
      { dataKey: "pv", name: "PV" },
    ],
    stacked: true,
    curve: "monotone",
    height: 300,
  },
};

/** Entrance animation (default `chartAnimation: true`); use `false` for static / tests. */
export const ChartAnimationsAnimated: StoryObj = {
  render: () => (
    <div style={{ display: "grid", gap: 32, maxWidth: 900 }}>
      <div>
        <h3 style={{ fontSize: 14, marginBottom: 8 }}>Line + area (stroke draw / fill fade)</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
          <LineChart
            data={lineData}
            xAxisKey="name"
            series={[
              { dataKey: "uv", name: "UV" },
              { dataKey: "pv", name: "PV" },
            ]}
            height={220}
            chartAnimation={{ durationMs: 900, easing: "ease-out" }}
          />
          <AreaChart
            data={lineData}
            xAxisKey="name"
            series={[{ dataKey: "uv", name: "UV" }]}
            height={220}
            chartAnimation={{ durationMs: 850, easing: "ease-out" }}
          />
        </div>
      </div>
      <div>
        <h3 style={{ fontSize: 14, marginBottom: 8 }}>Bar (grow; stagger optional)</h3>
        <BarChart
          data={barData}
          xAxisKey="name"
          series={[
            { dataKey: "uv", name: "UV" },
            { dataKey: "pv", name: "PV" },
          ]}
          height={260}
          chartAnimation={{ durationMs: 700, barStagger: true }}
        />
      </div>
      <div>
        <h3 style={{ fontSize: 14, marginBottom: 8 }}>Pie / donut (scale-in)</h3>
        <PieChart
          data={pieData}
          innerRadius="55%"
          outerRadius="80%"
          showLabels
          width={300}
          height={300}
          chartAnimation={{ durationMs: 750, easing: "ease-out" }}
        />
      </div>
    </div>
  ),
};

export const ChartAnimationsOff: StoryObj<typeof LineChart> = {
  render: (args) => <LineChart {...args} />,
  args: {
    data: lineData,
    xAxisKey: "name",
    series: [{ dataKey: "uv", name: "UV" }],
    chartAnimation: false,
    height: 240,
    showLegend: true,
  },
};

// ---------------------------------------------------------------------------
// 0.0.4 — formatters, axes, per-bar colours, stacked bars, pie angles, ComposedChart
// ---------------------------------------------------------------------------

const money = (v: number) => `$${(v / 1000).toFixed(1)}k`;

const dailyData = Array.from({ length: 14 }, (_, i) => ({
  date: `2026-03-${String(i + 1).padStart(2, "0")}`,
  revenue: 2000 + Math.round(Math.sin(i / 2) * 900 + i * 120),
  margin: 18 + Math.round(Math.cos(i / 3) * 6),
}));

/** `valueFormatter` (Y ticks + tooltip), `xTickFormatter`, `labelFormatter`, `xTickAngle`, `xTickInterval`. */
export const LineChartFormatters: StoryObj<typeof LineChart> = {
  render: (args) => <LineChart {...args} />,
  args: {
    data: dailyData,
    xAxisKey: "date",
    series: [{ dataKey: "revenue", name: "Revenue" }],
    valueFormatter: money,
    xTickFormatter: (v) => String(v).slice(5),
    labelFormatter: (v) =>
      new Date(String(v)).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }),
    xTickAngle: -45,
    xTickInterval: "auto",
    margin: { top: 10, right: 20, bottom: 60, left: 56 },
    height: 320,
  },
};

/** Series with `yAxis: "right"` get an independently scaled right axis. */
export const LineChartDualAxis: StoryObj<typeof LineChart> = {
  render: (args) => <LineChart {...args} />,
  args: {
    data: dailyData,
    xAxisKey: "date",
    series: [
      { dataKey: "revenue", name: "Revenue" },
      { dataKey: "margin", name: "Margin %", yAxis: "right", strokeDasharray: "5 5" },
    ],
    yTickFormatter: money,
    rightYTickFormatter: (v) => `${v}%`,
    valueFormatter: (v, key) => (key === "margin" ? `${v}%` : money(v)),
    xTickFormatter: (v) => String(v).slice(8),
    margin: { top: 10, right: 48, bottom: 30, left: 56 },
    height: 320,
  },
};

/** Per-bar colours via `getBarColor` (recharts `<Cell>`), formatted value axis. */
export const BarChartPerBarColors: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: barData,
    xAxisKey: "name",
    series: [{ dataKey: "pv", name: "PV" }],
    getBarColor: (d) => ((d.pv as number) > 4000 ? "var(--color-state-error)" : "var(--color-state-success)"),
    valueFormatter: money,
    showLegend: false,
    margin: { top: 10, right: 20, bottom: 30, left: 56 },
    height: 300,
  },
};

export const BarChartStacked: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: barData,
    xAxisKey: "name",
    series: [
      { dataKey: "uv", name: "UV" },
      { dataKey: "pv", name: "PV" },
    ],
    stacked: true,
    valueFormatter: money,
    margin: { top: 10, right: 20, bottom: 30, left: 56 },
    height: 300,
  },
};

/**
 * `orientation="horizontal-bars"` — unambiguous alias for `layout="horizontal"`
 * (library `layout` is the opposite of recharts' `layout`). Categories sit on the left.
 */
export const BarChartHorizontalBars: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: [
      { name: "Revenue", count: 42 },
      { name: "Intercompany", count: 18 },
      { name: "FX", count: 9 },
      { name: "Equity", count: 4 },
    ],
    xAxisKey: "name",
    series: [{ dataKey: "count", name: "Anomalies" }],
    orientation: "horizontal-bars",
    showYAxis: true,
    margin: { top: 10, right: 20, bottom: 30, left: 96 },
    height: 260,
  },
};

/** Donut with `centerLabel`, `"name (xx%)"` outside labels, semi-circle via `startAngle`/`endAngle`. */
export const PieChartDonutAndAngles: StoryObj = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
      <PieChart
        data={pieData}
        innerRadius="60%"
        outerRadius="75%"
        width={360}
        height={320}
        showLabels
        labelPosition="outside"
        labelFormatter={pieLabelNamePercent}
        valueFormatter={(v) => `${v} AED`}
        legendPosition="bottom"
        centerLabel={
          <div>
            <div style={{ fontSize: "var(--text-small-size)", color: "var(--color-text-secondary)" }}>Total</div>
            <div style={{ fontWeight: 600 }}>1,200</div>
          </div>
        }
      />
      <PieChart
        data={pieData}
        innerRadius="55%"
        startAngle={-90}
        endAngle={90}
        width={360}
        height={320}
        legendPosition="bottom"
        centerLabel={<strong>Gauge</strong>}
      />
    </div>
  ),
};

const forecastData = [
  { m: "Jan", actual: 120, forecast: 118, lo: 110, hi: 126 },
  { m: "Feb", actual: 132, forecast: 130, lo: 120, hi: 140 },
  { m: "Mar", actual: 128, forecast: 136, lo: 124, hi: 150 },
  { m: "Apr", forecast: 142, lo: 126, hi: 160 },
  { m: "May", forecast: 150, lo: 130, hi: 172 },
];

/** Bar + dashed line + confidence band (`type: "range"` between `dataKey` and `upperDataKey`). */
export const ComposedChartForecast: StoryObj<typeof ComposedChart> = {
  render: (args) => <ComposedChart {...args} />,
  args: {
    data: forecastData,
    xAxisKey: "m",
    series: [
      { type: "range", dataKey: "lo", upperDataKey: "hi", name: "80% confidence" },
      { type: "bar", dataKey: "actual", name: "Actual" },
      { type: "line", dataKey: "forecast", name: "Forecast", strokeDasharray: "5 5" },
    ],
    valueFormatter: (v) => `${v}k`,
    margin: { top: 10, right: 20, bottom: 30, left: 48 },
    height: 320,
  },
};

export const ComposedChartDualAxis: StoryObj<typeof ComposedChart> = {
  render: (args) => <ComposedChart {...args} />,
  args: {
    data: dailyData.slice(0, 8),
    xAxisKey: "date",
    series: [
      { type: "bar", dataKey: "revenue", name: "Revenue" },
      { type: "line", dataKey: "margin", name: "Margin %", yAxis: "right" },
    ],
    yTickFormatter: money,
    rightYTickFormatter: (v) => `${v}%`,
    valueFormatter: (v, key) => (key === "margin" ? `${v}%` : money(v)),
    xTickFormatter: (v) => String(v).slice(5),
    margin: { top: 10, right: 48, bottom: 30, left: 56 },
    height: 320,
  },
};

/* ------------------------------------------------------------------ */
/* 0.0.19 additions: data labels, per-point colours, axis titles,      */
/* domains, missing values, active pie slice, new chart types          */
/* ------------------------------------------------------------------ */

/** `showDataLabels` on bars: outside the data end by default; `valueFormatter` drives the text. */
export const BarChartDataLabels: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: [
      { name: "Q1", net: 120 },
      { name: "Q2", net: -40 },
      { name: "Q3", net: 90 },
      { name: "Q4", net: 150 },
    ],
    series: [{ dataKey: "net", name: "Net" }],
    showDataLabels: { color: (v) => (v < 0 ? "var(--color-state-error)" : undefined) },
    valueFormatter: (v) => `${v}k`,
    getBarColor: (d) => ((d.net as number) < 0 ? "var(--color-state-error)" : undefined),
    height: 300,
  },
};

/** Stacked bars label each segment in its centre; per-series `dataLabels` can override. */
export const BarChartStackedLabels: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: barData,
    series: [
      { dataKey: "uv", name: "UV" },
      { dataKey: "pv", name: "PV", dataLabels: { position: "insideEnd" } },
    ],
    stacked: true,
    showDataLabels: true,
    height: 320,
  },
};

/**
 * Horizontal bars with a fixed value domain, a 140px category band, axis titles, per-bar colours
 * and a datum-aware tooltip (the DataQuality / PredictiveClose pattern).
 */
export const BarChartHorizontalAxisOptions: StoryObj<typeof BarChart> = {
  render: (args) => <BarChart {...args} />,
  args: {
    data: [
      { entity: "Holding Co", score: 96, grade: "A", date: "2026-12-04" },
      { entity: "Retail UAE", score: 82, grade: "B", date: "2026-12-06" },
      { entity: "Logistics KSA", score: 64, grade: "C", date: "2026-12-09" },
    ],
    xAxisKey: "entity",
    series: [{ dataKey: "score", name: "Score" }],
    orientation: "horizontal-bars",
    yDomain: [0, 100],
    showYAxis: true,
    categoryAxisWidth: 140,
    yAxisLabel: "Score (%)",
    gridLines: "vertical",
    showDataLabels: { formatter: (v) => `${v}%` },
    getBarColor: (d) =>
      d.grade === "A" ? "var(--color-state-success)" : d.grade === "B" ? "var(--color-state-warning)" : "var(--color-state-error)",
    tooltipFormatter: (v, _k, d) => `${v}% (est. ${d.date})`,
    height: 220,
  },
};

/** Line with value labels, marker shapes, an active-dot size and a rotated Y title. */
export const LineChartLabelsAndMarkers: StoryObj<typeof LineChart> = {
  render: (args) => <LineChart {...args} />,
  args: {
    data: lineData,
    series: [
      { dataKey: "uv", name: "UV", dotShape: "diamond", dotSize: 5, dataLabels: true },
      { dataKey: "pv", name: "PV", dotShape: "square" },
    ],
    activeDotSize: 7,
    yAxisLabel: "Visits",
    xAxisLabel: "Month",
    showYAxis: true,
    height: 340,
  },
};

/** `missingValues="skip"` leaves gaps (or joins them with `connectNulls`) and drops tooltip rows. */
export const MissingValues: StoryObj = {
  render: () => {
    const gaps = [
      { m: "Jan", actual: 120, forecast: 118 },
      { m: "Feb", actual: 132, forecast: 130 },
      { m: "Mar", forecast: 136 },
      { m: "Apr", actual: 140, forecast: 142 },
      { m: "May", forecast: 150 },
    ];
    return (
      <div style={{ display: "grid", gap: 24 }}>
        <ComposedChart
          data={gaps}
          xAxisKey="m"
          missingValues="skip"
          series={[
            { type: "bar", dataKey: "actual", name: "Actual" },
            { type: "line", dataKey: "forecast", name: "Forecast", strokeDasharray: "5 5" },
          ]}
          height={260}
        />
        <LineChart data={gaps} xAxisKey="m" series={[{ dataKey: "actual", name: "Actual (gap)" }]} missingValues="skip" height={200} />
        <AreaChart data={gaps} xAxisKey="m" series={[{ dataKey: "actual", name: "Actual (connected)" }]} missingValues="skip" connectNulls height={200} />
      </div>
    );
  },
};

/** Area labels + dots; Composed labels on bar and line series with per-bar colours. */
export const AreaAndComposedLabels: StoryObj = {
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <AreaChart data={lineData} series={[{ dataKey: "uv", name: "UV" }]} showDots showDataLabels height={260} />
      <ComposedChart
        data={forecastData}
        xAxisKey="m"
        series={[
          { type: "bar", dataKey: "actual", name: "Actual" },
          { type: "line", dataKey: "forecast", name: "Forecast", dataLabels: { position: "top" } },
        ]}
        getBarColor={(d) => ((d.actual as number) > 130 ? "var(--color-state-success)" : undefined)}
        showDataLabels
        missingValues="skip"
        height={300}
      />
    </div>
  ),
};

/** Pie active slice: controlled `activeIndex`, hover highlight, exploded slice, small donut. */
export const PieChartActiveSlice: StoryObj = {
  render: function Render() {
    const [active, setActive] = useState<number | null>(0);
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center" }}>
        <PieChart
          data={pieData}
          innerRadius="55%"
          activeIndex={active}
          onActiveIndexChange={(i) => i !== null && setActive(i)}
          onSliceClick={(_, i) => setActive(i)}
          width={340}
          height={300}
          legendPosition="bottom"
          ariaLabel="Groups share"
        />
        <PieChart data={pieData} activeOnHover activeShape="offset" width={340} height={300} legendPosition="bottom" />
        <PieChart data={[{ ...pieData[0], explode: 12 }, ...pieData.slice(1)]} width={340} height={300} legendPosition="bottom" />
        <PieChart
          data={[
            { name: "Passed", value: 86, color: "var(--color-state-success)" },
            { name: "Failed", value: 14, color: "var(--color-state-error)" },
          ]}
          width={180}
          height={180}
          minSize={0}
          innerRadius={60}
          outerRadius={85}
          paddingAngle={2}
          showLegend={false}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          centerLabel={<strong>86%</strong>}
        />
      </div>
    );
  },
};

const bridge = [
  { name: "Opening", value: 500, isTotal: true },
  { name: "Revenue", value: 220 },
  { name: "COGS", value: -130 },
  { name: "Opex", value: -60 },
  { name: "Gross", isSubtotal: true },
  { name: "FX", value: 15 },
  { name: "Tax", value: -40 },
  { name: "Closing", isTotal: true },
];

/** Waterfall: running total, totals / subtotals, connectors, parenthesised decrease labels. */
export const WaterfallChartDefault: StoryObj<typeof WaterfallChart> = {
  render: (args) => <WaterfallChart {...args} />,
  args: {
    data: bridge,
    showDataLabels: true,
    dataLabelFormatter: (st) => (st.kind === "decrease" ? `(${Math.abs(st.value)})` : String(st.value)),
    valueFormatter: (v) => `${v}k`,
    yAxisLabel: "AED (k)",
    connectorDasharray: "4 3",
    height: 340,
  },
};

export const WaterfallChartHorizontal: StoryObj<typeof WaterfallChart> = {
  render: (args) => <WaterfallChart {...args} />,
  args: {
    data: bridge,
    orientation: "horizontal",
    showDataLabels: true,
    increaseColor: "var(--color-accent-mint-10)",
    showYAxis: true,
    height: 360,
  },
};

const radarData = [
  { k: "Revenue", a: 120, b: 110 },
  { k: "Margin", a: 98, b: 130 },
  { k: "Cash", a: 86, b: 130 },
  { k: "Growth", a: 99, b: 100 },
  { k: "Risk", a: 85, b: 90 },
  { k: "ESG", a: 65, b: 85 },
];

export const RadarChartDefault: StoryObj<typeof RadarChart> = {
  render: (args) => <RadarChart {...args} />,
  args: {
    data: radarData,
    angleKey: "k",
    series: [
      { dataKey: "a", name: "Entity A" },
      { dataKey: "b", name: "Entity B", fillOpacity: 0, dotShape: "square" },
    ],
    height: 360,
  },
};

export const RadarChartCircleGrid: StoryObj<typeof RadarChart> = {
  render: (args) => <RadarChart {...args} />,
  args: {
    data: radarData,
    angleKey: "k",
    gridType: "circle",
    fillOpacity: 0.4,
    radiusDomain: [0, 150],
    series: [{ dataKey: "a", name: "Entity A" }],
    showDataLabels: true,
    height: 360,
  },
};

const scatterSeries = [
  {
    name: "UAE",
    shape: "circle" as const,
    data: [
      { x: 120, y: 18, size: 40, name: "Dubai" },
      { x: 80, y: 12, size: 15, name: "Sharjah" },
      { x: 150, y: 22, size: 70, name: "Abu Dhabi" },
    ],
  },
  {
    name: "KSA",
    shape: "diamond" as const,
    data: [
      { x: 60, y: 9, size: 25, name: "Jeddah" },
      { x: 140, y: 15, size: 90, name: "Riyadh" },
    ],
  },
];

export const ScatterChartDefault: StoryObj<typeof ScatterChart> = {
  render: (args) => <ScatterChart {...args} />,
  args: {
    series: scatterSeries,
    xAxisLabel: "Revenue (m)",
    yAxisLabel: "Margin %",
    yTickFormatter: (v) => `${v}%`,
    height: 340,
  },
};

export const ScatterChartBubble: StoryObj<typeof ScatterChart> = {
  render: (args) => <ScatterChart {...args} />,
  args: {
    series: scatterSeries,
    bubble: true,
    sizeRange: [10, 48],
    xAxisLabel: "Revenue (m)",
    yAxisLabel: "Margin %",
    sizeName: "Headcount",
    showDataLabels: { position: "right" },
    height: 360,
  },
};

/** Every marker shape (`ChartMarkerShape`). */
export const ScatterChartShapes: StoryObj<typeof ScatterChart> = {
  render: (args) => <ScatterChart {...args} />,
  args: {
    series: (["circle", "square", "diamond", "triangle", "triangleDown", "cross", "star", "wye"] as const).map((shape, i) => ({
      name: shape,
      shape,
      markerSize: 14,
      data: [{ x: i + 1, y: (i % 3) + 1 }],
    })),
    height: 300,
  },
};

/** PolarChart covers the designer's four polar subtypes via `variant`. */
export const PolarChartVariants: StoryObj = {
  render: () => {
    const d = [
      { k: "Jan", a: 30, b: 12 },
      { k: "Feb", a: 42, b: 20 },
      { k: "Mar", a: 25, b: 30 },
      { k: "Apr", a: 50, b: 18 },
      { k: "May", a: 38, b: 26 },
      { k: "Jun", a: 45, b: 22 },
    ];
    const series = [
      { dataKey: "a", name: "Actual" },
      { dataKey: "b", name: "Budget" },
    ];
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
        {(["polar", "polarLine", "polarFill", "polarBar"] as const).map((variant) => (
          <div key={variant}>
            <div style={{ fontSize: "var(--text-small-size)", color: "var(--color-text-secondary)" }}>{variant}</div>
            <PolarChart data={d} angleKey="k" series={series} variant={variant} height={300} />
          </div>
        ))}
        <div>
          <div style={{ fontSize: "var(--text-small-size)", color: "var(--color-text-secondary)" }}>polarBar stacked + labels</div>
          <PolarChart data={d} angleKey="k" series={series} variant="polarBar" stacked showDataLabels height={300} />
        </div>
      </div>
    );
  },
};
