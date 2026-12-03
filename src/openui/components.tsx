"use client";

/**
 * OpenUI wrappers — design-system components an AI agent can place in its answer.
 *
 * Each wrapper is `defineComponent({ name, description, props, component })`:
 *  - `description` is what the model reads to decide when to use it — keep it short and literal;
 *  - `props` is a zod schema: only plain data (strings, numbers, lists), never callbacks or ReactNodes;
 *  - `component` maps that data onto the real library component, so AI answers use the same tokens.
 *
 * Nesting: Stack > Grid > Card > leaf components. Kept one-directional on purpose (no recursive schemas).
 * Prop ORDER matters: OpenUI Lang arguments are positional, so required props first, optional ones last.
 */
import React from "react";
import { z } from "zod/v4";
import { defineComponent, useTriggerAction } from "@openuidev/react-lang";

import StatCardBase from "../components/molecules/StatCard";
import DataTableBase from "../components/molecules/DataTable";
import AlertBase from "../components/molecules/Alert";
import BadgeBase from "../components/atoms/Badge";
import CardBase from "../components/molecules/Card";
import GridBase from "../components/molecules/Grid";
import ButtonBase from "../components/atoms/Button";
import BarChartBase from "../components/charts/BarChart";
import LineChartBase from "../components/charts/LineChart";
import PieChartBase from "../components/charts/PieChart";
import AreaChartBase from "../components/charts/AreaChart";
import RadarChartBase from "../components/charts/RadarChart";
import WaterfallChartBase from "../components/charts/WaterfallChart";
import ScatterChartBase from "../components/charts/ScatterChart";

const tone = z.enum(["neutral", "primary", "success", "warning", "danger", "info"]);
const cell = z.union([z.string(), z.number(), z.null()]);
const row = z.record(z.string(), cell);
const series = z.array(z.object({ dataKey: z.string(), name: z.string().optional() }));
/** A number the model may write as a string ("1,250.5"); coerced with `toNumber`. */
const numeric = z.union([z.number(), z.string()]);

// ── Leaf components ──────────────────────────────────────────────────────────

export const StatCard = defineComponent({
  name: "StatCard",
  description: "One KPI figure: label, formatted value, optional change vs a prior period.",
  props: z.object({
    label: z.string(),
    value: z.string(),
    unit: z.string().optional(),
    change: z.string().optional(),
    trend: z.enum(["up", "down", "neutral"]).optional(),
    changeLabel: z.string().optional(),
    description: z.string().optional(),
  }),
  component: ({ props }) => (
    <StatCardBase
      label={props.label}
      value={props.value}
      unit={props.unit}
      description={props.description}
      delta={props.change ? { value: props.change, trend: props.trend, label: props.changeLabel } : undefined}
    />
  ),
});

export const DataTable = defineComponent({
  name: "DataTable",
  description:
    "A table of records. columns: key + header (align right for amounts); rows: objects keyed by column key.",
  props: z.object({
    caption: z.string(),
    columns: z.array(
      z.object({ key: z.string(), header: z.string(), align: z.enum(["left", "center", "right"]).optional() }),
    ),
    rows: z.array(row),
  }),
  component: ({ props }) => {
    const data = (props.rows ?? []).map((r, i) => ({ ...r, __rowKey: String(i) }));
    const columns = (props.columns ?? []).map((c) => ({ ...c, sortable: true }));
    return <DataTableBase caption={props.caption} columns={columns} data={data} rowKey="__rowKey" />;
  },
});

export const BarChart = defineComponent({
  name: "BarChart",
  description: "Compare values across categories. data: one object per category; xKey names the category field.",
  props: z.object({
    data: z.array(row),
    xKey: z.string(),
    series,
    horizontal: z.boolean().optional(),
  }),
  component: ({ props }) => (
    <BarChartBase
      data={toChartData(props.data)}
      xAxisKey={props.xKey}
      series={props.series ?? []}
      layout={props.horizontal ? "horizontal" : "vertical"}
      height={280}
      showLegend={(props.series?.length ?? 0) > 1}
    />
  ),
});

export const LineChart = defineComponent({
  name: "LineChart",
  description: "A trend over time (periods on the x axis). data: one object per period; xKey names the period field.",
  props: z.object({ data: z.array(row), xKey: z.string(), series }),
  component: ({ props }) => (
    <LineChartBase
      data={toChartData(props.data)}
      xAxisKey={props.xKey}
      series={props.series ?? []}
      height={280}
      showLegend={(props.series?.length ?? 0) > 1}
    />
  ),
});

export const PieChart = defineComponent({
  name: "PieChart",
  description: "Share of a whole (few slices). data: name + numeric value per slice.",
  props: z.object({ data: z.array(z.object({ name: z.string(), value: z.number() })), donut: z.boolean().optional() }),
  component: ({ props }) => (
    // minSize below the library default (280) + legend underneath: fits a half-width card or a phone.
    <PieChartBase
      data={props.data ?? []}
      innerRadius={props.donut ? "55%" : 0}
      height={280}
      minSize={PIE_MIN_SIZE}
      legendPosition="bottom"
      showLegend
    />
  ),
});

export const AreaChart = defineComponent({
  name: "AreaChart",
  description:
    "Volume or cumulative trend over time. data: one object per period; xKey names the period field; stacked adds series up.",
  props: z.object({
    data: z.array(row),
    xKey: z.string(),
    series,
    stacked: z.boolean().optional(),
    label: z.string().optional(),
  }),
  component: ({ props }) => (
    <AreaChartBase
      data={toChartData(props.data)}
      xAxisKey={props.xKey}
      series={props.series ?? []}
      stacked={props.stacked ?? false}
      height={280}
      showLegend={(props.series?.length ?? 0) > 1}
      ariaLabel={props.label}
    />
  ),
});

export const RadarChart = defineComponent({
  name: "RadarChart",
  description:
    "Compare a few series across several dimensions (3-8 spokes). data: one object per dimension; angleKey names the dimension field.",
  props: z.object({
    data: z.array(row),
    angleKey: z.string(),
    series,
    label: z.string().optional(),
  }),
  component: ({ props }) => (
    <RadarChartBase
      data={toChartData(props.data)}
      angleKey={props.angleKey}
      series={props.series ?? []}
      height={280}
      showLegend={(props.series?.length ?? 0) > 1}
      ariaLabel={props.label}
    />
  ),
});

export const WaterfallChart = defineComponent({
  name: "WaterfallChart",
  description:
    "A bridge from an opening to a closing figure: signed changes step by step. data: name + value (+/-); isTotal marks a total bar.",
  props: z.object({
    data: z.array(z.object({ name: z.string(), value: numeric, isTotal: z.boolean().optional() })),
    label: z.string().optional(),
  }),
  component: ({ props }) => (
    <WaterfallChartBase
      data={(props.data ?? []).map((d) => ({ name: d.name, value: toNumber(d.value), isTotal: d.isTotal }))}
      height={280}
      ariaLabel={props.label}
    />
  ),
});

export const ScatterChart = defineComponent({
  name: "ScatterChart",
  description:
    "Correlation between two numeric measures. series: name + points {x, y, size?, name?}; size turns it into a bubble chart.",
  props: z.object({
    series: z.array(
      z.object({
        name: z.string(),
        data: z.array(z.object({ x: numeric, y: numeric, size: numeric.optional(), name: z.string().optional() })),
      }),
    ),
    xName: z.string().optional(),
    yName: z.string().optional(),
    label: z.string().optional(),
  }),
  component: ({ props }) => {
    const seriesData = (props.series ?? []).map((s) => ({
      name: s.name,
      data: (s.data ?? [])
        .map((p) => ({
          x: toNumber(p.x),
          y: toNumber(p.y),
          size: p.size == null ? undefined : toNumber(p.size),
          name: p.name,
        }))
        .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y)),
    }));
    const bubble = seriesData.some((s) => s.data.some((p) => p.size != null && Number.isFinite(p.size)));
    return (
      <ScatterChartBase
        series={seriesData}
        bubble={bubble}
        xName={props.xName}
        yName={props.yName}
        xAxisLabel={props.xName}
        yAxisLabel={props.yName}
        height={280}
        showLegend={seriesData.length > 1}
        ariaLabel={props.label}
      />
    );
  },
});

export const Alert = defineComponent({
  name: "Alert",
  description: "A short status message: info, success, warning (needs attention) or danger (error / blocked).",
  props: z.object({
    variant: z.enum(["info", "success", "warning", "danger", "neutral"]),
    message: z.string(),
    title: z.string().optional(),
  }),
  component: ({ props }) => (
    <AlertBase variant={props.variant} title={props.title}>
      {props.message}
    </AlertBase>
  ),
});

export const Badge = defineComponent({
  name: "Badge",
  description: "A small status label, e.g. Open / Locked / Approved.",
  props: z.object({ text: z.string(), variant: tone.optional() }),
  component: ({ props }) => (
    // Stack/Card are flex columns: keep the badge its own width instead of stretching.
    <span style={{ alignSelf: "flex-start", display: "inline-flex" }}>
      <BadgeBase variant={props.variant}>{props.text}</BadgeBase>
    </span>
  ),
});

export const ActionButton = defineComponent({
  name: "ActionButton",
  description:
    "A button that sends `message` back to the assistant as the user's next request (e.g. 'Drill into entity E100').",
  props: z.object({
    label: z.string(),
    message: z.string(),
    variant: z.enum(["primary", "secondary", "outlineSecondary"]).optional(),
  }),
  component: function ActionButtonRenderer({ props }) {
    const trigger = useTriggerAction();
    return (
      <ButtonBase type="button" size="sm" variant={props.variant ?? "outlineSecondary"} onClick={() => trigger(props.message)}>
        {props.label}
      </ButtonBase>
    );
  },
});

const leaves = [
  StatCard,
  DataTable,
  BarChart,
  LineChart,
  PieChart,
  AreaChart,
  RadarChart,
  WaterfallChart,
  ScatterChart,
  Alert,
  Badge,
  ActionButton,
] as const;
const leafRef = z.union(leaves.map((c) => c.ref) as unknown as [z.ZodType, z.ZodType, ...z.ZodType[]]);

// ── Containers ───────────────────────────────────────────────────────────────

export const Card = defineComponent({
  name: "Card",
  description: "A titled panel grouping related content (a KPI set, a table, a chart and its note).",
  props: z.object({ children: z.array(leafRef), title: z.string().optional(), subtitle: z.string().optional() }),
  component: ({ props, renderNode }) => (
    <CardBase title={props.title} subtitle={props.subtitle}>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        {renderChildren(props.children, renderNode)}
      </div>
    </CardBase>
  ),
});

const panelRef = z.union([...leaves.map((c) => c.ref), Card.ref] as unknown as [z.ZodType, z.ZodType, ...z.ZodType[]]);

export const Grid = defineComponent({
  name: "Grid",
  description: "Side-by-side layout: `columns` equal columns (2–4), e.g. a row of StatCards.",
  props: z.object({ columns: z.number().int().min(1).max(4), children: z.array(panelRef) }),
  // `columns` is the MAXIMUM: the grid wraps to fewer columns when its own container is narrow
  // (a phone, a side panel, a half-width card) instead of squeezing every item to N columns.
  component: ({ props, renderNode }) => (
    <GridBase autoFit minItemWidth={gridTrackMin(props.columns ?? 2)} gap={GRID_GAP}>
      {renderChildren(props.children, renderNode)}
    </GridBase>
  ),
});

export const Stack = defineComponent({
  name: "Stack",
  description: "The answer's root: its children top to bottom.",
  props: z.object({
    children: z.array(z.union([...leaves.map((c) => c.ref), Card.ref, Grid.ref] as unknown as [z.ZodType, z.ZodType, ...z.ZodType[]])),
  }),
  component: ({ props, renderNode }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", minWidth: 0 }}>
      {renderChildren(props.children, renderNode)}
    </div>
  ),
});

// ── helpers ──────────────────────────────────────────────────────────────────

const GRID_GAP = "var(--space-4)";
/** Narrowest a Grid item may get before the grid wraps it to the next row (fits a StatCard like
 *  "NCI 12,400,000 AED" — 12rem still clipped it at 768px; matches the library Grid default of 240px). */
export const GRID_ITEM_MIN = "15rem";
/** Smallest pie/donut box: fits a 2-column card at desktop and a single column on a phone. */
export const PIE_MIN_SIZE = 160;

/**
 * Track minimum for `repeat(auto-fit, minmax(<min>, 1fr))` that caps the grid at `columns`
 * (each track is at least 1/columns of the row) and wraps below `GRID_ITEM_MIN` per item.
 * Relies only on the container's width, so it reflows inside narrow panels, not just narrow viewports.
 */
export function gridTrackMin(columns: number): string {
  const n = Math.max(1, Math.min(4, Math.round(columns) || 1));
  const cap = n === 1 ? "100%" : `calc((100% - ${n - 1} * ${GRID_GAP}) / ${n})`;
  return `max(min(100%, ${GRID_ITEM_MIN}), ${cap})`;
}

function renderChildren(children: unknown, renderNode: (value: unknown) => React.ReactNode): React.ReactNode {
  if (!Array.isArray(children)) return renderNode(children);
  return children.map((child, i) => <React.Fragment key={i}>{renderNode(child)}</React.Fragment>);
}

/** One numeric value from model output: numbers pass through, "1,250.5" → 1250.5, anything else → NaN. */
function toNumber(v: number | string): number {
  return typeof v === "number" ? v : Number(v.replace(/,/g, "").trim() || NaN);
}

/** Model output may carry numbers as strings ("1,250.5") — charts need numbers. */
function toChartData(rows: Record<string, string | number | null>[] | undefined) {
  return (rows ?? []).map((r) => {
    const out: Record<string, string | number | undefined> = {};
    for (const [k, v] of Object.entries(r)) {
      if (v == null) continue;
      const n = typeof v === "string" ? Number(v.replace(/,/g, "")) : v;
      out[k] = typeof v === "string" && Number.isNaN(n) ? v : n;
    }
    return out;
  });
}

export const openuiComponents = { Stack, Grid, Card, ...Object.fromEntries(leaves.map((c) => [c.name, c])) };
