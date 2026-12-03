import {
  resolveChartAnimation,
  useChartAnimationProgress
} from "./chunk-3R3T3GO2.mjs";
import {
  AXIS_TITLE_PAD,
  AxisTitle,
  ChartLegend,
  YAxisLabels,
  buildValueAxis,
  defaultFormatNumber,
  gridFlags
} from "./chunk-X2ZUPQUX.mjs";
import {
  ChartSymbol,
  DataLabelText,
  pointLabelPlacement,
  resolveDataLabel
} from "./chunk-6TRDREND.mjs";
import {
  CHART_COLORS,
  CHART_THEME_COLORS,
  ChartTooltip
} from "./chunk-T2LAONFI.mjs";

// src/components/charts/ScatterChart.tsx
import React, { useCallback, useMemo, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var ScatterChartComponent = ({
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
  style = {}
}) => {
  var _a, _b, _c, _d;
  const animCfg = resolveChartAnimation(chartAnimation, "pie");
  const animKey = useMemo(() => series.map((s) => {
    var _a2;
    return `${(_a2 = s.key) != null ? _a2 : s.name}:${s.data.length}`;
  }).join(","), [series]);
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = useRef(null);
  const [active, setActive] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const m = {
    top: (_a = margin == null ? void 0 : margin.top) != null ? _a : 10,
    right: (_b = margin == null ? void 0 : margin.right) != null ? _b : 20,
    bottom: (_c = margin == null ? void 0 : margin.bottom) != null ? _c : 30 + (xAxisLabel ? AXIS_TITLE_PAD : 0),
    left: (_d = margin == null ? void 0 : margin.left) != null ? _d : 48 + (yAxisLabel ? AXIS_TITLE_PAD : 0)
  };
  const innerW = w - m.left - m.right;
  const innerH = h - m.top - m.bottom;
  const all = series.flatMap((s) => s.data).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const ext = (vals) => {
    if (vals.length === 0)
      return [0, 1];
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
  const sizes = all.map((p) => p.size).filter((v) => typeof v === "number" && Number.isFinite(v));
  const [z0, z1] = sizeDomain != null ? sizeDomain : sizes.length ? [Math.min(...sizes), Math.max(...sizes)] : [0, 1];
  const [d0, d1] = sizeRange;
  const bubbleDiameter = (z) => {
    if (typeof z !== "number" || !Number.isFinite(z))
      return (d0 + d1) / 2;
    const t = z1 === z0 ? 0.5 : Math.min(1, Math.max(0, (z - z0) / (z1 - z0)));
    const a0 = d0 * d0;
    const a1 = d1 * d1;
    return Math.sqrt(a0 + (a1 - a0) * t);
  };
  const xFmt = xTickFormatter != null ? xTickFormatter : defaultFormatNumber;
  const yFmt = yTickFormatter != null ? yTickFormatter : defaultFormatNumber;
  const valueText = (v, field, p) => tooltipValueFormatter ? tooltipValueFormatter(v, field, p) : field === "x" ? xFmt(v) : field === "y" ? yFmt(v) : defaultFormatNumber(v);
  const seriesColor = (s, si) => {
    var _a2;
    return (_a2 = s.color) != null ? _a2 : colors[si % colors.length];
  };
  const markers = series.flatMap(
    (s, si) => s.data.map((p, i) => ({ p, i })).filter(({ p }) => Number.isFinite(p.x) && Number.isFinite(p.y)).map(({ p, i }) => {
      var _a2, _b2, _c2, _d2, _e;
      const diameter = bubble ? bubbleDiameter(p.size) : (_a2 = s.markerSize) != null ? _a2 : markerSize;
      return {
        id: `${si}-${i}`,
        s,
        si,
        p,
        i,
        x: m.left + xAxis.scale(p.x),
        y: m.top + yAxis.scale(p.y),
        r: diameter / 2 * progress,
        shape: (_c2 = (_b2 = p.shape) != null ? _b2 : s.shape) != null ? _c2 : shape,
        fill: (_e = (_d2 = getPointColor == null ? void 0 : getPointColor(p, i, si)) != null ? _d2 : p.color) != null ? _e : seriesColor(s, si)
      };
    })
  );
  const drawOrder = bubble ? [...markers].sort((a, b) => b.r - a.r) : markers;
  const showTip = useCallback(
    (e, mk) => {
      var _a2, _b2, _c2, _d2;
      setActive(mk.id);
      if (!showTooltip || !containerRef.current)
        return;
      const box = containerRef.current.getBoundingClientRect();
      const { p, s } = mk;
      const items = [
        { name: (_a2 = xName != null ? xName : xAxisLabel) != null ? _a2 : "X", value: p.x, color: mk.fill, displayValue: valueText(p.x, "x", p) },
        { name: (_b2 = yName != null ? yName : yAxisLabel) != null ? _b2 : "Y", value: p.y, color: mk.fill, displayValue: valueText(p.y, "y", p) }
      ];
      if (bubble && typeof p.size === "number") {
        items.push({ name: sizeName, value: p.size, color: mk.fill, displayValue: valueText(p.size, "size", p) });
      }
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: tooltipLabelFormatter ? tooltipLabelFormatter(p, s) : (_d2 = (_c2 = p.name) != null ? _c2 : s.name) != null ? _d2 : "",
        items
      });
    },
    // valueText derives from the formatter props listed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, xName, yName, xAxisLabel, yAxisLabel, bubble, sizeName, tooltipLabelFormatter, tooltipValueFormatter, xTickFormatter, yTickFormatter]
  );
  const grid = gridFlags(gridLines, { horizontal: true, vertical: true });
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  const labelCfgs = series.map(
    (s) => resolveDataLabel(s.dataLabels, showDataLabels, "y", { position: "top", format: (v) => yFmt(v) })
  );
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
            onMouseLeave: () => {
              setTooltip(null);
              setActive(null);
            },
            children: [
              showGrid && /* @__PURE__ */ jsxs("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                grid.horizontal && yAxis.ticks.map((t) => /* @__PURE__ */ jsx("line", { x1: m.left, y1: m.top + yAxis.scale(t), x2: m.left + innerW, y2: m.top + yAxis.scale(t) }, `h${t}`)),
                grid.vertical && xAxis.ticks.map((t) => /* @__PURE__ */ jsx("line", { x1: m.left + xAxis.scale(t), y1: m.top, x2: m.left + xAxis.scale(t), y2: m.top + innerH }, `v${t}`))
              ] }),
              /* @__PURE__ */ jsx("g", { className: "ds-chart-scatter-markers", children: drawOrder.map((mk) => {
                var _a2, _b2, _c2, _d2, _e, _f;
                return /* @__PURE__ */ jsx(
                  ChartSymbol,
                  {
                    "data-testid": "ds-chart-scatter-point",
                    "data-size": (mk.r * 2).toFixed(2),
                    shape: mk.shape,
                    cx: mk.x,
                    cy: mk.y,
                    size: active === mk.id ? mk.r + 2 : mk.r,
                    fill: mk.fill,
                    fillOpacity: (_b2 = (_a2 = mk.s.fillOpacity) != null ? _a2 : fillOpacity) != null ? _b2 : bubble ? 0.6 : 0.85,
                    stroke: (_d2 = (_c2 = mk.s.stroke) != null ? _c2 : markerStroke) != null ? _d2 : active === mk.id ? themeColors.tooltipText : void 0,
                    strokeWidth: 1,
                    style: { cursor: "pointer" },
                    onMouseEnter: (e) => showTip(e, mk),
                    onMouseMove: (e) => showTip(e, mk),
                    children: !showTooltip && /* @__PURE__ */ jsx("title", { children: `${(_f = (_e = mk.p.name) != null ? _e : mk.s.name) != null ? _f : ""} (${xFmt(mk.p.x)}, ${yFmt(mk.p.y)})` })
                  },
                  mk.id
                );
              }) }),
              labelCfgs.some(Boolean) && /* @__PURE__ */ jsx("g", { className: "ds-chart-data-labels", opacity: progress, children: markers.map((mk) => {
                var _a2;
                const cfg = labelCfgs[mk.si];
                if (!cfg)
                  return null;
                const datum = mk.p;
                const text = typeof showDataLabels === "object" && showDataLabels.formatter ? cfg.text(mk.p.y, datum, mk.i) : typeof mk.s.dataLabels === "object" && mk.s.dataLabels.formatter ? cfg.text(mk.p.y, datum, mk.i) : (_a2 = mk.p.name) != null ? _a2 : cfg.text(mk.p.y, datum, mk.i);
                return /* @__PURE__ */ jsx(
                  DataLabelText,
                  {
                    text,
                    placement: pointLabelPlacement(mk.x, mk.y, cfg.position, cfg.offset + mk.r),
                    fontSize: cfg.fontSize,
                    fontWeight: cfg.fontWeight,
                    color: cfg.color(mk.p.y, datum, mk.i)
                  },
                  `l-${mk.id}`
                );
              }) }),
              showYAxis && /* @__PURE__ */ jsx(YAxisLabels, { ticks: yAxis.ticks, scale: (v) => m.top + yAxis.scale(v), x: m.left, side: "left", format: yFmt, color: themeColors.axisText }),
              showXAxis && /* @__PURE__ */ jsx("g", { className: "ds-chart-x-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "middle", children: xAxis.ticks.map((t) => /* @__PURE__ */ jsx("text", { x: m.left + xAxis.scale(t), y: m.top + innerH + 16, children: xFmt(t) }, t)) }),
              /* @__PURE__ */ jsx(AxisTitle, { text: xAxisLabel, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ jsx(AxisTitle, { text: yAxisLabel, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText })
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
            items: series.map((s, si) => {
              var _a2, _b2, _c2;
              return {
                key: (_a2 = s.key) != null ? _a2 : `${si}`,
                label: (_b2 = s.name) != null ? _b2 : `Series ${si + 1}`,
                color: seriesColor(s, si),
                shape: "square",
                marker: (_c2 = s.shape) != null ? _c2 : shape
              };
            })
          }
        )
      ]
    }
  );
};
var ScatterChart = React.memo(ScatterChartComponent);
ScatterChart.displayName = "ScatterChart";
var ScatterChart_default = ScatterChart;

export {
  ScatterChart_default
};
//# sourceMappingURL=chunk-7ZKA7GYV.mjs.map