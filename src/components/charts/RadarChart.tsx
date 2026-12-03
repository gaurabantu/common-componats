"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import type {
  ChartAxisDomain,
  ChartDataLabelOption,
  ChartDataPoint,
  ChartDataSeries,
  ChartLabelFormatter,
  ChartLayoutProps,
  ChartTooltipItem,
  ChartValueFormatter,
} from "./Chart.types";
import { CHART_COLORS, CHART_THEME_COLORS } from "./Chart.types";
import { ChartTooltip } from "./ChartTooltip";
import { resolveChartAnimation, useChartAnimationProgress } from "./useChartAnimation";
import { polarToCartesian } from "./utils";
import { ChartLegend, buildValueAxis, defaultFormatNumber, num, tooltipLabel, tooltipValue } from "./cartesian";
import { ChartSymbol, DataLabelText, pointLabelPlacement, resolveDataLabel } from "./chartMarks";

/** One radar series (a polygon over the shared categories). */
export interface RadarChartSeries extends ChartDataSeries {
  /** Fill colour of the polygon (defaults to the series colour). */
  fill?: string;
  /** Outline colour of the polygon (defaults to the series colour; legend keeps `color`). */
  stroke?: string;
  /** Polygon fill opacity; `0` = outline only. Defaults to the chart `fillOpacity`. */
  fillOpacity?: number;
  /** Dots on this series (defaults to the chart `showDots`). */
  showDots?: boolean;
}

export interface RadarChartProps extends Omit<ChartLayoutProps, "showCrosshair"> {
  data: ChartDataPoint[];
  /** Category field — one spoke per datum. @default "name" */
  angleKey?: string;
  series: RadarChartSeries[];
  colors?: string[];
  /** Grid shape: polygon (radar) or concentric circles (polar). @default "polygon" */
  gridType?: "polygon" | "circle";
  /** Draw spokes from the centre to each category. @default true */
  showSpokes?: boolean;
  /**
   * Fill opacity applied to every series without its own `fillOpacity` — `0` draws outlines
   * ("Radar Line"), e.g. `0.4` for "Radar Fill". @default 0.25
   */
  fillOpacity?: number;
  /** @default true */
  showDots?: boolean;
  /** Dot radius. @default 3 */
  dotSize?: number;
  /** @default 2 */
  strokeWidth?: number;
  /** Outer radius in px or `"%"` of half the plot size. @default "75%" */
  outerRadius?: number | string;
  /** Angle of the first spoke — **library convention: 0° = 12 o'clock, clockwise**. @default 0 */
  startAngle?: number;
  /** Radius (value) domain, e.g. `[0, 100]`. Defaults to `[min(0, dataMin), nice(dataMax)]`. */
  radiusDomain?: ChartAxisDomain;
  /** Approximate number of radius ticks / grid rings. @default 5 */
  radiusTickCount?: number;
  /** Radius tick label text. Falls back to `valueFormatter`. */
  radiusTickFormatter?: (value: number) => string;
  /** Show radius tick labels along the first spoke. @default true */
  showRadiusAxis?: boolean;
  /** Show the category labels around the rim. @default true */
  showAngleAxis?: boolean;
  /** Category label text. */
  angleTickFormatter?: (value: string | number | undefined, index: number) => string;
  /** Formats tooltip values and radius ticks `(value, dataKey)`. */
  valueFormatter?: ChartValueFormatter;
  /** Formats the tooltip heading from the hovered category. */
  labelFormatter?: ChartLabelFormatter;
  /** Value labels at each vertex (per-series `dataLabels` wins). */
  showDataLabels?: ChartDataLabelOption;
}

const RadarChartComponent: React.FC<RadarChartProps> = ({
  data,
  angleKey = "name",
  series,
  colors = CHART_COLORS,
  gridType = "polygon",
  showSpokes = true,
  fillOpacity = 0.25,
  showDots = true,
  dotSize = 3,
  strokeWidth = 2,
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
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${angleKey}`,
    [data.length, series, angleKey],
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
  const m = {
    top: margin?.top ?? 20,
    right: margin?.right ?? 30,
    bottom: margin?.bottom ?? 20,
    left: margin?.left ?? 30,
  };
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
  const angleOf = (i: number) => startAngle + (360 / n) * i;
  const colorOf = (s: RadarChartSeries, i: number) => s.color ?? colors[i % colors.length];

  // Radius scale: value → distance from centre.
  let lo = 0;
  let hi = -Infinity;
  data.forEach((row) =>
    series.forEach((s) => {
      const v = num(row, s.dataKey);
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }),
  );
  if (!Number.isFinite(hi) || hi <= lo) hi = lo + 1;
  const radial = buildValueAxis([lo, hi], [0, R], true, radiusTickCount, radiusDomain);
  const rOf = (v: number) => Math.max(0, radial.scale(v));
  const rings = radial.ticks.filter((t) => rOf(t) > 0.5);
  const tickFmt = radiusTickFormatter ?? (valueFormatter ? (v: number) => valueFormatter(v) : defaultFormatNumber);

  const polys = series.map((s, si) => {
    const pts = data.map((row, i) => {
      const r = rOf(num(row, s.dataKey)) * progress;
      return { ...polarToCartesian(cx, cy, r, angleOf(i)), i };
    });
    const d = pts.length ? pts.map((p, k) => `${k === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + " Z" : "";
    return {
      s,
      si,
      pts,
      d,
      color: colorOf(s, si),
      label: resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
        position: "top",
        format: (v, k) => (valueFormatter ? valueFormatter(v, k) : defaultFormatNumber(v)),
      }),
    };
  });

  const ringPath = (r: number) => {
    if (gridType === "circle") return `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
    return (
      data
        .map((_, i) => {
          const p = polarToCartesian(cx, cy, r, angleOf(i));
          return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`;
        })
        .join(" ") + " Z"
    );
  };

  const angleLabels = useMemo(
    () => data.map((d, i) => (angleTickFormatter ? angleTickFormatter(d[angleKey], i) : String(d[angleKey] ?? ""))),
    [data, angleKey, angleTickFormatter],
  );

  const handleMove = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (!showTooltip || data.length === 0) return;
      const box = e.currentTarget.getBoundingClientRect();
      const sx = box.width > 0 ? w / box.width : 1;
      const sy = box.height > 0 ? h / box.height : 1;
      const px = (e.clientX - box.left) * sx - cx;
      const py = (e.clientY - box.top) * sy - cy;
      // Pointer angle in the library convention (0° = 12 o'clock, clockwise).
      const deg = ((Math.atan2(px, -py) * 180) / Math.PI - startAngle + 720) % 360;
      const idx = Math.round(deg / (360 / n)) % n;
      const row = data[idx];
      const items = series.map((s, i) => {
        const v = num(row, s.dataKey);
        return { name: s.name ?? s.dataKey, value: v, color: colorOf(s, i), displayValue: tooltipValue(valueFormatter, v, s.dataKey) };
      });
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: tooltipLabel(row, idx, angleKey, labelFormatter),
        items,
        activeIndex: idx,
      });
    },
    // colorOf derives from series / colors
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, data, series, colors, w, h, cx, cy, startAngle, n, valueFormatter, labelFormatter, angleKey],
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
        onMouseMove={handleMove}
        onMouseLeave={() => setTooltip(null)}
      >
        {showGrid && (
          <g className="ds-chart-polar-grid" data-grid-type={gridType} stroke={gridStroke} fill="none" strokeOpacity={0.8}>
            {rings.map((t) => (
              <path key={t} d={ringPath(rOf(t))} />
            ))}
            {showSpokes &&
              data.map((_, i) => {
                const p = polarToCartesian(cx, cy, R, angleOf(i));
                return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} />;
              })}
          </g>
        )}
        {polys.map(({ s, si, d, color }) => (
          <path
            key={s.dataKey}
            data-testid="ds-chart-radar-series"
            d={d}
            fill={s.fill ?? color}
            fillOpacity={s.fillOpacity ?? fillOpacity}
            stroke={s.stroke ?? color}
            strokeWidth={s.strokeWidth ?? strokeWidth}
            strokeDasharray={s.strokeDasharray}
            strokeLinejoin="round"
            pointerEvents="none"
            data-series-index={si}
          />
        ))}
        {polys.map(({ s, pts, color }) =>
          (s.showDots ?? showDots) ? (
            <g key={`dots-${s.dataKey}`} className="ds-chart-radar-dots" pointerEvents="none">
              {pts.map((p) => (
                <ChartSymbol
                  key={p.i}
                  shape={s.dotShape ?? "circle"}
                  cx={p.x}
                  cy={p.y}
                  size={tooltip?.activeIndex === p.i ? (s.dotSize ?? dotSize) + 2 : s.dotSize ?? dotSize}
                  fill={color}
                  stroke={themeColors.tooltipBg}
                  strokeWidth={1}
                />
              ))}
            </g>
          ) : null,
        )}
        {polys.some((p) => p.label) && (
          <g className="ds-chart-data-labels" opacity={progress}>
            {polys.map(({ s, pts, label }) =>
              label
                ? pts.map((p) => {
                    const row = data[p.i];
                    const v = num(row, s.dataKey);
                    return (
                      <DataLabelText
                        key={`l-${s.dataKey}-${p.i}`}
                        text={label.text(v, row, p.i)}
                        placement={pointLabelPlacement(p.x, p.y, label.position, label.offset + (s.dotSize ?? dotSize))}
                        fontSize={label.fontSize}
                        fontWeight={label.fontWeight}
                        color={label.color(v, row, p.i)}
                      />
                    );
                  })
                : null,
            )}
          </g>
        )}
        {showAngleAxis && (
          <g className="ds-chart-angle-axis" fill={themeColors.axisText} fontSize={11}>
            {data.map((_, i) => {
              const a = angleOf(i);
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
          <g className="ds-chart-radius-axis" fill={themeColors.axisText} fontSize={10} textAnchor="start">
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
          items={series.map((s, i) => ({
            key: s.dataKey,
            label: s.name ?? s.dataKey,
            color: colorOf(s, i),
            shape: (s.fillOpacity ?? fillOpacity) > 0 ? ("square" as const) : ("line" as const),
          }))}
        />
      )}
    </div>
  );
};

/** Radar / polar chart: series as polygons over shared categories, polygon or circular grid. */
const RadarChart = React.memo(RadarChartComponent);
RadarChart.displayName = "RadarChart";
export default RadarChart;
