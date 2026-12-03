import {
  barProgressForIndex,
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
  resolveAxes,
  xTickIndices
} from "./chunk-X2ZUPQUX.mjs";
import {
  DataLabelText,
  barLabelPlacement,
  resolveDataLabel
} from "./chunk-6TRDREND.mjs";
import {
  CHART_THEME_COLORS,
  ChartTooltip
} from "./chunk-T2LAONFI.mjs";

// src/components/charts/WaterfallChart.tsx
import React, { useCallback, useMemo, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function toNumber(v) {
  if (typeof v === "number")
    return Number.isFinite(v) ? v : null;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}
function computeWaterfallSteps(data, { xAxisKey = "name", valueKey = "value", totalKey = "isTotal", subtotalKey = "isSubtotal" } = {}) {
  let running = 0;
  const steps = [];
  data.forEach((datum, index) => {
    var _a;
    const label = String((_a = datum[xAxisKey]) != null ? _a : "");
    const v = toNumber(datum[valueKey]);
    const isTotal = Boolean(datum[totalKey]);
    const isSub = !isTotal && Boolean(datum[subtotalKey]);
    if (isTotal || isSub) {
      const value = v != null ? v : running;
      running = value;
      steps.push({ index, label, value, kind: isTotal ? "total" : "subtotal", start: 0, end: value, running, datum });
      return;
    }
    if (v === null)
      return;
    const start = running;
    running += v;
    steps.push({ index, label, value: v, kind: v < 0 ? "decrease" : "increase", start, end: running, running, datum });
  });
  return steps;
}
var DEFAULT_KIND_COLORS = {
  increase: "var(--color-state-success)",
  decrease: "var(--color-state-error)",
  total: "var(--button-primary-default-bg)",
  subtotal: "var(--color-accent-lavender-40)"
};
var DEFAULT_KIND_LABELS = {
  increase: "Increase",
  decrease: "Decrease",
  total: "Total",
  subtotal: "Subtotal"
};
var WaterfallChartComponent = (props) => {
  var _a, _b, _c, _d, _e;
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
    xTickFormatter
  } = props;
  const horizontal = orientation === "horizontal";
  const axes = resolveAxes({ ...props, tooltipFormatter: void 0 }, []);
  const steps = useMemo(
    () => computeWaterfallSteps(data, { xAxisKey, valueKey, totalKey, subtotalKey }),
    [data, xAxisKey, valueKey, totalKey, subtotalKey]
  );
  const animCfg = resolveChartAnimation(chartAnimation, "bar");
  const animKey = useMemo(
    () => `${steps.length}-${steps.map((s) => `${s.kind}:${s.value}`).join(",")}-${horizontal}`,
    [steps, horizontal]
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);
  const kindColor = {
    increase: increaseColor != null ? increaseColor : DEFAULT_KIND_COLORS.increase,
    decrease: decreaseColor != null ? decreaseColor : DEFAULT_KIND_COLORS.decrease,
    total: totalColor != null ? totalColor : DEFAULT_KIND_COLORS.total,
    subtotal: (_a = subtotalColor != null ? subtotalColor : totalColor) != null ? _a : DEFAULT_KIND_COLORS.subtotal
  };
  const kindLabel = (k) => {
    var _a2;
    return (_a2 = kindLabels == null ? void 0 : kindLabels[k]) != null ? _a2 : DEFAULT_KIND_LABELS[k];
  };
  const colorOf = (st, i) => {
    const custom = getBarColor == null ? void 0 : getBarColor(st, i);
    if (custom)
      return custom;
    const keyed = st.datum[colorKey];
    if (typeof keyed === "string" && keyed)
      return keyed;
    return kindColor[st.kind];
  };
  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const leftTitle = horizontal ? xAxisLabel : yAxisLabel;
  const bottomTitle = horizontal ? yAxisLabel : xAxisLabel;
  const m = {
    top: (_b = margin == null ? void 0 : margin.top) != null ? _b : showDataLabels && !horizontal ? 20 : 10,
    right: (_c = margin == null ? void 0 : margin.right) != null ? _c : showDataLabels && horizontal ? 48 : 20,
    bottom: (_d = margin == null ? void 0 : margin.bottom) != null ? _d : 30 + (bottomTitle ? AXIS_TITLE_PAD : 0),
    left: (_e = margin == null ? void 0 : margin.left) != null ? _e : (horizontal ? categoryAxisWidth : 40) + (leftTitle ? AXIS_TITLE_PAD : 0)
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
  if (lo === hi)
    hi = lo + 1;
  const valueRange = horizontal ? [0, innerW] : [innerH, 0];
  const axis = buildValueAxis([lo, hi], valueRange, axes.showYAxis, yTickCount, yDomain);
  const bandLen = horizontal ? innerH : innerW;
  const slot = bandLen / n;
  const catGap = typeof barCategoryGap === "string" && barCategoryGap.endsWith("%") ? slot * (parseFloat(barCategoryGap) / 100) : typeof barCategoryGap === "number" ? barCategoryGap : 8;
  const bw = Math.max(2, Math.min(barSize, slot - catGap));
  const label = resolveDataLabel(void 0, showDataLabels, valueKey, {
    position: horizontal ? "right" : "top",
    format: (v, k) => axes.valueFormatter ? axes.valueFormatter(v, k) : defaultFormatNumber(v)
  });
  const bars = steps.map((st, i) => {
    const growth = animCfg.barStagger ? barProgressForIndex(progress, i, n, true) : progress;
    const a = axis.scale(st.start);
    const b = axis.scale(st.start + (st.end - st.start) * growth);
    const bandStart = (horizontal ? m.top : m.left) + i * slot + (slot - bw) / 2;
    const rect = horizontal ? { x: m.left + Math.min(a, b), y: bandStart, w: Math.abs(b - a), h: bw } : { x: bandStart, y: m.top + Math.min(a, b), w: bw, h: Math.abs(b - a) };
    return { st, i, rect, fill: colorOf(st, i) };
  });
  const centers = steps.map((_, i) => (horizontal ? m.top : m.left) + (i + 0.5) * slot);
  const categoryLabels = useMemo(
    () => steps.map((st, i) => xTickFormatter ? xTickFormatter(st.datum[xAxisKey], i) : st.label),
    [steps, xAxisKey, xTickFormatter]
  );
  const { valueFormatter, labelFormat } = axes;
  const fmtStep = useCallback(
    (st) => tooltipFormatter ? tooltipFormatter(st) : valueFormatter ? valueFormatter(st.value, valueKey) : defaultFormatNumber(st.value),
    [tooltipFormatter, valueFormatter, valueKey]
  );
  const handleMove = useCallback(
    (e, i) => {
      var _a2;
      if (!showTooltip || !containerRef.current)
        return;
      const box = containerRef.current.getBoundingClientRect();
      const st = steps[i];
      if (!st)
        return;
      const items = [
        { name: (_a2 = kindLabels == null ? void 0 : kindLabels[st.kind]) != null ? _a2 : DEFAULT_KIND_LABELS[st.kind], value: st.value, color: colorOf(st, i), displayValue: fmtStep(st) }
      ];
      if (showRunningTotal && (st.kind === "increase" || st.kind === "decrease")) {
        items.push({
          name: runningTotalLabel,
          value: st.running,
          color: kindColor.total,
          displayValue: valueFormatter ? valueFormatter(st.running, valueKey) : defaultFormatNumber(st.running)
        });
      }
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: labelFormat ? labelFormat(st.datum[xAxisKey], st.datum, st.index) : st.label,
        items
      });
    },
    // colorOf / kindColor derive from the colour props listed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, steps, kindLabels, fmtStep, showRunningTotal, runningTotalLabel, valueFormatter, valueKey, labelFormat, xAxisKey, getBarColor, colorKey, increaseColor, decreaseColor, totalColor, subtotalColor]
  );
  const valueGrid = axes.showYAxis ? axis.ticks.map((t) => axis.scale(t)) : [0.25, 0.5, 0.75].map((t) => (horizontal ? innerW : innerH) * t);
  const grid = gridFlags(gridLines, { horizontal: !horizontal, vertical: horizontal });
  const showValueGrid = horizontal ? grid.vertical : grid.horizontal;
  const showCategoryGrid = horizontal ? grid.horizontal : grid.vertical;
  const tickIdx = horizontal ? steps.map((_, i) => i) : xTickIndices(categoryLabels, xTickInterval, slot, xTickAngle);
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  const kindsPresent = new Set(steps.map((s) => s.kind));
  const legendKinds = ["increase", "decrease", "total", ...kindsPresent.has("subtotal") ? ["subtotal"] : []];
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: containerRef,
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
            onMouseLeave: () => setTooltip(null),
            children: [
              showGrid && /* @__PURE__ */ jsxs("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                showValueGrid && valueGrid.map(
                  (g) => horizontal ? /* @__PURE__ */ jsx("line", { x1: m.left + g, y1: m.top, x2: m.left + g, y2: m.top + innerH }, g) : /* @__PURE__ */ jsx("line", { x1: m.left, y1: m.top + g, x2: m.left + innerW, y2: m.top + g }, g)
                ),
                showCategoryGrid && centers.map(
                  (c, i) => horizontal ? /* @__PURE__ */ jsx("line", { x1: m.left, y1: c, x2: m.left + innerW, y2: c }, `c${i}`) : /* @__PURE__ */ jsx("line", { x1: c, y1: m.top, x2: c, y2: m.top + innerH }, `c${i}`)
                )
              ] }),
              showTooltip && /* @__PURE__ */ jsx("g", { className: "ds-chart-waterfall-bands", fill: "transparent", children: steps.map(
                (_, i) => horizontal ? /* @__PURE__ */ jsx("rect", { x: m.left, y: m.top + i * slot, width: innerW, height: slot, onMouseMove: (e) => handleMove(e, i) }, i) : /* @__PURE__ */ jsx("rect", { x: m.left + i * slot, y: m.top, width: slot, height: innerH, onMouseMove: (e) => handleMove(e, i) }, i)
              ) }),
              bars.map(({ st, i, rect, fill }) => /* @__PURE__ */ jsx(
                "rect",
                {
                  "data-testid": "ds-chart-waterfall-bar",
                  "data-kind": st.kind,
                  x: rect.x,
                  y: rect.y,
                  width: Math.max(0, rect.w),
                  height: Math.max(0, rect.h),
                  rx: radius,
                  ry: radius,
                  fill,
                  stroke: barStroke,
                  onMouseMove: (e) => handleMove(e, i)
                },
                i
              )),
              showConnectors && steps.length > 1 && /* @__PURE__ */ jsx(
                "g",
                {
                  className: "ds-chart-waterfall-connectors",
                  stroke: connectorColor,
                  strokeWidth: connectorWidth,
                  strokeDasharray: connectorDasharray,
                  opacity: progress,
                  pointerEvents: "none",
                  children: bars.slice(0, -1).map(({ st, rect }, k) => {
                    const next = bars[k + 1].rect;
                    const level = axis.scale(st.running);
                    return horizontal ? /* @__PURE__ */ jsx("line", { "data-testid": "ds-chart-waterfall-connector", x1: m.left + level, y1: rect.y + rect.h, x2: m.left + level, y2: next.y }, k) : /* @__PURE__ */ jsx("line", { "data-testid": "ds-chart-waterfall-connector", x1: rect.x + rect.w, y1: m.top + level, x2: next.x, y2: m.top + level }, k);
                  })
                }
              ),
              label && /* @__PURE__ */ jsx("g", { className: "ds-chart-data-labels", opacity: Math.min(1, progress * 1.5), children: bars.map(({ st, i, rect }) => {
                var _a2;
                const datum = st.datum;
                const text = dataLabelFormatter ? dataLabelFormatter(st) : label.text(st.value, datum, st.index);
                return /* @__PURE__ */ jsx(
                  DataLabelText,
                  {
                    text,
                    placement: barLabelPlacement(rect, label.position, label.offset, horizontal, st.end < st.start),
                    fontSize: label.fontSize,
                    fontWeight: label.fontWeight,
                    color: (_a2 = dataLabelColor == null ? void 0 : dataLabelColor(st)) != null ? _a2 : label.color(st.value, datum, st.index)
                  },
                  `l-${i}`
                );
              }) }),
              horizontal ? /* @__PURE__ */ jsxs(Fragment, { children: [
                showXAxis && /* @__PURE__ */ jsx("g", { className: "ds-chart-category-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "end", children: steps.map((_, i) => /* @__PURE__ */ jsx("text", { x: m.left - 6, y: centers[i], dominantBaseline: "middle", children: categoryLabels[i] }, i)) }),
                axes.showYAxis && /* @__PURE__ */ jsx("g", { className: "ds-chart-value-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "middle", children: axis.ticks.map((t) => /* @__PURE__ */ jsx("text", { x: m.left + axis.scale(t), y: m.top + innerH + 16, children: axes.leftTickFormat(t) }, t)) })
              ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                axes.showYAxis && /* @__PURE__ */ jsx(
                  YAxisLabels,
                  {
                    ticks: axis.ticks,
                    scale: (v) => m.top + axis.scale(v),
                    x: m.left,
                    side: "left",
                    format: axes.leftTickFormat,
                    color: themeColors.axisText
                  }
                ),
                showXAxis && /* @__PURE__ */ jsx(
                  XAxisLabels,
                  {
                    positions: centers,
                    labels: categoryLabels,
                    indices: tickIdx,
                    y: m.top + innerH + 16,
                    angle: xTickAngle,
                    color: themeColors.axisText
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(AxisTitle, { text: bottomTitle, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ jsx(AxisTitle, { text: leftTitle, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText })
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
            items: legendKinds.map((k) => ({ key: k, label: kindLabel(k), color: kindColor[k], shape: "square" }))
          }
        )
      ]
    }
  );
};
var WaterfallChart = React.memo(WaterfallChartComponent);
WaterfallChart.displayName = "WaterfallChart";
var WaterfallChart_default = WaterfallChart;

export {
  computeWaterfallSteps,
  WaterfallChart_default
};
//# sourceMappingURL=chunk-QQS4B26S.mjs.map