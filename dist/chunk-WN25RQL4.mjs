import {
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

// src/components/charts/LineChart.tsx
import React, { useCallback, useMemo, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var DEFAULT_COLORS = [
  "var(--button-primary-default-bg)",
  "var(--color-state-success)",
  "var(--color-state-warning)",
  "var(--color-state-error)",
  "var(--color-accent-lavender-40)"
];
var LineChartComponent = (props) => {
  var _a, _b, _c, _d;
  const {
    data,
    xAxisKey = "name",
    series,
    colors = DEFAULT_COLORS,
    curve = "monotone",
    dotSize = 4,
    showDots = true,
    strokeWidth = 2,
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
    xTickFormatter
  } = props;
  const axes = resolveAxes(props, series);
  const animCfg = resolveChartAnimation(chartAnimation, "line");
  const animKey = useMemo(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${xAxisKey}-${curve}`,
    [data.length, series, xAxisKey, curve]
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
  const skipMissing = missingValues === "skip";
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
  const leftSeries = axes.hasRight ? seriesOnSide(series, "left") : series;
  const rightSeries = axes.hasRight ? seriesOnSide(series, "right") : [];
  const leftAxis = buildValueAxis(getValueExtent(data, leftSeries), [innerH, 0], axes.showYAxis, yTickCount, yDomain);
  const rightAxis = axes.hasRight ? buildValueAxis(getValueExtent(data, rightSeries), [innerH, 0], axes.showYAxis, yTickCount, rightYDomain) : leftAxis;
  const yScaleFor = (s) => s.yAxis === "right" && axes.hasRight ? rightAxis.scale : leftAxis.scale;
  const xScale = (i) => i / Math.max(1, data.length - 1) * innerW;
  const xPositions = data.map((_, i) => m.left + xScale(i));
  const paths = series.map((s, si) => {
    var _a2, _b2;
    const ys = yScaleFor(s);
    const points = data.map((d, i) => ({
      x: m.left + xScale(i),
      y: m.top + ys(num(d, s.dataKey)),
      i,
      missing: skipMissing && isMissing(d, s.dataKey)
    }));
    let pathD;
    if (!skipMissing)
      pathD = linePath(points, curve);
    else if (connectNulls)
      pathD = linePath(points.filter((p) => !p.missing), curve);
    else {
      const runs = [];
      let run = [];
      points.forEach((p) => {
        if (p.missing) {
          if (run.length)
            runs.push(run);
          run = [];
        } else
          run.push(p);
      });
      if (run.length)
        runs.push(run);
      pathD = runs.map((r) => linePath(r, curve)).join(" ");
    }
    return {
      key: s.dataKey,
      path: pathD,
      points,
      color: colorOf(s, si),
      width: (_a2 = s.strokeWidth) != null ? _a2 : strokeWidth,
      dash: s.strokeDasharray,
      shape: s.dotShape,
      r: (_b2 = s.dotSize) != null ? _b2 : dotSize,
      label: resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
        position: "top",
        format: (v, k) => axes.valueFormatter ? axes.valueFormatter(v, k) : defaultFormatNumber(v)
      })
    };
  });
  const { valueFormatter, labelFormat, tooltipFormatter } = axes;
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
        if (skipMissing && isMissing(row, s.dataKey))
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
    [showTooltip, data, series, xAxisKey, colors, innerW, m.left, w, valueFormatter, labelFormat, tooltipFormatter, skipMissing]
  );
  const handleMouseLeave = useCallback(() => setTooltip(null), []);
  const gridYs = axes.showYAxis ? leftAxis.ticks.map((t) => leftAxis.scale(t)) : [0.25, 0.5, 0.75].map((t) => innerH * t);
  const tickIdx = xTickIndices(xLabels, xTickInterval, innerW / Math.max(1, data.length - 1), xTickAngle);
  const grid = gridFlags(gridLines, { horizontal: true, vertical: true });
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
                grid.vertical && (gridLines ? tickIdx.map((idx) => /* @__PURE__ */ jsx("line", { x1: m.left + xScale(idx), y1: m.top, x2: m.left + xScale(idx), y2: m.top + innerH }, `v${idx}`)) : xLabels.slice(0, 6).map((_, i) => {
                  const idx = Math.floor(i / 5 * (data.length - 1));
                  return /* @__PURE__ */ jsx("line", { x1: m.left + xScale(idx), y1: m.top, x2: m.left + xScale(idx), y2: m.top + innerH }, i);
                }))
              ] }),
              paths.map(({ key, path: pathD, points, color, width: sw, dash, shape, r: dotR }) => /* @__PURE__ */ jsxs("g", { children: [
                dash ? /* @__PURE__ */ jsx(
                  "path",
                  {
                    d: pathD,
                    fill: "none",
                    stroke: color,
                    strokeWidth: sw,
                    strokeDasharray: dash,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    opacity: animProgress
                  }
                ) : /* @__PURE__ */ jsx(AnimatedLineStroke, { pathD, progress: animProgress, color, strokeWidth: sw }),
                showDots && points.map(
                  (p, i) => p.missing ? null : shape && shape !== "circle" ? /* @__PURE__ */ jsx(
                    ChartSymbol,
                    {
                      shape,
                      cx: p.x,
                      cy: p.y,
                      size: dotR,
                      fill: color,
                      stroke: themeColors.tooltipBg,
                      strokeWidth: 1,
                      opacity: Math.min(1, animProgress * 2.5)
                    },
                    i
                  ) : /* @__PURE__ */ jsx(
                    "circle",
                    {
                      cx: p.x,
                      cy: p.y,
                      r: dotR,
                      fill: color,
                      stroke: themeColors.tooltipBg,
                      strokeWidth: 1,
                      opacity: Math.min(1, animProgress * 2.5)
                    },
                    i
                  )
                )
              ] }, key)),
              paths.some((p) => p.label) && /* @__PURE__ */ jsx("g", { className: "ds-chart-data-labels", opacity: Math.min(1, animProgress * 1.5), children: paths.map(
                ({ key, points, label, r: dotR }) => label ? points.map((p) => {
                  if (p.missing)
                    return null;
                  const row = data[p.i];
                  const v = num(row, key);
                  return /* @__PURE__ */ jsx(
                    DataLabelText,
                    {
                      text: label.text(v, row, p.i),
                      placement: pointLabelPlacement(p.x, p.y, label.position, label.offset + (showDots ? dotR : 0)),
                      fontSize: label.fontSize,
                      fontWeight: label.fontWeight,
                      color: label.color(v, row, p.i)
                    },
                    `l-${key}-${p.i}`
                  );
                }) : null
              ) }),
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
                series.map((s, si) => {
                  var _a2;
                  const row = data[tooltip.activeIndex];
                  if (skipMissing && isMissing(row, s.dataKey))
                    return null;
                  const cx = m.left + xScale(tooltip.activeIndex);
                  const cy = m.top + yScaleFor(s)(num(row, s.dataKey));
                  return /* @__PURE__ */ jsx(
                    "circle",
                    {
                      cx,
                      cy,
                      r: activeDotSize != null ? activeDotSize : ((_a2 = s.dotSize) != null ? _a2 : dotSize) + 3,
                      fill: colorOf(s, si),
                      stroke: themeColors.tooltipBg,
                      strokeWidth: 2,
                      opacity: 0.95
                    },
                    `hit-${s.dataKey}`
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
              return { key: s.dataKey, label: (_a2 = s.name) != null ? _a2 : s.dataKey, color: colorOf(s, i), shape: "line" };
            })
          }
        )
      ]
    }
  );
};
var LineChart_default = React.memo(LineChartComponent);

export {
  LineChart_default
};
//# sourceMappingURL=chunk-WN25RQL4.mjs.map