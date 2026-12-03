"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import type {
  ChartAxisDomain,
  ChartDataLabelOption,
  ChartDataPoint,
  ChartGridLines,
  ChartLayoutProps,
  ChartMarkerShape,
  ChartTooltipItem,
} from "./Chart.types";
import { CHART_COLORS, CHART_THEME_COLORS } from "./Chart.types";
import { ChartTooltip } from "./ChartTooltip";
import { resolveChartAnimation, useChartAnimationProgress } from "./useChartAnimation";
import {
  AXIS_TITLE_PAD,
  AxisTitle,
  ChartLegend,
  YAxisLabels,
  buildValueAxis,
  defaultFormatNumber,
  gridFlags,
} from "./cartesian";
import { ChartSymbol, DataLabelText, pointLabelPlacement, resolveDataLabel } from "./chartMarks";

/** One scatter / bubble point. */
export interface ScatterChartPoint {
  x: number;
  y: number;
  /** Bubble value (z) — mapped to marker area through `sizeRange` when `bubble` is on. */
  size?: number;
  /** Tooltip heading / label (defaults to the series name). */
  name?: string;
  /** Per-point colour (wins over the series colour). */
  color?: string;
  /** Per-point marker shape. */
  shape?: ChartMarkerShape;
  [key: string]: unknown;
}

export interface ScatterChartSeries {
  /** Legend / tooltip name. */
  name?: string;
  /** Stable key (defaults to the series index). */
  key?: string;
  data: ScatterChartPoint[];
  color?: string;
  /** @default chart `shape` */
  shape?: ChartMarkerShape;
  /** Marker diameter in px for non-bubble charts. @default chart `markerSize` */
  markerSize?: number;
  /** Marker outline colour. */
  stroke?: string;
  /** @default chart `fillOpacity` */
  fillOpacity?: number;
  /** Data labels for this series (wins over the chart `showDataLabels`). */
  dataLabels?: ChartDataLabelOption;
}

export interface ScatterChartProps extends ChartLayoutProps {
  series: ScatterChartSeries[];
  colors?: string[];
  /** Size markers by `point.size` (bubble chart). @default false */
  bubble?: boolean;
  /**
   * Bubble diameters in px for the smallest and largest `size` (area-proportional, like recharts
   * `ZAxis range`). @default [8, 40]
   */
  sizeRange?: [number, number];
  /** `size` values mapped to `sizeRange` (defaults to the data extent). */
  sizeDomain?: [number, number];
  /** Default marker shape. @default "circle" */
  shape?: ChartMarkerShape;
  /** Default marker diameter in px (scatter). @default 10 */
  markerSize?: number;
  /** Default marker outline colour. */
  markerStroke?: string;
  /** Marker fill opacity. @default 0.85 (0.6 for bubbles) */
  fillOpacity?: number;
  /** Per-point colour; return `undefined` to fall back to `point.color` → series colour. */
  getPointColor?: (point: ScatterChartPoint, index: number, seriesIndex: number) => string | undefined;
  /** Fixed / partial X domain. */
  xDomain?: ChartAxisDomain;
  /** Fixed / partial Y domain. */
  yDomain?: ChartAxisDomain;
  /** @default 5 */
  xTickCount?: number;
  /** @default 5 */
  yTickCount?: number;
  xTickFormatter?: (value: number) => string;
  yTickFormatter?: (value: number) => string;
  /** Show X tick labels. @default true */
  showXAxis?: boolean;
  /** Show Y tick labels. @default true */
  showYAxis?: boolean;
  /** X axis title (also the tooltip name of X unless `xName` is set). */
  xAxisLabel?: string;
  /** Y axis title (also the tooltip name of Y unless `yName` is set). */
  yAxisLabel?: string;
  /** Tooltip row names. @default xAxisLabel ?? "X", yAxisLabel ?? "Y", "Size" */
  xName?: string;
  yName?: string;
  sizeName?: string;
  /** Tooltip heading per point. Defaults to `point.name ?? series.name`. */
  tooltipLabelFormatter?: (point: ScatterChartPoint, series: ScatterChartSeries) => string;
  /** Tooltip values per field. Defaults to the tick formatters / locale number. */
  tooltipValueFormatter?: (value: number, field: "x" | "y" | "size", point: ScatterChartPoint) => string;
  /** Physical grid directions when `showGrid` is on. @default "both" */
  gridLines?: ChartGridLines;
  /**
   * Labels next to each marker. The config formatter receives `(y, point, index, "y")`; default
   * text is `point.name`, falling back to the Y value.
   */
  showDataLabels?: ChartDataLabelOption;
}

const ScatterChartComponent: React.FC<ScatterChartProps> = ({
  series,
  colors = CHART_COLORS,
  bubble = false,
  sizeRange = [8, 40],
  sizeDomain,
  shape = "circle",
  markerSize = 10,
  markerStroke,
  fillOpacity,
  getPointColor,
  xDomain,
  yDomain,
  xTickCount = 5,
  yTickCount = 5,
  xTickFormatter,
  yTickFormatter,
  showXAxis = true,
  showYAxis = true,
  xAxisLabel,
  yAxisLabel,
  xName,
  yName,
  sizeName = "Size",
  tooltipLabelFormatter,
  tooltipValueFormatter,
  gridLines = "both",
  showDataLabels,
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
}) => {
  const animCfg = resolveChartAnimation(chartAnimation, "pie");
  const animKey = useMemo(() => series.map((s) => `${s.key ?? s.name}:${s.data.length}`).join(","), [series]);
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);

  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor ?? themeColors.gridColor;
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{
    pointerX: number;
    pointerY: number;
    cw: number;
    ch: number;
    label: string;
    items: ChartTooltipItem[];
  } | null>(null);

  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const m = {
    top: margin?.top ?? 10,
    right: margin?.right ?? 20,
    bottom: margin?.bottom ?? 30 + (xAxisLabel ? AXIS_TITLE_PAD : 0),
    left: margin?.left ?? 48 + (yAxisLabel ? AXIS_TITLE_PAD : 0),
  };
  const innerW = w - m.left - m.right;
  const innerH = h - m.top - m.bottom;

  const all = series.flatMap((s) => s.data).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const ext = (vals: number[]): [number, number] => {
    if (vals.length === 0) return [0, 1];
    let lo = Math.min(...vals);
    let hi = Math.max(...vals);
    if (lo === hi) {
      lo -= 1;
      hi += 1;
    }
    return [lo, hi];
  };
  const xAxis = buildValueAxis(ext(all.map((p) => p.x)), [0, innerW], true, xTickCount, xDomain);
  const yAxis = buildValueAxis(ext(all.map((p) => p.y)), [innerH, 0], true, yTickCount, yDomain);

  const sizes = all.map((p) => p.size).filter((v): v is number => typeof v === "number" && Number.isFinite(v));
  const [z0, z1] = sizeDomain ?? (sizes.length ? [Math.min(...sizes), Math.max(...sizes)] : [0, 1]);
  const [d0, d1] = sizeRange;
  /** Bubble diameter: linear in AREA between the two range diameters. */
  const bubbleDiameter = (z: number | undefined) => {
    if (typeof z !== "number" || !Number.isFinite(z)) return (d0 + d1) / 2;
    const t = z1 === z0 ? 0.5 : Math.min(1, Math.max(0, (z - z0) / (z1 - z0)));
    const a0 = d0 * d0;
    const a1 = d1 * d1;
    return Math.sqrt(a0 + (a1 - a0) * t);
  };

  const xFmt = xTickFormatter ?? defaultFormatNumber;
  const yFmt = yTickFormatter ?? defaultFormatNumber;
  const valueText = (v: number, field: "x" | "y" | "size", p: ScatterChartPoint) =>
    tooltipValueFormatter ? tooltipValueFormatter(v, field, p) : field === "x" ? xFmt(v) : field === "y" ? yFmt(v) : defaultFormatNumber(v);

  const seriesColor = (s: ScatterChartSeries, si: number) => s.color ?? colors[si % colors.length];
  const markers = series.flatMap((s, si) =>
    s.data
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => Number.isFinite(p.x) && Number.isFinite(p.y))
      .map(({ p, i }) => {
        const diameter = bubble ? bubbleDiameter(p.size) : s.markerSize ?? markerSize;
        return {
          id: `${si}-${i}`,
          s,
          si,
          p,
          i,
          x: m.left + xAxis.scale(p.x),
          y: m.top + yAxis.scale(p.y),
          r: (diameter / 2) * progress,
          shape: p.shape ?? s.shape ?? shape,
          fill: getPointColor?.(p, i, si) ?? p.color ?? seriesColor(s, si),
        };
      }),
  );
  // Draw big bubbles first so small ones stay visible on top.
  const drawOrder = bubble ? [...markers].sort((a, b) => b.r - a.r) : markers;

  const showTip = useCallback(
    (e: React.MouseEvent<SVGElement>, mk: (typeof markers)[number]) => {
      setActive(mk.id);
      if (!showTooltip || !containerRef.current) return;
      const box = containerRef.current.getBoundingClientRect();
      const { p, s } = mk;
      const items: ChartTooltipItem[] = [
        { name: xName ?? xAxisLabel ?? "X", value: p.x, color: mk.fill, displayValue: valueText(p.x, "x", p) },
        { name: yName ?? yAxisLabel ?? "Y", value: p.y, color: mk.fill, displayValue: valueText(p.y, "y", p) },
      ];
      if (bubble && typeof p.size === "number") {
        items.push({ name: sizeName, value: p.size, color: mk.fill, displayValue: valueText(p.size, "size", p) });
      }
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: tooltipLabelFormatter ? tooltipLabelFormatter(p, s) : (p.name ?? s.name ?? ""),
        items,
      });
    },
    // valueText derives from the formatter props listed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, xName, yName, xAxisLabel, yAxisLabel, bubble, sizeName, tooltipLabelFormatter, tooltipValueFormatter, xTickFormatter, yTickFormatter],
  );

  const grid = gridFlags(gridLines, { horizontal: true, vertical: true });
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  const labelCfgs = series.map((s) =>
    resolveDataLabel(s.dataLabels, showDataLabels, "y", { position: "top", format: (v) => yFmt(v) }),
  );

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
        onMouseLeave={() => {
          setTooltip(null);
          setActive(null);
        }}
      >
        {showGrid && (
          <g stroke={gridStroke} strokeDasharray="3 3" strokeOpacity={0.6}>
            {grid.horizontal &&
              yAxis.ticks.map((t) => (
                <line key={`h${t}`} x1={m.left} y1={m.top + yAxis.scale(t)} x2={m.left + innerW} y2={m.top + yAxis.scale(t)} />
              ))}
            {grid.vertical &&
              xAxis.ticks.map((t) => (
                <line key={`v${t}`} x1={m.left + xAxis.scale(t)} y1={m.top} x2={m.left + xAxis.scale(t)} y2={m.top + innerH} />
              ))}
          </g>
        )}
        <g className="ds-chart-scatter-markers">
          {drawOrder.map((mk) => (
            <ChartSymbol
              key={mk.id}
              data-testid="ds-chart-scatter-point"
              data-size={(mk.r * 2).toFixed(2)}
              shape={mk.shape}
              cx={mk.x}
              cy={mk.y}
              size={active === mk.id ? mk.r + 2 : mk.r}
              fill={mk.fill}
              fillOpacity={mk.s.fillOpacity ?? fillOpacity ?? (bubble ? 0.6 : 0.85)}
              stroke={mk.s.stroke ?? markerStroke ?? (active === mk.id ? themeColors.tooltipText : undefined)}
              strokeWidth={1}
              style={{ cursor: "pointer" }}
              onMouseEnter={(e) => showTip(e, mk)}
              onMouseMove={(e) => showTip(e, mk)}
            >
              {!showTooltip && <title>{`${mk.p.name ?? mk.s.name ?? ""} (${xFmt(mk.p.x)}, ${yFmt(mk.p.y)})`}</title>}
            </ChartSymbol>
          ))}
        </g>
        {labelCfgs.some(Boolean) && (
          <g className="ds-chart-data-labels" opacity={progress}>
            {markers.map((mk) => {
              const cfg = labelCfgs[mk.si];
              if (!cfg) return null;
              const datum = mk.p as unknown as ChartDataPoint;
              const text =
                typeof showDataLabels === "object" && showDataLabels.formatter
                  ? cfg.text(mk.p.y, datum, mk.i)
                  : typeof mk.s.dataLabels === "object" && mk.s.dataLabels.formatter
                    ? cfg.text(mk.p.y, datum, mk.i)
                    : (mk.p.name ?? cfg.text(mk.p.y, datum, mk.i));
              return (
                <DataLabelText
                  key={`l-${mk.id}`}
                  text={text}
                  placement={pointLabelPlacement(mk.x, mk.y, cfg.position, cfg.offset + mk.r)}
                  fontSize={cfg.fontSize}
                  fontWeight={cfg.fontWeight}
                  color={cfg.color(mk.p.y, datum, mk.i)}
                />
              );
            })}
          </g>
        )}
        {showYAxis && (
          <YAxisLabels ticks={yAxis.ticks} scale={(v) => m.top + yAxis.scale(v)} x={m.left} side="left" format={yFmt} color={themeColors.axisText} />
        )}
        {showXAxis && (
          <g className="ds-chart-x-axis" fill={themeColors.axisText} fontSize={11} textAnchor="middle">
            {xAxis.ticks.map((t) => (
              <text key={t} x={m.left + xAxis.scale(t)} y={m.top + innerH + 16}>
                {xFmt(t)}
              </text>
            ))}
          </g>
        )}
        <AxisTitle text={xAxisLabel} side="bottom" plot={plotBox} width={w} height={h} color={themeColors.axisText} />
        <AxisTitle text={yAxisLabel} side="left" plot={plotBox} width={w} height={h} color={themeColors.axisText} />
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
          items={series.map((s, si) => ({
            key: s.key ?? `${si}`,
            label: s.name ?? `Series ${si + 1}`,
            color: seriesColor(s, si),
            shape: "square" as const,
            marker: s.shape ?? shape,
          }))}
        />
      )}
    </div>
  );
};

/**
 * Scatter / bubble chart: numeric X and Y axes, multiple series of `{ x, y, size? }` points,
 * marker shapes, area-proportional bubble sizing and per-point colours.
 */
const ScatterChart = React.memo(ScatterChartComponent);
ScatterChart.displayName = "ScatterChart";
export default ScatterChart;
