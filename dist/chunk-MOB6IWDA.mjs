import {
  RadarChart_default
} from "./chunk-RZGPGIFX.mjs";
import {
  arcPath,
  polarToCartesian
} from "./chunk-L2ZFJ4GZ.mjs";
import {
  resolveChartAnimation,
  useChartAnimationProgress
} from "./chunk-3R3T3GO2.mjs";
import {
  ChartLegend,
  buildValueAxis,
  defaultFormatNumber,
  num,
  tooltipLabel,
  tooltipValue
} from "./chunk-X2ZUPQUX.mjs";
import {
  DataLabelText,
  resolveDataLabel
} from "./chunk-6TRDREND.mjs";
import {
  CHART_COLORS,
  CHART_THEME_COLORS,
  ChartTooltip
} from "./chunk-T2LAONFI.mjs";

// src/components/charts/PolarChart.tsx
import React, { useCallback, useMemo, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var PolarBars = ({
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
  style = {}
}) => {
  var _a, _b, _c, _d;
  const animCfg = resolveChartAnimation(chartAnimation, "pie");
  const animKey = useMemo(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${stacked}`,
    [data.length, series, stacked]
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const m = { top: (_a = margin == null ? void 0 : margin.top) != null ? _a : 20, right: (_b = margin == null ? void 0 : margin.right) != null ? _b : 30, bottom: (_c = margin == null ? void 0 : margin.bottom) != null ? _c : 20, left: (_d = margin == null ? void 0 : margin.left) != null ? _d : 30 };
  const cx = m.left + (w - m.left - m.right) / 2;
  const cy = m.top + (h - m.top - m.bottom) / 2;
  const half = Math.max(10, Math.min(w - m.left - m.right, h - m.top - m.bottom) / 2);
  const R = typeof outerRadius === "string" && outerRadius.endsWith("%") ? half * (parseFloat(outerRadius) / 100) : typeof outerRadius === "number" ? outerRadius : half * 0.75;
  const n = Math.max(1, data.length);
  const step = 360 / n;
  const colorOf = (i) => {
    var _a2, _b2;
    return (_b2 = (_a2 = series[i]) == null ? void 0 : _a2.color) != null ? _b2 : colors[i % colors.length];
  };
  const sectorFill = (row, idx, si) => {
    const s = series[si];
    const custom = getBarColor == null ? void 0 : getBarColor(row, idx, s.dataKey);
    if (custom)
      return custom;
    if (colorKey) {
      const c = row[colorKey];
      if (typeof c === "string" && c)
        return c;
    }
    return colorOf(si);
  };
  let hi = 0;
  data.forEach((row) => {
    if (stacked)
      hi = Math.max(hi, series.reduce((sum, s) => sum + Math.max(0, num(row, s.dataKey)), 0));
    else
      series.forEach((s) => hi = Math.max(hi, num(row, s.dataKey)));
  });
  if (hi <= 0)
    hi = 1;
  const radial = buildValueAxis([0, hi], [0, R], true, radiusTickCount, radiusDomain);
  const rOf = (v) => Math.max(0, radial.scale(v));
  const tickFmt = radiusTickFormatter != null ? radiusTickFormatter : valueFormatter ? (v) => valueFormatter(v) : defaultFormatNumber;
  const share = Math.min(1, Math.max(0.05, 0.8 * (widthPercent / 100)));
  const slotSpan = step * share;
  const labels = series.map(
    (s) => resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
      position: "center",
      format: (v, k) => valueFormatter ? valueFormatter(v, k) : defaultFormatNumber(v)
    })
  );
  const sectors = [];
  data.forEach((row, idx) => {
    const slotStart = startAngle + idx * step + (step - slotSpan) / 2;
    let cum = 0;
    series.forEach((s, si) => {
      const v = Math.max(0, num(row, s.dataKey));
      let a0;
      let a1;
      let r0 = 0;
      let r1;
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
      if (r1 - r0 <= 0.01)
        return;
      sectors.push({
        key: `${idx}-${s.dataKey}`,
        idx,
        si,
        d: arcPath(cx, cy, r1, a0, a1, r0),
        fill: sectorFill(row, idx, si),
        mid: (a0 + a1) / 2,
        rMid: (r0 + r1) / 2,
        rOut: r1,
        value: v
      });
    });
  });
  const angleLabels = useMemo(
    () => data.map((d, i) => {
      var _a2;
      return angleTickFormatter ? angleTickFormatter(d[angleKey], i) : String((_a2 = d[angleKey]) != null ? _a2 : "");
    }),
    [data, angleKey, angleTickFormatter]
  );
  const handleMove = useCallback(
    (e, idx) => {
      setHovered(idx);
      if (!showTooltip || !containerRef.current)
        return;
      const box = containerRef.current.getBoundingClientRect();
      const row = data[idx];
      const items = series.map((s, si) => {
        var _a2;
        const v = num(row, s.dataKey);
        return { name: (_a2 = s.name) != null ? _a2 : s.dataKey, value: v, color: sectorFill(row, idx, si), displayValue: tooltipValue(valueFormatter, v, s.dataKey) };
      });
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: tooltipLabel(row, idx, angleKey, labelFormatter),
        items
      });
    },
    // sectorFill derives from series / colors / getBarColor / colorKey
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, data, series, colors, getBarColor, colorKey, valueFormatter, labelFormatter, angleKey]
  );
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: containerRef,
      className,
      style: { width: typeof width === "string" ? width : w, height: typeof height === "string" ? height : h, position: "relative", ...style },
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
              setHovered(null);
            },
            children: [
              showGrid && /* @__PURE__ */ jsxs("g", { className: "ds-chart-polar-grid", "data-grid-type": "circle", stroke: gridStroke, fill: "none", strokeOpacity: 0.8, children: [
                radial.ticks.filter((t) => rOf(t) > 0.5).map((t) => {
                  const r = rOf(t);
                  return /* @__PURE__ */ jsx("path", { d: `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z` }, t);
                }),
                data.map((_, i) => {
                  const p = polarToCartesian(cx, cy, R, startAngle + i * step);
                  return /* @__PURE__ */ jsx("line", { x1: cx, y1: cy, x2: p.x, y2: p.y }, i);
                })
              ] }),
              showTooltip && /* @__PURE__ */ jsx("g", { fill: "transparent", children: data.map((_, i) => /* @__PURE__ */ jsx("path", { d: arcPath(cx, cy, R, startAngle + i * step, startAngle + (i + 1) * step), onMouseMove: (e) => handleMove(e, i) }, i)) }),
              sectors.map((sc) => /* @__PURE__ */ jsx(
                "path",
                {
                  "data-testid": "ds-chart-polar-bar",
                  d: sc.d,
                  fill: sc.fill,
                  stroke: stroke != null ? stroke : themeColors.tooltipBg,
                  strokeWidth,
                  opacity: hovered !== null && hovered !== sc.idx ? 0.6 : 1,
                  onMouseMove: (e) => handleMove(e, sc.idx)
                },
                sc.key
              )),
              labels.some(Boolean) && /* @__PURE__ */ jsx("g", { className: "ds-chart-data-labels", opacity: progress, children: sectors.map((sc) => {
                const label = labels[sc.si];
                if (!label)
                  return null;
                const row = data[sc.idx];
                const outside = label.position !== "center" && label.position !== "inside" && label.position !== "insideEnd" && label.position !== "insideBase";
                const p = polarToCartesian(cx, cy, outside ? sc.rOut + label.offset + 6 : sc.rMid, sc.mid);
                return /* @__PURE__ */ jsx(
                  DataLabelText,
                  {
                    text: label.text(sc.value, row, sc.idx),
                    placement: { x: p.x, y: p.y, anchor: "middle", baseline: "middle", inside: !outside },
                    fontSize: label.fontSize,
                    fontWeight: label.fontWeight,
                    color: label.color(sc.value, row, sc.idx)
                  },
                  `l-${sc.key}`
                );
              }) }),
              showAngleAxis && /* @__PURE__ */ jsx("g", { className: "ds-chart-angle-axis", fill: themeColors.axisText, fontSize: 11, children: data.map((_, i) => {
                const a = startAngle + (i + 0.5) * step;
                const p = polarToCartesian(cx, cy, R + 10, a);
                const norm = (a % 360 + 360) % 360;
                const anchor = norm > 5 && norm < 175 ? "start" : norm > 185 && norm < 355 ? "end" : "middle";
                const baseline = norm < 5 || norm > 355 ? "auto" : norm > 175 && norm < 185 ? "hanging" : "middle";
                return /* @__PURE__ */ jsx("text", { x: p.x, y: p.y, textAnchor: anchor, dominantBaseline: baseline, children: angleLabels[i] }, i);
              }) }),
              showRadiusAxis && /* @__PURE__ */ jsx("g", { className: "ds-chart-radius-axis", fill: themeColors.axisText, fontSize: 10, textAnchor: "start", pointerEvents: "none", children: radial.ticks.map((t) => {
                const p = polarToCartesian(cx, cy, rOf(t), startAngle);
                return /* @__PURE__ */ jsx("text", { x: p.x + 4, y: p.y, dominantBaseline: "middle", children: tickFmt(t) }, t);
              }) })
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
              return { key: s.dataKey, label: (_a2 = s.name) != null ? _a2 : s.dataKey, color: colorOf(i), shape: "square" };
            })
          }
        )
      ]
    }
  );
};
var PolarChartComponent = (props) => {
  const {
    variant = "polar",
    stroke,
    strokeWidth,
    widthPercent = 100,
    fillOpacity = 0.4,
    ...rest
  } = props;
  delete rest.stacked;
  delete rest.getBarColor;
  delete rest.colorKey;
  if (variant === "polarBar")
    return /* @__PURE__ */ jsx(PolarBars, { ...props });
  const filled = variant === "polarFill";
  const series = stroke ? props.series.map((s) => {
    var _a;
    return { ...s, stroke: (_a = s.stroke) != null ? _a : stroke };
  }) : props.series;
  return /* @__PURE__ */ jsx(
    RadarChart_default,
    {
      ...rest,
      series,
      gridType: "circle",
      fillOpacity: filled ? fillOpacity : 0,
      showDots: variant === "polar",
      strokeWidth: Math.max(0.5, (strokeWidth != null ? strokeWidth : 2) * (widthPercent / 100))
    }
  );
};
var PolarChart = React.memo(PolarChartComponent);
PolarChart.displayName = "PolarChart";
var PolarChart_default = PolarChart;

export {
  PolarChart_default
};
//# sourceMappingURL=chunk-MOB6IWDA.mjs.map