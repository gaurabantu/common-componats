"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import type {
  CartesianAxisProps,
  ChartDataPoint,
  ChartLayoutProps,
  ChartTooltipItem,
} from "./Chart.types";
import { CHART_THEME_COLORS } from "./Chart.types";
import { ChartTooltip } from "./ChartTooltip";
import { resolveChartAnimation, barProgressForIndex, useChartAnimationProgress } from "./useChartAnimation";
import {
  AXIS_TITLE_PAD,
  AxisTitle,
  ChartLegend,
  XAxisLabels,
  YAxisLabels,
  buildValueAxis,
  defaultFormatNumber,
  gridFlags,
  resolveAxes,
  xTickIndices,
} from "./cartesian";
import { DataLabelText, barLabelPlacement, resolveDataLabel } from "./chartMarks";

/** One waterfall category. Field names are configurable (`xAxisKey`, `valueKey`, `totalKey`, `subtotalKey`). */
export interface WaterfallChartDataPoint {
  /** Category label (default `xAxisKey`). */
  name?: string;
  /**
   * Signed delta (positive = increase, negative = decrease). On a total / subtotal point a number
   * is the bar's value (and resets the running total, FCCS "Set As Total"); leave it empty to plot
   * the computed running total.
   */
  value?: number | null;
  /** Draw a total bar from zero (default `totalKey`). */
  isTotal?: boolean;
  /** Draw a subtotal bar from zero (default `subtotalKey`). */
  isSubtotal?: boolean;
  /** Per-bar colour (default `colorKey`). */
  color?: string;
  [key: string]: string | number | boolean | null | undefined;
}

export type WaterfallStepKind = "increase" | "decrease" | "total" | "subtotal";

/** A computed waterfall bar (running-total math). */
export interface WaterfallStep {
  /** Index into the original `data` array. */
  index: number;
  label: string;
  /** Delta for increase / decrease steps; bar value for totals. */
  value: number;
  kind: WaterfallStepKind;
  /** Bar extent in data units (`start` → `end`). Totals start at 0. */
  start: number;
  end: number;
  /** Running total after this step (connector level). */
  running: number;
  datum: WaterfallChartDataPoint;
}

export interface ComputeWaterfallOptions {
  xAxisKey?: string;
  valueKey?: string;
  totalKey?: string;
  subtotalKey?: string;
}

function toNumber(v: unknown): number | null {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

/**
 * Running-total math behind `WaterfallChart` (exported for tests and custom renderers).
 * Delta points with no numeric value are skipped.
 */
export function computeWaterfallSteps(
  data: WaterfallChartDataPoint[],
  { xAxisKey = "name", valueKey = "value", totalKey = "isTotal", subtotalKey = "isSubtotal" }: ComputeWaterfallOptions = {},
): WaterfallStep[] {
  let running = 0;
  const steps: WaterfallStep[] = [];
  data.forEach((datum, index) => {
    const label = String(datum[xAxisKey] ?? "");
    const v = toNumber(datum[valueKey]);
    const isTotal = Boolean(datum[totalKey]);
    const isSub = !isTotal && Boolean(datum[subtotalKey]);
    if (isTotal || isSub) {
      const value = v ?? running;
      running = value;
      steps.push({ index, label, value, kind: isTotal ? "total" : "subtotal", start: 0, end: value, running, datum });
      return;
    }
    if (v === null) return;
    const start = running;
    running += v;
    steps.push({ index, label, value: v, kind: v < 0 ? "decrease" : "increase", start, end: running, running, datum });
  });
  return steps;
}

const DEFAULT_KIND_COLORS: Record<WaterfallStepKind, string> = {
  increase: "var(--color-state-success)",
  decrease: "var(--color-state-error)",
  total: "var(--button-primary-default-bg)",
  subtotal: "var(--color-accent-lavender-40)",
};

const DEFAULT_KIND_LABELS: Record<WaterfallStepKind, string> = {
  increase: "Increase",
  decrease: "Decrease",
  total: "Total",
  subtotal: "Subtotal",
};

export interface WaterfallChartProps
  extends ChartLayoutProps,
    Omit<CartesianAxisProps, "rightYTickFormatter" | "rightYAxisLabel" | "rightYDomain" | "tooltipFormatter"> {
  data: WaterfallChartDataPoint[];
  /** Category field. @default "name" */
  xAxisKey?: string;
  /** Delta / total value field. @default "value" */
  valueKey?: string;
  /** Boolean field marking total bars. @default "isTotal" */
  totalKey?: string;
  /** Boolean field marking subtotal bars. @default "isSubtotal" */
  subtotalKey?: string;
  /** `"vertical"` = columns (default), `"horizontal"` = bars growing left→right, categories on the left. */
  orientation?: "vertical" | "horizontal";
  /** @default var(--color-state-success) */
  increaseColor?: string;
  /** @default var(--color-state-error) */
  decreaseColor?: string;
  /** @default var(--button-primary-default-bg) */
  totalColor?: string;
  /** @default var(--color-accent-lavender-40) */
  subtotalColor?: string;
  /** Per-bar colour; return `undefined` to fall back to `colorKey` → kind colour. */
  getBarColor?: (step: WaterfallStep, index: number) => string | undefined;
  /** Datum field holding a per-bar colour. @default "color" */
  colorKey?: string;
  /** Step lines joining each bar's end to the next bar. @default true */
  showConnectors?: boolean;
  /** @default var(--color-border-strong) */
  connectorColor?: string;
  /** Dash pattern, e.g. `"4 3"` (dashed) or `"1 3"` (dotted). Solid when omitted. */
  connectorDasharray?: string;
  /** @default 1 */
  connectorWidth?: number;
  /** Max bar thickness in px. @default 40 */
  barSize?: number;
  /** Gap between categories (px or `"20%"` of the slot). @default "20%" */
  barCategoryGap?: number | string;
  /** Corner radius. @default 2 */
  radius?: number;
  /** Outline colour for every bar. */
  barStroke?: string;
  /** Horizontal orientation: px reserved for category labels on the left. @default 80 */
  categoryAxisWidth?: number;
  /** Label text per bar (wins over `showDataLabels.formatter`), e.g. `(25)` for decreases. */
  dataLabelFormatter?: (step: WaterfallStep) => string;
  /** Label colour per bar (e.g. negatives in red); `undefined` = default. */
  dataLabelColor?: (step: WaterfallStep) => string | undefined;
  /** Legend / tooltip names per kind. */
  kindLabels?: Partial<Record<WaterfallStepKind, string>>;
  /** Add a "Running total" row to the tooltip of increase / decrease bars. @default true */
  showRunningTotal?: boolean;
  /** @default "Running total" */
  runningTotalLabel?: string;
  /** Tooltip value text per bar (wins over `valueFormatter`). */
  tooltipFormatter?: (step: WaterfallStep) => string;
}

const WaterfallChartComponent: React.FC<WaterfallChartProps> = (props) => {
  const {
    data,
    xAxisKey = "name",
    valueKey = "value",
    totalKey = "isTotal",
    subtotalKey = "isSubtotal",
    orientation = "vertical",
    increaseColor,
    decreaseColor,
    totalColor,
    subtotalColor,
    getBarColor,
    colorKey = "color",
    showConnectors = true,
    connectorColor = "var(--color-border-strong)",
    connectorDasharray,
    connectorWidth = 1,
    barSize = 40,
    barCategoryGap = "20%",
    radius = 2,
    barStroke,
    categoryAxisWidth = 80,
    dataLabelFormatter,
    dataLabelColor,
    kindLabels,
    showRunningTotal = true,
    runningTotalLabel = "Running total",
    tooltipFormatter,
    showDataLabels,
    showXAxis = true,
    xAxisLabel,
    yAxisLabel,
    yDomain,
    gridLines,
    width = "100%",
    height = 300,
    margin,
    showGrid = true,
    gridColor,
    showTooltip = true,
    showLegend = true,
    legendPosition = "bottom",
    theme = "light",
    tooltipFollowPointer = true,
    tooltipAnimation = true,
    chartAnimation = true,
    ariaLabel,
    className = "",
    style = {},
    xTickAngle = 0,
    xTickInterval = 0,
    yTickCount = 5,
    xTickFormatter,
  } = props;

  const horizontal = orientation === "horizontal";
  const axes = resolveAxes({ ...props, tooltipFormatter: undefined }, []);
  const steps = useMemo(
    () => computeWaterfallSteps(data, { xAxisKey, valueKey, totalKey, subtotalKey }),
    [data, xAxisKey, valueKey, totalKey, subtotalKey],
  );

  const animCfg = resolveChartAnimation(chartAnimation, "bar");
  const animKey = useMemo(
    () => `${steps.length}-${steps.map((s) => `${s.kind}:${s.value}`).join(",")}-${horizontal}`,
    [steps, horizontal],
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);

  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor ?? themeColors.gridColor;
  const containerRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{
    pointerX: number;
    pointerY: number;
    cw: number;
    ch: number;
    label: string;
    items: ChartTooltipItem[];
  } | null>(null);

  const kindColor: Record<WaterfallStepKind, string> = {
    increase: increaseColor ?? DEFAULT_KIND_COLORS.increase,
    decrease: decreaseColor ?? DEFAULT_KIND_COLORS.decrease,
    total: totalColor ?? DEFAULT_KIND_COLORS.total,
    subtotal: subtotalColor ?? totalColor ?? DEFAULT_KIND_COLORS.subtotal,
  };
  const kindLabel = (k: WaterfallStepKind) => kindLabels?.[k] ?? DEFAULT_KIND_LABELS[k];
  const colorOf = (st: WaterfallStep, i: number): string => {
    const custom = getBarColor?.(st, i);
    if (custom) return custom;
    const keyed = st.datum[colorKey];
    if (typeof keyed === "string" && keyed) return keyed;
    return kindColor[st.kind];
  };

  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const leftTitle = horizontal ? xAxisLabel : yAxisLabel;
  const bottomTitle = horizontal ? yAxisLabel : xAxisLabel;
  const m = {
    top: margin?.top ?? (showDataLabels && !horizontal ? 20 : 10),
    right: margin?.right ?? (showDataLabels && horizontal ? 48 : 20),
    bottom: margin?.bottom ?? 30 + (bottomTitle ? AXIS_TITLE_PAD : 0),
    left: margin?.left ?? (horizontal ? categoryAxisWidth : 40) + (leftTitle ? AXIS_TITLE_PAD : 0),
  };
  const innerW = w - m.left - m.right;
  const innerH = h - m.top - m.bottom;
  const n = Math.max(1, steps.length);

  let lo = 0;
  let hi = 0;
  steps.forEach((st) => {
    lo = Math.min(lo, st.start, st.end);
    hi = Math.max(hi, st.start, st.end);
  });
  if (lo === hi) hi = lo + 1;
  const valueRange: [number, number] = horizontal ? [0, innerW] : [innerH, 0];
  const axis = buildValueAxis([lo, hi], valueRange, axes.showYAxis, yTickCount, yDomain);

  const bandLen = horizontal ? innerH : innerW;
  const slot = bandLen / n;
  const catGap =
    typeof barCategoryGap === "string" && barCategoryGap.endsWith("%")
      ? slot * (parseFloat(barCategoryGap) / 100)
      : typeof barCategoryGap === "number"
        ? barCategoryGap
        : 8;
  const bw = Math.max(2, Math.min(barSize, slot - catGap));

  const label = resolveDataLabel(undefined, showDataLabels, valueKey, {
    position: horizontal ? "right" : "top",
    format: (v, k) => (axes.valueFormatter ? axes.valueFormatter(v, k) : defaultFormatNumber(v)),
  });

  const bars = steps.map((st, i) => {
    const growth = animCfg.barStagger ? barProgressForIndex(progress, i, n, true) : progress;
    const a = axis.scale(st.start);
    const b = axis.scale(st.start + (st.end - st.start) * growth);
    const bandStart = (horizontal ? m.top : m.left) + i * slot + (slot - bw) / 2;
    const rect = horizontal
      ? { x: m.left + Math.min(a, b), y: bandStart, w: Math.abs(b - a), h: bw }
      : { x: bandStart, y: m.top + Math.min(a, b), w: bw, h: Math.abs(b - a) };
    return { st, i, rect, fill: colorOf(st, i) };
  });

  const centers = steps.map((_, i) => (horizontal ? m.top : m.left) + (i + 0.5) * slot);
  const categoryLabels = useMemo(
    () => steps.map((st, i) => (xTickFormatter ? xTickFormatter(st.datum[xAxisKey] as string | number | undefined, i) : st.label)),
    [steps, xAxisKey, xTickFormatter],
  );

  const { valueFormatter, labelFormat } = axes;
  const fmtStep = useCallback(
    (st: WaterfallStep) =>
      tooltipFormatter ? tooltipFormatter(st) : valueFormatter ? valueFormatter(st.value, valueKey) : defaultFormatNumber(st.value),
    [tooltipFormatter, valueFormatter, valueKey],
  );

  const handleMove = useCallback(
    (e: React.MouseEvent<SVGElement>, i: number) => {
      if (!showTooltip || !containerRef.current) return;
      const box = containerRef.current.getBoundingClientRect();
      const st = steps[i];
      if (!st) return;
      const items: ChartTooltipItem[] = [
        { name: kindLabels?.[st.kind] ?? DEFAULT_KIND_LABELS[st.kind], value: st.value, color: colorOf(st, i), displayValue: fmtStep(st) },
      ];
      if (showRunningTotal && (st.kind === "increase" || st.kind === "decrease")) {
        items.push({
          name: runningTotalLabel,
          value: st.running,
          color: kindColor.total,
          displayValue: valueFormatter ? valueFormatter(st.running, valueKey) : defaultFormatNumber(st.running),
        });
      }
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: labelFormat ? labelFormat(st.datum[xAxisKey] as string | number | undefined, st.datum as ChartDataPoint, st.index) : st.label,
        items,
      });
    },
    // colorOf / kindColor derive from the colour props listed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, steps, kindLabels, fmtStep, showRunningTotal, runningTotalLabel, valueFormatter, valueKey, labelFormat, xAxisKey, getBarColor, colorKey, increaseColor, decreaseColor, totalColor, subtotalColor],
  );

  const valueGrid = axes.showYAxis ? axis.ticks.map((t) => axis.scale(t)) : [0.25, 0.5, 0.75].map((t) => (horizontal ? innerW : innerH) * t);
  const grid = gridFlags(gridLines, { horizontal: !horizontal, vertical: horizontal });
  const showValueGrid = horizontal ? grid.vertical : grid.horizontal;
  const showCategoryGrid = horizontal ? grid.horizontal : grid.vertical;
  const tickIdx = horizontal ? steps.map((_, i) => i) : xTickIndices(categoryLabels, xTickInterval, slot, xTickAngle);
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  const kindsPresent = new Set(steps.map((s) => s.kind));
  const legendKinds: WaterfallStepKind[] = ["increase", "decrease", "total", ...(kindsPresent.has("subtotal") ? (["subtotal"] as const) : [])];

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        width: typeof width === "string" ? width : w,
        height: typeof height === "string" ? height : h,
        position: "relative",
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMid meet"
        role={ariaLabel ? "img" : undefined}
        aria-label={ariaLabel}
        onMouseLeave={() => setTooltip(null)}
      >
        {showGrid && (
          <g stroke={gridStroke} strokeDasharray="3 3" strokeOpacity={0.6}>
            {showValueGrid &&
              valueGrid.map((g) =>
                horizontal ? (
                  <line key={g} x1={m.left + g} y1={m.top} x2={m.left + g} y2={m.top + innerH} />
                ) : (
                  <line key={g} x1={m.left} y1={m.top + g} x2={m.left + innerW} y2={m.top + g} />
                ),
              )}
            {showCategoryGrid &&
              centers.map((c, i) =>
                horizontal ? (
                  <line key={`c${i}`} x1={m.left} y1={c} x2={m.left + innerW} y2={c} />
                ) : (
                  <line key={`c${i}`} x1={c} y1={m.top} x2={c} y2={m.top + innerH} />
                ),
              )}
          </g>
        )}
        {showTooltip && (
          <g className="ds-chart-waterfall-bands" fill="transparent">
            {steps.map((_, i) =>
              horizontal ? (
                <rect key={i} x={m.left} y={m.top + i * slot} width={innerW} height={slot} onMouseMove={(e) => handleMove(e, i)} />
              ) : (
                <rect key={i} x={m.left + i * slot} y={m.top} width={slot} height={innerH} onMouseMove={(e) => handleMove(e, i)} />
              ),
            )}
          </g>
        )}
        {bars.map(({ st, i, rect, fill }) => (
          <rect
            key={i}
            data-testid="ds-chart-waterfall-bar"
            data-kind={st.kind}
            x={rect.x}
            y={rect.y}
            width={Math.max(0, rect.w)}
            height={Math.max(0, rect.h)}
            rx={radius}
            ry={radius}
            fill={fill}
            stroke={barStroke}
            onMouseMove={(e) => handleMove(e, i)}
          />
        ))}
        {showConnectors && steps.length > 1 && (
          <g
            className="ds-chart-waterfall-connectors"
            stroke={connectorColor}
            strokeWidth={connectorWidth}
            strokeDasharray={connectorDasharray}
            opacity={progress}
            pointerEvents="none"
          >
            {bars.slice(0, -1).map(({ st, rect }, k) => {
              const next = bars[k + 1].rect;
              const level = axis.scale(st.running);
              return horizontal ? (
                <line key={k} data-testid="ds-chart-waterfall-connector" x1={m.left + level} y1={rect.y + rect.h} x2={m.left + level} y2={next.y} />
              ) : (
                <line key={k} data-testid="ds-chart-waterfall-connector" x1={rect.x + rect.w} y1={m.top + level} x2={next.x} y2={m.top + level} />
              );
            })}
          </g>
        )}
        {label && (
          <g className="ds-chart-data-labels" opacity={Math.min(1, progress * 1.5)}>
            {bars.map(({ st, i, rect }) => {
              const datum = st.datum as ChartDataPoint;
              const text = dataLabelFormatter ? dataLabelFormatter(st) : label.text(st.value, datum, st.index);
              return (
                <DataLabelText
                  key={`l-${i}`}
                  text={text}
                  placement={barLabelPlacement(rect, label.position, label.offset, horizontal, st.end < st.start)}
                  fontSize={label.fontSize}
                  fontWeight={label.fontWeight}
                  color={dataLabelColor?.(st) ?? label.color(st.value, datum, st.index)}
                />
              );
            })}
          </g>
        )}
        {horizontal ? (
          <>
            {showXAxis && (
              <g className="ds-chart-category-axis" fill={themeColors.axisText} fontSize={11} textAnchor="end">
                {steps.map((_, i) => (
                  <text key={i} x={m.left - 6} y={centers[i]} dominantBaseline="middle">
                    {categoryLabels[i]}
                  </text>
                ))}
              </g>
            )}
            {axes.showYAxis && (
              <g className="ds-chart-value-axis" fill={themeColors.axisText} fontSize={11} textAnchor="middle">
                {axis.ticks.map((t) => (
                  <text key={t} x={m.left + axis.scale(t)} y={m.top + innerH + 16}>
                    {axes.leftTickFormat(t)}
                  </text>
                ))}
              </g>
            )}
          </>
        ) : (
          <>
            {axes.showYAxis && (
              <YAxisLabels
                ticks={axis.ticks}
                scale={(v) => m.top + axis.scale(v)}
                x={m.left}
                side="left"
                format={axes.leftTickFormat}
                color={themeColors.axisText}
              />
            )}
            {showXAxis && (
              <XAxisLabels
                positions={centers}
                labels={categoryLabels}
                indices={tickIdx}
                y={m.top + innerH + 16}
                angle={xTickAngle}
                color={themeColors.axisText}
              />
            )}
          </>
        )}
        <AxisTitle text={bottomTitle} side="bottom" plot={plotBox} width={w} height={h} color={themeColors.axisText} />
        <AxisTitle text={leftTitle} side="left" plot={plotBox} width={w} height={h} color={themeColors.axisText} />
      </svg>
      {showTooltip && tooltip && (
        <ChartTooltip
          theme={theme}
          open
          pointerX={tooltip.pointerX}
          pointerY={tooltip.pointerY}
          containerWidth={tooltip.cw}
          containerHeight={tooltip.ch}
          label={tooltip.label}
          items={tooltip.items}
          animation={tooltipAnimation}
          followPointer={tooltipFollowPointer}
        />
      )}
      {showLegend && (
        <ChartLegend
          position={legendPosition}
          textColor={themeColors.legendText}
          items={legendKinds.map((k) => ({ key: k, label: kindLabel(k), color: kindColor[k], shape: "square" as const }))}
        />
      )}
    </div>
  );
};

/**
 * Waterfall (bridge) chart: signed deltas with an automatic running total, optional total /
 * subtotal bars, increase / decrease / total colours, connector lines and data labels.
 */
const WaterfallChart = React.memo(WaterfallChartComponent);
WaterfallChart.displayName = "WaterfallChart";
export default WaterfallChart;
