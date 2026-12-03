"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import type {
  ChartAxisDomain,
  ChartDataLabelOption,
  ChartDataPoint,
  ChartLabelFormatter,
  ChartLayoutProps,
  ChartTooltipItem,
  ChartValueFormatter,
} from "./Chart.types";
import { CHART_COLORS, CHART_THEME_COLORS } from "./Chart.types";
import { ChartTooltip } from "./ChartTooltip";
import { resolveChartAnimation, useChartAnimationProgress } from "./useChartAnimation";
import { arcPath, polarToCartesian } from "./utils";
import { ChartLegend, buildValueAxis, defaultFormatNumber, num, tooltipLabel, tooltipValue } from "./cartesian";
import { DataLabelText, resolveDataLabel } from "./chartMarks";
import RadarChart, { type RadarChartSeries } from "./RadarChart";

/**
 * Polar chart flavour (report-designer subtypes):
 * - `"polar"` — series as outlined polygons with dots on a circular grid
 * - `"polarLine"` — outlined polygons, no dots
 * - `"polarFill"` — filled polygons
 * - `"polarBar"` — radial ("rose") bars: one angular slot per category, grouped or stacked series
 */
export type PolarChartVariant = "polar" | "polarBar" | "polarLine" | "polarFill";

export type PolarChartSeries = RadarChartSeries;

export interface PolarChartProps extends Omit<ChartLayoutProps, "showCrosshair"> {
  data: ChartDataPoint[];
  /** Category field. @default "name" */
  angleKey?: string;
  series: PolarChartSeries[];
  /** @default "polar" */
  variant?: PolarChartVariant;
  colors?: string[];
  /** Outer radius in px or `"%"` of half the plot size. @default "75%" */
  outerRadius?: number | string;
  /** Angle where the first category starts — **0° = 12 o'clock, clockwise**. @default 0 */
  startAngle?: number;
  /** Radius (value) domain, e.g. `[0, 100]`. */
  radiusDomain?: ChartAxisDomain;
  /** @default 5 */
  radiusTickCount?: number;
  radiusTickFormatter?: (value: number) => string;
  /** @default true */
  showRadiusAxis?: boolean;
  /** @default true */
  showAngleAxis?: boolean;
  angleTickFormatter?: (value: string | number | undefined, index: number) => string;
  /** Tooltip values / radius ticks `(value, dataKey)`. */
  valueFormatter?: ChartValueFormatter;
  /** Tooltip heading. */
  labelFormatter?: ChartLabelFormatter;
  /** Line width for line variants; bar outline width for `polarBar`. @default 2 (bars: 1) */
  strokeWidth?: number;
  /**
   * Mark border colour — the designer's Polar Options ▸ Border. Line variants: the polygon stroke
   * (defaults to the series colour); `polarBar`: sector outline (defaults to the surface colour).
   */
  stroke?: string;
  /**
   * Thickness scale in percent (Polar Options ▸ Width): line width for line variants, angular
   * share of each category slot for `polarBar` (100 = default). @default 100
   */
  widthPercent?: number;
  /** `polarBar`: stack series radially instead of grouping them side by side. @default false */
  stacked?: boolean;
  /** `polarBar`: per-sector colour; `undefined` falls back to `colorKey` → series colour. */
  getBarColor?: (datum: ChartDataPoint, index: number, dataKey: string) => string | undefined;
  /** `polarBar`: datum field holding a per-sector colour. */
  colorKey?: string;
  /** Fill opacity for `polarFill`. @default 0.4 */
  fillOpacity?: number;
  /** Value labels (per-series `dataLabels` wins). Bars: centred in the sector. */
  showDataLabels?: ChartDataLabelOption;
}

const PolarBars: React.FC<PolarChartProps> = ({
  data,
  angleKey = "name",
  series,
  colors = CHART_COLORS,
  outerRadius = "75%",
  startAngle = 0,
  radiusDomain,
  radiusTickCount = 5,
  radiusTickFormatter,
  showRadiusAxis = true,
  showAngleAxis = true,
  angleTickFormatter,
  valueFormatter,
  labelFormatter,
  strokeWidth = 1,
  stroke,
  widthPercent = 100,
  stacked = false,
  getBarColor,
  colorKey,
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
  const animKey = useMemo(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${stacked}`,
    [data.length, series, stacked],
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor ?? themeColors.gridColor;
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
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
  const m = { top: margin?.top ?? 20, right: margin?.right ?? 30, bottom: margin?.bottom ?? 20, left: margin?.left ?? 30 };
  const cx = m.left + (w - m.left - m.right) / 2;
  const cy = m.top + (h - m.top - m.bottom) / 2;
  const half = Math.max(10, Math.min(w - m.left - m.right, h - m.top - m.bottom) / 2);
  const R =
    typeof outerRadius === "string" && outerRadius.endsWith("%")
      ? half * (parseFloat(outerRadius) / 100)
      : typeof outerRadius === "number"
        ? outerRadius
        : half * 0.75;

  const n = Math.max(1, data.length);
  const step = 360 / n;
  const colorOf = (i: number) => series[i]?.color ?? colors[i % colors.length];
  const sectorFill = (row: ChartDataPoint, idx: number, si: number): string => {
    const s = series[si];
    const custom = getBarColor?.(row, idx, s.dataKey);
    if (custom) return custom;
    if (colorKey) {
      const c = row[colorKey];
      if (typeof c === "string" && c) return c;
    }
    return colorOf(si);
  };

  // Negative values have no radial meaning — they are drawn as 0.
  let hi = 0;
  data.forEach((row) => {
    if (stacked) hi = Math.max(hi, series.reduce((sum, s) => sum + Math.max(0, num(row, s.dataKey)), 0));
    else series.forEach((s) => (hi = Math.max(hi, num(row, s.dataKey))));
  });
  if (hi <= 0) hi = 1;
  const radial = buildValueAxis([0, hi], [0, R], true, radiusTickCount, radiusDomain);
  const rOf = (v: number) => Math.max(0, radial.scale(v));
  const tickFmt = radiusTickFormatter ?? (valueFormatter ? (v: number) => valueFormatter(v) : defaultFormatNumber);

  const share = Math.min(1, Math.max(0.05, 0.8 * (widthPercent / 100)));
  const slotSpan = step * share;
  const labels = series.map((s) =>
    resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
      position: "center",
      format: (v, k) => (valueFormatter ? valueFormatter(v, k) : defaultFormatNumber(v)),
    }),
  );

  const sectors: { key: string; idx: number; si: number; d: string; fill: string; mid: number; rMid: number; rOut: number; value: number }[] = [];
  data.forEach((row, idx) => {
    const slotStart = startAngle + idx * step + (step - slotSpan) / 2;
    let cum = 0;
    series.forEach((s, si) => {
      const v = Math.max(0, num(row, s.dataKey));
      let a0: number;
      let a1: number;
      let r0 = 0;
      let r1: number;
      if (stacked) {
        a0 = slotStart;
        a1 = slotStart + slotSpan;
        r0 = rOf(cum) * progress;
        cum += v;
        r1 = rOf(cum) * progress;
      } else {
        const sub = slotSpan / Math.max(1, series.length);
        a0 = slotStart + si * sub;
        a1 = a0 + sub;
        r1 = rOf(v) * progress;
      }
      if (r1 - r0 <= 0.01) return;
      sectors.push({
        key: `${idx}-${s.dataKey}`,
        idx,
        si,
        d: arcPath(cx, cy, r1, a0, a1, r0),
        fill: sectorFill(row, idx, si),
        mid: (a0 + a1) / 2,
        rMid: (r0 + r1) / 2,
        rOut: r1,
        value: v,
      });
    });
  });

  const angleLabels = useMemo(
    () => data.map((d, i) => (angleTickFormatter ? angleTickFormatter(d[angleKey], i) : String(d[angleKey] ?? ""))),
    [data, angleKey, angleTickFormatter],
  );

  const handleMove = useCallback(
    (e: React.MouseEvent<SVGElement>, idx: number) => {
      setHovered(idx);
      if (!showTooltip || !containerRef.current) return;
      const box = containerRef.current.getBoundingClientRect();
      const row = data[idx];
      const items = series.map((s, si) => {
        const v = num(row, s.dataKey);
        return { name: s.name ?? s.dataKey, value: v, color: sectorFill(row, idx, si), displayValue: tooltipValue(valueFormatter, v, s.dataKey) };
      });
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: tooltipLabel(row, idx, angleKey, labelFormatter),
        items,
      });
    },
    // sectorFill derives from series / colors / getBarColor / colorKey
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, data, series, colors, getBarColor, colorKey, valueFormatter, labelFormatter, angleKey],
  );

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: typeof width === "string" ? width : w, height: typeof height === "string" ? height : h, position: "relative", ...style }}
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
          setHovered(null);
        }}
      >
        {showGrid && (
          <g className="ds-chart-polar-grid" data-grid-type="circle" stroke={gridStroke} fill="none" strokeOpacity={0.8}>
            {radial.ticks
              .filter((t) => rOf(t) > 0.5)
              .map((t) => {
                const r = rOf(t);
                return <path key={t} d={`M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`} />;
              })}
            {data.map((_, i) => {
              const p = polarToCartesian(cx, cy, R, startAngle + i * step);
              return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} />;
            })}
          </g>
        )}
        {showTooltip && (
          <g fill="transparent">
            {data.map((_, i) => (
              <path key={i} d={arcPath(cx, cy, R, startAngle + i * step, startAngle + (i + 1) * step)} onMouseMove={(e) => handleMove(e, i)} />
            ))}
          </g>
        )}
        {sectors.map((sc) => (
          <path
            key={sc.key}
            data-testid="ds-chart-polar-bar"
            d={sc.d}
            fill={sc.fill}
            stroke={stroke ?? themeColors.tooltipBg}
            strokeWidth={strokeWidth}
            opacity={hovered !== null && hovered !== sc.idx ? 0.6 : 1}
            onMouseMove={(e) => handleMove(e, sc.idx)}
          />
        ))}
        {labels.some(Boolean) && (
          <g className="ds-chart-data-labels" opacity={progress}>
            {sectors.map((sc) => {
              const label = labels[sc.si];
              if (!label) return null;
              const row = data[sc.idx];
              const outside = label.position !== "center" && label.position !== "inside" && label.position !== "insideEnd" && label.position !== "insideBase";
              const p = polarToCartesian(cx, cy, outside ? sc.rOut + label.offset + 6 : sc.rMid, sc.mid);
              return (
                <DataLabelText
                  key={`l-${sc.key}`}
                  text={label.text(sc.value, row, sc.idx)}
                  placement={{ x: p.x, y: p.y, anchor: "middle", baseline: "middle", inside: !outside }}
                  fontSize={label.fontSize}
                  fontWeight={label.fontWeight}
                  color={label.color(sc.value, row, sc.idx)}
                />
              );
            })}
          </g>
        )}
        {showAngleAxis && (
          <g className="ds-chart-angle-axis" fill={themeColors.axisText} fontSize={11}>
            {data.map((_, i) => {
              const a = startAngle + (i + 0.5) * step;
              const p = polarToCartesian(cx, cy, R + 10, a);
              const norm = ((a % 360) + 360) % 360;
              const anchor = norm > 5 && norm < 175 ? "start" : norm > 185 && norm < 355 ? "end" : "middle";
              const baseline = norm < 5 || norm > 355 ? "auto" : norm > 175 && norm < 185 ? "hanging" : "middle";
              return (
                <text key={i} x={p.x} y={p.y} textAnchor={anchor} dominantBaseline={baseline}>
                  {angleLabels[i]}
                </text>
              );
            })}
          </g>
        )}
        {showRadiusAxis && (
          <g className="ds-chart-radius-axis" fill={themeColors.axisText} fontSize={10} textAnchor="start" pointerEvents="none">
            {radial.ticks.map((t) => {
              const p = polarToCartesian(cx, cy, rOf(t), startAngle);
              return (
                <text key={t} x={p.x + 4} y={p.y} dominantBaseline="middle">
                  {tickFmt(t)}
                </text>
              );
            })}
          </g>
        )}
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
          items={series.map((s, i) => ({ key: s.dataKey, label: s.name ?? s.dataKey, color: colorOf(i), shape: "square" as const }))}
        />
      )}
    </div>
  );
};

const PolarChartComponent: React.FC<PolarChartProps> = (props) => {
  const {
    variant = "polar",
    stroke,
    strokeWidth,
    widthPercent = 100,
    fillOpacity = 0.4,
    ...rest
  } = props;
  delete (rest as Partial<PolarChartProps>).stacked;
  delete (rest as Partial<PolarChartProps>).getBarColor;
  delete (rest as Partial<PolarChartProps>).colorKey;
  if (variant === "polarBar") return <PolarBars {...props} />;
  // Line / fill variants share the radar internals on a circular grid.
  const filled = variant === "polarFill";
  const series = stroke ? props.series.map((s) => ({ ...s, stroke: s.stroke ?? stroke })) : props.series;
  return (
    <RadarChart
      {...rest}
      series={series}
      gridType="circle"
      fillOpacity={filled ? fillOpacity : 0}
      showDots={variant === "polar"}
      strokeWidth={Math.max(0.5, (strokeWidth ?? 2) * (widthPercent / 100))}
    />
  );
};

/**
 * Polar chart covering the report designer's polar subtypes (`variant`): outlined / dotted /
 * filled polygons on a circular grid, or radial (rose) bars grouped or stacked per category.
 */
const PolarChart = React.memo(PolarChartComponent);
PolarChart.displayName = "PolarChart";
export default PolarChart;
