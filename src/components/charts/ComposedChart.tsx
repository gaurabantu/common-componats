"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import type { CartesianAxisProps, ChartDataPoint, ChartDataSeries, ChartLayoutProps, ChartTooltipItem } from "./Chart.types";
import { CHART_COLORS, CHART_THEME_COLORS } from "./Chart.types";
import { AnimatedLineStroke } from "./chartPrimitives";
import { ChartTooltip } from "./ChartTooltip";
import { resolveChartAnimation, useChartAnimationProgress } from "./useChartAnimation";
import { linePath } from "./utils";
import {
  AXIS_TITLE_PAD,
  AxisTitle,
  ChartLegend,
  XAxisLabels,
  YAxisLabels,
  buildValueAxis,
  defaultFormatNumber,
  gridFlags,
  isMissing,
  num,
  resolveAxes,
  tooltipLabel,
  xTickIndices,
} from "./cartesian";
import {
  ChartSymbol,
  DataLabelText,
  barLabelPlacement,
  pointLabelPlacement,
  resolveDataLabel,
  type ResolvedDataLabel,
} from "./chartMarks";

type Curve = "linear" | "monotone" | "step" | "stepBefore" | "stepAfter";

/** How a ComposedChart series is drawn. */
export type ComposedSeriesType = "bar" | "line" | "area" | "range";

export interface ComposedChartSeries extends ChartDataSeries {
  /**
   * - `bar` — grouped (or `stackedBars`) bars
   * - `line` — line (use `strokeDasharray` for dashed)
   * - `area` — filled area down to the zero line
   * - `range` — confidence / min–max band filled **between `dataKey` (lower) and `upperDataKey` (upper)**
   */
  type: ComposedSeriesType;
  /** `range` only: datum key of the upper bound (`dataKey` is the lower bound). */
  upperDataKey?: string;
  /** Fill opacity for `area` (default 0.3) and `range` (default 0.2) series. */
  fillOpacity?: number;
  /** Per-series curve for `line` / `area` / `range` (defaults to the chart `curve`). */
  curve?: Curve;
  /** Dots on `line` series (defaults to the chart `showDots`). */
  showDots?: boolean;
}

export interface ComposedChartProps extends ChartLayoutProps, CartesianAxisProps {
  data: ChartDataPoint[];
  xAxisKey?: string;
  series: ComposedChartSeries[];
  colors?: string[];
  curve?: Curve;
  /** @default true */
  showDots?: boolean;
  dotSize?: number;
  strokeWidth?: number;
  barSize?: number;
  barGap?: number;
  barCategoryGap?: number | string;
  radius?: number;
  /** Stack all `bar` series that share an axis. */
  stackedBars?: boolean;
  /**
   * Per-bar colour for `bar` series (recharts `<Cell>`). Return `undefined` to fall back to
   * `colorKey` → `series.color` → `colors`.
   */
  getBarColor?: (datum: ChartDataPoint, index: number, dataKey: string) => string | undefined;
  /** Datum field holding a per-bar colour (used when `getBarColor` is unset / returns undefined). */
  colorKey?: string;
  /** Outline colour for every bar. */
  barStroke?: string;
  /** Radius of the highlighted line / area dot at the hovered x. @default dotSize + 3 */
  activeDotSize?: number;
  /**
   * How missing / null / non-numeric values are drawn: `"zero"` (default) plots 0; `"skip"` draws
   * no bar, breaks lines (see `connectNulls`) and omits the tooltip row.
   */
  missingValues?: "zero" | "skip";
  /** With `missingValues="skip"`, join lines across gaps. @default false */
  connectNulls?: boolean;
}

const ComposedChartComponent: React.FC<ComposedChartProps> = (props) => {
  const {
    data,
    xAxisKey = "name",
    series,
    colors = CHART_COLORS,
    curve = "monotone",
    showDots = true,
    dotSize = 3,
    strokeWidth = 2,
    barSize = 24,
    barGap = 4,
    barCategoryGap = "10%",
    radius = 4,
    stackedBars = false,
    getBarColor,
    colorKey,
    barStroke,
    activeDotSize,
    missingValues = "zero",
    connectNulls = false,
    showXAxis = true,
    xAxisLabel,
    yAxisLabel,
    rightYAxisLabel,
    yDomain,
    rightYDomain,
    gridLines,
    showDataLabels,
    ariaLabel,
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
    showCrosshair = true,
    chartAnimation = true,
    className = "",
    style = {},
    xTickAngle = 0,
    xTickInterval = 0,
    yTickCount = 5,
    xTickFormatter,
  } = props;

  const axes = resolveAxes(props, series);
  const animCfg = resolveChartAnimation(chartAnimation, "line");
  const animKey = useMemo(
    () => `${data.length}-${series.map((s) => `${s.type}:${s.dataKey}`).join(",")}-${xAxisKey}`,
    [data.length, series, xAxisKey],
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
    activeIndex: number;
  } | null>(null);

  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const rightTitle = axes.hasRight ? rightYAxisLabel : undefined;
  const m = {
    top: margin?.top ?? 10,
    right: margin?.right ?? (axes.hasRight && axes.showYAxis ? 48 : 20) + (rightTitle ? AXIS_TITLE_PAD : 0),
    bottom: margin?.bottom ?? 30 + (xAxisLabel ? AXIS_TITLE_PAD : 0),
    left: margin?.left ?? 40 + (yAxisLabel ? AXIS_TITLE_PAD : 0),
  };
  const skipMissing = missingValues === "skip";
  const missing = (row: ChartDataPoint, key: string) => skipMissing && isMissing(row, key);
  const innerW = w - m.left - m.right;
  const innerH = h - m.top - m.bottom;
  const n = Math.max(1, data.length);
  const slot = innerW / n;
  const centers = data.map((_, i) => m.left + (i + 0.5) * slot);

  const sideOf = (s: ComposedChartSeries): "left" | "right" => (axes.hasRight && s.yAxis === "right" ? "right" : "left");
  const colorOf = (s: ComposedChartSeries, i: number) => s.color ?? colors[i % colors.length];

  const extentFor = (side: "left" | "right"): [number, number] => {
    let lo = Infinity;
    let hi = -Infinity;
    const ss = series.filter((s) => sideOf(s) === side);
    if (ss.length === 0) return [0, 1];
    const push = (v: number) => {
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    };
    if (ss.some((s) => s.type === "bar" || s.type === "area")) push(0);
    for (const row of data) {
      let pos = 0;
      let neg = 0;
      for (const s of ss) {
        const v = num(row, s.dataKey);
        if (s.type === "bar" && stackedBars) {
          if (v >= 0) pos += v;
          else neg += v;
        } else push(v);
        if (s.type === "range" && s.upperDataKey) push(num(row, s.upperDataKey));
      }
      if (stackedBars) {
        push(pos);
        push(neg);
      }
    }
    if (lo === Infinity) return [0, 1];
    if (lo === hi) hi = lo + 1;
    return [lo, hi];
  };

  const leftAxis = buildValueAxis(extentFor("left"), [innerH, 0], axes.showYAxis, yTickCount, yDomain);
  const rightAxis = axes.hasRight
    ? buildValueAxis(extentFor("right"), [innerH, 0], axes.showYAxis, yTickCount, rightYDomain)
    : leftAxis;
  const labelOf = series.map((s) =>
    s.type === "range"
      ? null
      : resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
          position: s.type === "bar" ? (stackedBars ? "center" : "outside") : "top",
          format: (v, k) => (axes.valueFormatter ? axes.valueFormatter(v, k) : defaultFormatNumber(v)),
        }),
  );
  const axisOf = (s: ComposedChartSeries) => (sideOf(s) === "right" ? rightAxis : leftAxis);
  const yOf = (s: ComposedChartSeries, v: number) => m.top + axisOf(s).scale(v);
  const zeroY = (s: ComposedChartSeries) => {
    const [d0, d1] = axisOf(s).domain;
    return yOf(s, Math.min(Math.max(0, d0), d1));
  };

  // ---- bars ----
  const barSeries = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "bar");
  const stackSides = Array.from(new Set(barSeries.map(({ s }) => sideOf(s))));
  const barsPerGroup = stackedBars ? stackSides.length : barSeries.length;
  const catGap =
    typeof barCategoryGap === "string" && barCategoryGap.endsWith("%")
      ? slot * (parseFloat(barCategoryGap) / 100)
      : typeof barCategoryGap === "number"
        ? barCategoryGap
        : 8;
  const barWidth = Math.min(barSize, Math.max(2, (slot - catGap - (barsPerGroup - 1) * barGap) / Math.max(1, barsPerGroup)));
  const totalBarWidth = barsPerGroup * barWidth + Math.max(0, barsPerGroup - 1) * barGap;
  const barFill = (row: ChartDataPoint, idx: number, s: ComposedChartSeries, i: number): string => {
    const custom = getBarColor?.(row, idx, s.dataKey);
    if (custom) return custom;
    if (colorKey) {
      const c = row[colorKey];
      if (typeof c === "string" && c) return c;
    }
    return colorOf(s, i);
  };
  const bars: {
    key: string;
    idx: number;
    x: number;
    y: number;
    w: number;
    h: number;
    fill: string;
    value: number;
    label: ResolvedDataLabel | null;
  }[] = [];
  data.forEach((row, idx) => {
    const cumPos: Record<string, number> = {};
    const cumNeg: Record<string, number> = {};
    barSeries.forEach(({ s, i }, bi) => {
      if (missing(row, s.dataKey)) return;
      const v = num(row, s.dataKey);
      const side = sideOf(s);
      let v0 = 0;
      let pos = bi;
      if (stackedBars) {
        pos = stackSides.indexOf(side);
        if (v >= 0) {
          v0 = cumPos[side] ?? 0;
          cumPos[side] = v0 + v;
        } else {
          v0 = cumNeg[side] ?? 0;
          cumNeg[side] = v0 + v;
        }
      }
      const a = yOf(s, v0 * progress);
      const b = yOf(s, (v0 + v) * progress);
      bars.push({
        key: `${idx}-${s.dataKey}`,
        idx,
        x: m.left + idx * slot + (slot - totalBarWidth) / 2 + pos * (barWidth + barGap),
        y: Math.min(a, b),
        w: barWidth,
        h: Math.abs(b - a),
        fill: barFill(row, idx, s, i),
        value: v,
        label: labelOf[i],
      });
    });
  });

  const pts = (s: ComposedChartSeries, key: string) =>
    data.map((row, i) => ({ x: centers[i], y: yOf(s, num(row, key)), i, missing: missing(row, key) }));
  /** Line path honouring missing values: runs broken at gaps, or joined with `connectNulls`. */
  const gappedPath = (p: ReturnType<typeof pts>, c: Curve) => {
    if (!skipMissing) return linePath(p, c);
    if (connectNulls) return linePath(p.filter((q) => !q.missing), c);
    const runs: ReturnType<typeof pts>[] = [];
    let run: ReturnType<typeof pts> = [];
    p.forEach((q) => {
      if (q.missing) {
        if (run.length) runs.push(run);
        run = [];
      } else run.push(q);
    });
    if (run.length) runs.push(run);
    return runs.map((r) => linePath(r, c)).join(" ");
  };

  const xLabels = useMemo(
    () => data.map((d, i) => (xTickFormatter ? xTickFormatter(d[xAxisKey], i) : String(d[xAxisKey] ?? ""))),
    [data, xAxisKey, xTickFormatter],
  );

  const { valueFormatter, labelFormat, tooltipFormatter } = axes;
  const fmt = useCallback(
    (v: number, key: string) => (valueFormatter ? valueFormatter(v, key) : undefined),
    [valueFormatter],
  );

  const handleMove = useCallback(
    (e: React.MouseEvent<SVGElement>, idx: number) => {
      if (!showTooltip || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const row = data[idx];
      const items: ChartTooltipItem[] = [];
      series.forEach((s, i) => {
        if (missing(row, s.dataKey)) return;
        const v = num(row, s.dataKey);
        if (s.type === "range" && s.upperDataKey) {
          const hi = num(row, s.upperDataKey);
          items.push({
            name: s.name ?? `${s.dataKey}–${s.upperDataKey}`,
            value: v,
            color: colorOf(s, i),
            displayValue: `${fmt(v, s.dataKey) ?? v} – ${fmt(hi, s.upperDataKey) ?? hi}`,
          });
          return;
        }
        items.push({
          name: s.name ?? s.dataKey,
          value: v,
          color: s.type === "bar" ? barFill(row, idx, s, i) : colorOf(s, i),
          displayValue: tooltipFormatter ? tooltipFormatter(v, s.dataKey, row, idx) : fmt(v, s.dataKey),
        });
      });
      setTooltip({
        pointerX: e.clientX - rect.left,
        pointerY: e.clientY - rect.top,
        cw: rect.width,
        ch: rect.height,
        label: tooltipLabel(row, idx, xAxisKey, labelFormat),
        items,
        activeIndex: idx,
      });
    },
    // colorOf is derived from series/colors
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, data, series, colors, xAxisKey, labelFormat, fmt, tooltipFormatter, skipMissing, getBarColor, colorKey],
  );

  const gridYs = axes.showYAxis ? leftAxis.ticks.map((t) => leftAxis.scale(t)) : [0.25, 0.5, 0.75].map((t) => innerH * t);
  const tickIdx = xTickIndices(xLabels, xTickInterval, slot, xTickAngle);
  const grid = gridFlags(gridLines, { horizontal: true, vertical: false });
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };

  const ordered = (type: ComposedSeriesType) => series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === type);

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
            {grid.horizontal &&
              gridYs.map((gy) => <line key={gy} x1={m.left} y1={m.top + gy} x2={m.left + innerW} y2={m.top + gy} />)}
            {grid.vertical && centers.map((c, i) => <line key={`v${i}`} x1={c} y1={m.top} x2={c} y2={m.top + innerH} />)}
          </g>
        )}
        {showTooltip && (
          <g fill="transparent">
            {data.map((_, idx) => (
              <rect key={idx} x={m.left + idx * slot} y={m.top} width={slot} height={innerH} onMouseMove={(e) => handleMove(e, idx)} />
            ))}
          </g>
        )}
        {ordered("range").map(({ s, i }) => {
          if (!s.upperDataKey) return null;
          const c = s.curve ?? curve;
          const keep = (_: unknown, k: number) => !missing(data[k], s.dataKey) && !missing(data[k], s.upperDataKey!);
          const upper = pts(s, s.upperDataKey).filter(keep);
          const lower = pts(s, s.dataKey).filter(keep);
          if (upper.length === 0) return null;
          const upperD = linePath(upper, c);
          const lowerRev = linePath([...lower].reverse(), c).replace(/^M/, "L");
          return (
            <path
              key={`range-${s.dataKey}`}
              data-series-type="range"
              d={`${upperD} ${lowerRev} Z`}
              fill={colorOf(s, i)}
              fillOpacity={(s.fillOpacity ?? 0.2) * progress}
              stroke="none"
              pointerEvents="none"
            />
          );
        })}
        {ordered("area").map(({ s, i }) => {
          const c = s.curve ?? curve;
          const p = pts(s, s.dataKey).filter((q) => !q.missing);
          if (p.length === 0) return null;
          const base = zeroY(s);
          const d = `${linePath(p, c)} L ${p[p.length - 1].x} ${base} L ${p[0].x} ${base} Z`;
          return (
            <g key={`area-${s.dataKey}`} data-series-type="area" pointerEvents="none">
              <path d={d} fill={colorOf(s, i)} fillOpacity={(s.fillOpacity ?? 0.3) * progress} stroke="none" />
              <AnimatedLineStroke pathD={linePath(p, c)} progress={progress} color={colorOf(s, i)} strokeWidth={s.strokeWidth ?? strokeWidth} />
            </g>
          );
        })}
        {bars.map((b) => (
            <rect
              key={b.key}
              data-series-type="bar"
              x={b.x}
              y={b.y}
              width={b.w}
              height={Math.max(0, b.h)}
              fill={b.fill}
              stroke={barStroke}
              rx={radius}
              ry={radius}
              onMouseMove={(e) => handleMove(e, b.idx)}
            />
        ))}
        {ordered("line").map(({ s, i }) => {
          const p = pts(s, s.dataKey);
          const d = gappedPath(p, s.curve ?? curve);
          const color = colorOf(s, i);
          const sw = s.strokeWidth ?? strokeWidth;
          const r = s.dotSize ?? dotSize;
          return (
            <g key={`line-${s.dataKey}`} data-series-type="line" pointerEvents="none">
              {s.strokeDasharray ? (
                <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={s.strokeDasharray} opacity={progress} />
              ) : (
                <AnimatedLineStroke pathD={d} progress={progress} color={color} strokeWidth={sw} />
              )}
              {(s.showDots ?? showDots) &&
                p.map((pt, k) =>
                  pt.missing ? null : s.dotShape && s.dotShape !== "circle" ? (
                    <ChartSymbol
                      key={k}
                      shape={s.dotShape}
                      cx={pt.x}
                      cy={pt.y}
                      size={r}
                      fill={color}
                      stroke={themeColors.tooltipBg}
                      strokeWidth={1}
                      opacity={Math.min(1, progress * 2.5)}
                    />
                  ) : (
                    <circle key={k} cx={pt.x} cy={pt.y} r={r} fill={color} stroke={themeColors.tooltipBg} strokeWidth={1} opacity={Math.min(1, progress * 2.5)} />
                  ),
                )}
            </g>
          );
        })}
        {labelOf.some(Boolean) && (
          <g className="ds-chart-data-labels" opacity={Math.min(1, progress * 1.5)}>
            {bars.map((b) => {
              if (!b.label) return null;
              const row = data[b.idx];
              return (
                <DataLabelText
                  key={`l-${b.key}`}
                  text={b.label.text(b.value, row, b.idx)}
                  placement={barLabelPlacement(b, b.label.position, b.label.offset, false, b.value < 0)}
                  fontSize={b.label.fontSize}
                  fontWeight={b.label.fontWeight}
                  color={b.label.color(b.value, row, b.idx)}
                />
              );
            })}
            {series.map((s, i) => {
              const label = labelOf[i];
              if (!label || s.type === "bar") return null;
              const lift = s.type === "line" && (s.showDots ?? showDots) ? (s.dotSize ?? dotSize) : 0;
              return pts(s, s.dataKey).map((pt) => {
                if (pt.missing) return null;
                const row = data[pt.i];
                const v = num(row, s.dataKey);
                return (
                  <DataLabelText
                    key={`l-${s.type}-${s.dataKey}-${pt.i}`}
                    text={label.text(v, row, pt.i)}
                    placement={pointLabelPlacement(pt.x, pt.y, label.position, label.offset + lift)}
                    fontSize={label.fontSize}
                    fontWeight={label.fontWeight}
                    color={label.color(v, row, pt.i)}
                  />
                );
              });
            })}
          </g>
        )}
        {showTooltip && showCrosshair && tooltip !== null && data.length > 0 && (
          <g className="ds-chart-crosshair" pointerEvents="none">
            <line
              x1={centers[tooltip.activeIndex]}
              y1={m.top}
              x2={centers[tooltip.activeIndex]}
              y2={m.top + innerH}
              stroke={themeColors.gridColor}
              strokeWidth={1}
              strokeDasharray="4 6"
              opacity={0.85}
            />
            {series.map((s, i) =>
              (s.type === "line" || s.type === "area") && !missing(data[tooltip.activeIndex], s.dataKey) ? (
                <circle
                  key={`hit-${s.dataKey}`}
                  cx={centers[tooltip.activeIndex]}
                  cy={yOf(s, num(data[tooltip.activeIndex], s.dataKey))}
                  r={activeDotSize ?? (s.dotSize ?? dotSize) + 3}
                  fill={colorOf(s, i)}
                  stroke={themeColors.tooltipBg}
                  strokeWidth={2}
                />
              ) : null,
            )}
          </g>
        )}
        {axes.showYAxis && (
          <YAxisLabels ticks={leftAxis.ticks} scale={(v) => m.top + leftAxis.scale(v)} x={m.left} side="left" format={axes.leftTickFormat} color={themeColors.axisText} />
        )}
        {axes.showYAxis && axes.hasRight && (
          <YAxisLabels
            ticks={rightAxis.ticks}
            scale={(v) => m.top + rightAxis.scale(v)}
            x={m.left + innerW}
            side="right"
            format={axes.rightTickFormat}
            color={themeColors.axisText}
          />
        )}
        {showXAxis && (
          <XAxisLabels positions={centers} labels={xLabels} indices={tickIdx} y={m.top + innerH + 16} angle={xTickAngle} color={themeColors.axisText} />
        )}
        <AxisTitle text={xAxisLabel} side="bottom" plot={plotBox} width={w} height={h} color={themeColors.axisText} />
        <AxisTitle text={yAxisLabel} side="left" plot={plotBox} width={w} height={h} color={themeColors.axisText} />
        <AxisTitle text={rightTitle} side="right" plot={plotBox} width={w} height={h} color={themeColors.axisText} />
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
          items={series.map((s, i) => ({
            key: `${s.type}-${s.dataKey}`,
            label: s.name ?? s.dataKey,
            color: colorOf(s, i),
            shape: s.type === "line" ? "line" : s.type === "range" ? "band" : "square",
          }))}
        />
      )}
    </div>
  );
};

/**
 * Mixed bar + line + area chart with optional dual Y axes and range (confidence) bands —
 * the native-SVG counterpart of recharts `ComposedChart`.
 */
const ComposedChart = React.memo(ComposedChartComponent);
ComposedChart.displayName = "ComposedChart";
export default ComposedChart;
