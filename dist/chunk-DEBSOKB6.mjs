import {
  areaPath,
  getValueExtent,
  linePath
} from "./chunk-L2ZFJ4GZ.mjs";
import {
  AnimatedLineStroke
} from "./chunk-XFSVRNJR.mjs";
import {
  resolveChartAnimation,
  useChartAnimationProgress
} from "./chunk-3R3T3GO2.mjs";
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
  seriesOnSide,
  tooltipLabel,
  tooltipValue,
  xTickIndices
} from "./chunk-X2ZUPQUX.mjs";
import {
  ChartSymbol,
  DataLabelText,
  pointLabelPlacement,
  resolveDataLabel
} from "./chunk-6TRDREND.mjs";
import {
  CHART_THEME_COLORS,
  ChartTooltip
} from "./chunk-T2LAONFI.mjs";

// src/components/charts/AreaChart.tsx
import React, { useCallback, useMemo, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var DEFAULT_COLORS = [
  "var(--button-primary-default-bg)",
  "var(--color-state-success)",
  "var(--color-state-warning)",
  "var(--color-state-error)",
  "var(--color-accent-lavender-40)"
];
var AreaChartComponent = (props) => {
  var _a, _b, _c, _d;
  const {
    data,
    xAxisKey = "name",
    series,
    colors = DEFAULT_COLORS,
    stacked = false,
    curve = "monotone",
    strokeWidth = 2,
    showDots = false,
    dotSize = 3,
    fillOpacity,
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
    xTickFormatter
  } = props;
  const axisSeries = stacked ? series.map((s) => ({ ...s, yAxis: "left" })) : series;
  const axes = resolveAxes(props, axisSeries);
  const animCfg = resolveChartAnimation(chartAnimation, "area");
  const animKey = useMemo(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${xAxisKey}-${stacked}-${curve}`,
    [data.length, series, xAxisKey, stacked, curve]
  );
  const animProgress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const [tooltip, setTooltip] = useState(null);
  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const rightTitle = axes.hasRight ? rightYAxisLabel : void 0;
  const m = {
    top: (_a = margin == null ? void 0 : margin.top) != null ? _a : 10,
    right: (_b = margin == null ? void 0 : margin.right) != null ? _b : (axes.hasRight && axes.showYAxis ? 48 : 20) + (rightTitle ? AXIS_TITLE_PAD : 0),
    bottom: (_c = margin == null ? void 0 : margin.bottom) != null ? _c : 30 + (xAxisLabel ? AXIS_TITLE_PAD : 0),
    left: (_d = margin == null ? void 0 : margin.left) != null ? _d : 40 + (yAxisLabel ? AXIS_TITLE_PAD : 0)
  };
  const innerW = w - m.left - m.right;
  const innerH = h - m.top - m.bottom;
  const colorOf = (s, i) => {
    var _a2;
    return (_a2 = s.color) != null ? _a2 : colors[i % colors.length];
  };
  const xLabels = useMemo(
    () => data.map((d, i) => {
      var _a2;
      return xTickFormatter ? xTickFormatter(d[xAxisKey], i) : String((_a2 = d[xAxisKey]) != null ? _a2 : "");
    }),
    [data, xAxisKey, xTickFormatter]
  );
  const leftSeries = axes.hasRight ? seriesOnSide(axisSeries, "left") : series;
  const rightSeries = axes.hasRight ? seriesOnSide(axisSeries, "right") : [];
  const leftAxis = buildValueAxis(getValueExtent(data, leftSeries, stacked), [innerH, 0], axes.showYAxis, yTickCount, yDomain);
  const rightAxis = axes.hasRight ? buildValueAxis(getValueExtent(data, rightSeries), [innerH, 0], axes.showYAxis, yTickCount, rightYDomain) : leftAxis;
  const yScaleFor = (s) => !stacked && s.yAxis === "right" && axes.hasRight ? rightAxis.scale : leftAxis.scale;
  const skipMissing = missingValues === "skip" && !stacked;
  const gone = (row, key) => skipMissing && isMissing(row, key);
  const xScale = (i) => i / Math.max(1, data.length - 1) * innerW;
  const xPositions = data.map((_, i) => m.left + xScale(i));
  const finalPaths = (() => {
    if (stacked) {
      const cum = new Array(data.length).fill(0);
      return series.map((s, si) => {
        const basePoints = data.map((_, i) => ({
          x: m.left + xScale(i),
          y: si === 0 ? m.top + innerH : m.top + leftAxis.scale(cum[i])
        }));
        const topPoints = data.map((row, i) => {
          cum[i] += num(row, s.dataKey);
          return { x: m.left + xScale(i), y: m.top + leftAxis.scale(cum[i]) };
        });
        const areaD = "M " + topPoints.map((p) => `${p.x} ${p.y}`).join(" L ") + " L " + [...basePoints].reverse().map((p) => `${p.x} ${p.y}`).join(" L ") + " Z";
        return { key: s.dataKey, areaPath: areaD, linePath: linePath(topPoints, curve), points: topPoints, color: colorOf(s, si) };
      });
    }
    return series.map((s, si) => {
      const ys = yScaleFor(s);
      const points = data.map((d, i) => ({ x: m.left + xScale(i), y: m.top + ys(num(d, s.dataKey)) }));
      const baseY = m.top + innerH;
      if (skipMissing) {
        const runs = [];
        let run = [];
        points.forEach((p, i) => {
          if (isMissing(data[i], s.dataKey)) {
            if (!connectNulls && run.length) {
              runs.push(run);
              run = [];
            }
          } else
            run.push(p);
        });
        if (run.length)
          runs.push(run);
        return {
          key: s.dataKey,
          areaPath: runs.map((r) => areaPath(r, baseY, curve)).join(" "),
          linePath: runs.map((r) => linePath(r, curve)).join(" "),
          points,
          color: colorOf(s, si)
        };
      }
      return {
        key: s.dataKey,
        areaPath: areaPath(points, baseY, curve),
        linePath: linePath(points, curve),
        points,
        color: colorOf(s, si)
      };
    });
  })();
  const { valueFormatter, labelFormat, tooltipFormatter } = axes;
  const labels = series.map(
    (s) => resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
      position: "top",
      format: (v, k) => valueFormatter ? valueFormatter(v, k) : defaultFormatNumber(v)
    })
  );
  const handleMouseMove = useCallback(
    (e) => {
      if (!showTooltip || data.length === 0)
        return;
      const rect = e.currentTarget.getBoundingClientRect();
      const scaleX = rect.width > 0 ? w / rect.width : 1;
      const x = (e.clientX - rect.left) * scaleX - m.left;
      const idx = Math.round(x / innerW * (data.length - 1));
      const clamped = Math.max(0, Math.min(idx, data.length - 1));
      const row = data[clamped];
      const items = [];
      series.forEach((s, i) => {
        var _a2, _b2;
        if (gone(row, s.dataKey))
          return;
        const v = num(row, s.dataKey);
        items.push({
          name: (_a2 = s.name) != null ? _a2 : s.dataKey,
          value: v,
          color: (_b2 = s.color) != null ? _b2 : colors[i % colors.length],
          displayValue: tooltipValue(valueFormatter, v, s.dataKey, tooltipFormatter, row, clamped)
        });
      });
      setTooltip({
        pointerX: e.clientX - rect.left,
        pointerY: e.clientY - rect.top,
        cw: rect.width,
        ch: rect.height,
        label: tooltipLabel(row, clamped, xAxisKey, labelFormat),
        items,
        activeIndex: clamped
      });
    },
    // gone() derives from skipMissing
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, data, series, xAxisKey, colors, innerW, m.left, w, valueFormatter, labelFormat, tooltipFormatter, skipMissing]
  );
  const handleMouseLeave = useCallback(() => setTooltip(null), []);
  const gridYs = axes.showYAxis ? leftAxis.ticks.map((t) => leftAxis.scale(t)) : [0.25, 0.5, 0.75].map((t) => innerH * t);
  const tickIdx = xTickIndices(xLabels, xTickInterval, innerW / Math.max(1, data.length - 1), xTickAngle);
  const grid = gridFlags(gridLines, { horizontal: true, vertical: false });
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className,
      style: {
        width: typeof width === "string" ? width : w,
        height: typeof height === "string" ? height : h,
        position: "relative",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs(
          "svg",
          {
            width: "100%",
            height: "100%",
            viewBox: `0 0 ${w} ${h}`,
            preserveAspectRatio: "xMidYMid meet",
            role: ariaLabel ? "img" : void 0,
            "aria-label": ariaLabel,
            onMouseMove: handleMouseMove,
            onMouseLeave: handleMouseLeave,
            children: [
              showGrid && /* @__PURE__ */ jsxs("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                grid.horizontal && gridYs.map((gy) => /* @__PURE__ */ jsx("line", { x1: m.left, y1: m.top + gy, x2: m.left + innerW, y2: m.top + gy }, gy)),
                grid.vertical && tickIdx.map((idx) => /* @__PURE__ */ jsx("line", { x1: m.left + xScale(idx), y1: m.top, x2: m.left + xScale(idx), y2: m.top + innerH }, `v${idx}`))
              ] }),
              finalPaths.map(({ key, areaPath: ap, linePath: lp, color }) => /* @__PURE__ */ jsxs("g", { children: [
                /* @__PURE__ */ jsx("path", { d: ap, fill: color, fillOpacity: (fillOpacity != null ? fillOpacity : stacked ? 0.8 : 0.3) * animProgress, stroke: "none" }),
                /* @__PURE__ */ jsx(AnimatedLineStroke, { pathD: lp, progress: animProgress, color, strokeWidth })
              ] }, key)),
              showDots && finalPaths.map(({ key, points, color }, si) => /* @__PURE__ */ jsx("g", { className: "ds-chart-area-dots", opacity: Math.min(1, animProgress * 2.5), children: points.map((p, i) => {
                var _a2, _b2, _c2, _d2;
                return gone(data[i], key) ? null : /* @__PURE__ */ jsx(
                  ChartSymbol,
                  {
                    shape: (_b2 = (_a2 = series[si]) == null ? void 0 : _a2.dotShape) != null ? _b2 : "circle",
                    cx: p.x,
                    cy: p.y,
                    size: (_d2 = (_c2 = series[si]) == null ? void 0 : _c2.dotSize) != null ? _d2 : dotSize,
                    fill: color,
                    stroke: themeColors.tooltipBg,
                    strokeWidth: 1
                  },
                  i
                );
              }) }, `dots-${key}`)),
              labels.some(Boolean) && /* @__PURE__ */ jsx("g", { className: "ds-chart-data-labels", opacity: Math.min(1, animProgress * 1.5), children: finalPaths.map(({ key, points }, si) => {
                const label = labels[si];
                if (!label)
                  return null;
                return points.map((p, i) => {
                  const row = data[i];
                  if (gone(row, key))
                    return null;
                  const v = num(row, key);
                  return /* @__PURE__ */ jsx(
                    DataLabelText,
                    {
                      text: label.text(v, row, i),
                      placement: pointLabelPlacement(p.x, p.y, label.position, label.offset),
                      fontSize: label.fontSize,
                      fontWeight: label.fontWeight,
                      color: label.color(v, row, i)
                    },
                    `l-${key}-${i}`
                  );
                });
              }) }),
              showTooltip && showCrosshair && tooltip !== null && data.length > 0 && /* @__PURE__ */ jsxs("g", { className: "ds-chart-crosshair", pointerEvents: "none", children: [
                /* @__PURE__ */ jsx(
                  "line",
                  {
                    x1: m.left + xScale(tooltip.activeIndex),
                    y1: m.top,
                    x2: m.left + xScale(tooltip.activeIndex),
                    y2: m.top + innerH,
                    stroke: themeColors.gridColor,
                    strokeWidth: 1,
                    strokeDasharray: "4 6",
                    opacity: 0.85
                  }
                ),
                finalPaths.map(({ key, points, color }) => {
                  const p = points[tooltip.activeIndex];
                  if (!p || gone(data[tooltip.activeIndex], key))
                    return null;
                  return /* @__PURE__ */ jsx(
                    "circle",
                    {
                      cx: p.x,
                      cy: p.y,
                      r: 6,
                      fill: color,
                      stroke: themeColors.tooltipBg,
                      strokeWidth: 2,
                      opacity: 0.92 * animProgress
                    },
                    `hit-${key}`
                  );
                })
              ] }),
              axes.showYAxis && /* @__PURE__ */ jsx(
                YAxisLabels,
                {
                  ticks: leftAxis.ticks,
                  scale: (v) => m.top + leftAxis.scale(v),
                  x: m.left,
                  side: "left",
                  format: axes.leftTickFormat,
                  color: themeColors.axisText
                }
              ),
              axes.showYAxis && axes.hasRight && /* @__PURE__ */ jsx(
                YAxisLabels,
                {
                  ticks: rightAxis.ticks,
                  scale: (v) => m.top + rightAxis.scale(v),
                  x: m.left + innerW,
                  side: "right",
                  format: axes.rightTickFormat,
                  color: themeColors.axisText
                }
              ),
              showXAxis && /* @__PURE__ */ jsx(
                XAxisLabels,
                {
                  positions: xPositions,
                  labels: xLabels,
                  indices: tickIdx,
                  y: m.top + innerH + 16,
                  angle: xTickAngle,
                  color: themeColors.axisText
                }
              ),
              /* @__PURE__ */ jsx(AxisTitle, { text: xAxisLabel, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ jsx(AxisTitle, { text: yAxisLabel, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ jsx(AxisTitle, { text: rightTitle, side: "right", plot: plotBox, width: w, height: h, color: themeColors.axisText })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ jsx(
          ChartTooltip,
          {
            theme,
            open: true,
            pointerX: tooltip.pointerX,
            pointerY: tooltip.pointerY,
            containerWidth: tooltip.cw,
            containerHeight: tooltip.ch,
            label: tooltip.label,
            items: tooltip.items,
            animation: tooltipAnimation,
            followPointer: tooltipFollowPointer
          }
        ),
        showLegend && /* @__PURE__ */ jsx(
          ChartLegend,
          {
            position: legendPosition,
            textColor: themeColors.legendText,
            items: series.map((s, i) => {
              var _a2;
              return { key: s.dataKey, label: (_a2 = s.name) != null ? _a2 : s.dataKey, color: colorOf(s, i), shape: "square" };
            })
          }
        )
      ]
    }
  );
};
var AreaChart_default = React.memo(AreaChartComponent);

export {
  AreaChart_default
};
//# sourceMappingURL=chunk-DEBSOKB6.mjs.map