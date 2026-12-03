import {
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

// src/components/charts/RadarChart.tsx
import React, { useCallback, useMemo, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var RadarChartComponent = ({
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
  style = {}
}) => {
  var _a, _b, _c, _d;
  const animCfg = resolveChartAnimation(chartAnimation, "pie");
  const animKey = useMemo(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${angleKey}`,
    [data.length, series, angleKey]
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);
  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const m = {
    top: (_a = margin == null ? void 0 : margin.top) != null ? _a : 20,
    right: (_b = margin == null ? void 0 : margin.right) != null ? _b : 30,
    bottom: (_c = margin == null ? void 0 : margin.bottom) != null ? _c : 20,
    left: (_d = margin == null ? void 0 : margin.left) != null ? _d : 30
  };
  const cx = m.left + (w - m.left - m.right) / 2;
  const cy = m.top + (h - m.top - m.bottom) / 2;
  const half = Math.max(10, Math.min(w - m.left - m.right, h - m.top - m.bottom) / 2);
  const R = typeof outerRadius === "string" && outerRadius.endsWith("%") ? half * (parseFloat(outerRadius) / 100) : typeof outerRadius === "number" ? outerRadius : half * 0.75;
  const n = Math.max(1, data.length);
  const angleOf = (i) => startAngle + 360 / n * i;
  const colorOf = (s, i) => {
    var _a2;
    return (_a2 = s.color) != null ? _a2 : colors[i % colors.length];
  };
  let lo = 0;
  let hi = -Infinity;
  data.forEach(
    (row) => series.forEach((s) => {
      const v = num(row, s.dataKey);
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    })
  );
  if (!Number.isFinite(hi) || hi <= lo)
    hi = lo + 1;
  const radial = buildValueAxis([lo, hi], [0, R], true, radiusTickCount, radiusDomain);
  const rOf = (v) => Math.max(0, radial.scale(v));
  const rings = radial.ticks.filter((t) => rOf(t) > 0.5);
  const tickFmt = radiusTickFormatter != null ? radiusTickFormatter : valueFormatter ? (v) => valueFormatter(v) : defaultFormatNumber;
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
        format: (v, k) => valueFormatter ? valueFormatter(v, k) : defaultFormatNumber(v)
      })
    };
  });
  const ringPath = (r) => {
    if (gridType === "circle")
      return `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
    return data.map((_, i) => {
      const p = polarToCartesian(cx, cy, r, angleOf(i));
      return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`;
    }).join(" ") + " Z";
  };
  const angleLabels = useMemo(
    () => data.map((d, i) => {
      var _a2;
      return angleTickFormatter ? angleTickFormatter(d[angleKey], i) : String((_a2 = d[angleKey]) != null ? _a2 : "");
    }),
    [data, angleKey, angleTickFormatter]
  );
  const handleMove = useCallback(
    (e) => {
      if (!showTooltip || data.length === 0)
        return;
      const box = e.currentTarget.getBoundingClientRect();
      const sx = box.width > 0 ? w / box.width : 1;
      const sy = box.height > 0 ? h / box.height : 1;
      const px = (e.clientX - box.left) * sx - cx;
      const py = (e.clientY - box.top) * sy - cy;
      const deg = (Math.atan2(px, -py) * 180 / Math.PI - startAngle + 720) % 360;
      const idx = Math.round(deg / (360 / n)) % n;
      const row = data[idx];
      const items = series.map((s, i) => {
        var _a2;
        const v = num(row, s.dataKey);
        return { name: (_a2 = s.name) != null ? _a2 : s.dataKey, value: v, color: colorOf(s, i), displayValue: tooltipValue(valueFormatter, v, s.dataKey) };
      });
      setTooltip({
        pointerX: e.clientX - box.left,
        pointerY: e.clientY - box.top,
        cw: box.width,
        ch: box.height,
        label: tooltipLabel(row, idx, angleKey, labelFormatter),
        items,
        activeIndex: idx
      });
    },
    // colorOf derives from series / colors
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, data, series, colors, w, h, cx, cy, startAngle, n, valueFormatter, labelFormatter, angleKey]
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
            onMouseMove: handleMove,
            onMouseLeave: () => setTooltip(null),
            children: [
              showGrid && /* @__PURE__ */ jsxs("g", { className: "ds-chart-polar-grid", "data-grid-type": gridType, stroke: gridStroke, fill: "none", strokeOpacity: 0.8, children: [
                rings.map((t) => /* @__PURE__ */ jsx("path", { d: ringPath(rOf(t)) }, t)),
                showSpokes && data.map((_, i) => {
                  const p = polarToCartesian(cx, cy, R, angleOf(i));
                  return /* @__PURE__ */ jsx("line", { x1: cx, y1: cy, x2: p.x, y2: p.y }, i);
                })
              ] }),
              polys.map(({ s, si, d, color }) => {
                var _a2, _b2, _c2, _d2;
                return /* @__PURE__ */ jsx(
                  "path",
                  {
                    "data-testid": "ds-chart-radar-series",
                    d,
                    fill: (_a2 = s.fill) != null ? _a2 : color,
                    fillOpacity: (_b2 = s.fillOpacity) != null ? _b2 : fillOpacity,
                    stroke: (_c2 = s.stroke) != null ? _c2 : color,
                    strokeWidth: (_d2 = s.strokeWidth) != null ? _d2 : strokeWidth,
                    strokeDasharray: s.strokeDasharray,
                    strokeLinejoin: "round",
                    pointerEvents: "none",
                    "data-series-index": si
                  },
                  s.dataKey
                );
              }),
              polys.map(
                ({ s, pts, color }) => {
                  var _a2;
                  return ((_a2 = s.showDots) != null ? _a2 : showDots) ? /* @__PURE__ */ jsx("g", { className: "ds-chart-radar-dots", pointerEvents: "none", children: pts.map((p) => {
                    var _a3, _b2, _c2;
                    return /* @__PURE__ */ jsx(
                      ChartSymbol,
                      {
                        shape: (_a3 = s.dotShape) != null ? _a3 : "circle",
                        cx: p.x,
                        cy: p.y,
                        size: (tooltip == null ? void 0 : tooltip.activeIndex) === p.i ? ((_b2 = s.dotSize) != null ? _b2 : dotSize) + 2 : (_c2 = s.dotSize) != null ? _c2 : dotSize,
                        fill: color,
                        stroke: themeColors.tooltipBg,
                        strokeWidth: 1
                      },
                      p.i
                    );
                  }) }, `dots-${s.dataKey}`) : null;
                }
              ),
              polys.some((p) => p.label) && /* @__PURE__ */ jsx("g", { className: "ds-chart-data-labels", opacity: progress, children: polys.map(
                ({ s, pts, label }) => label ? pts.map((p) => {
                  var _a2;
                  const row = data[p.i];
                  const v = num(row, s.dataKey);
                  return /* @__PURE__ */ jsx(
                    DataLabelText,
                    {
                      text: label.text(v, row, p.i),
                      placement: pointLabelPlacement(p.x, p.y, label.position, label.offset + ((_a2 = s.dotSize) != null ? _a2 : dotSize)),
                      fontSize: label.fontSize,
                      fontWeight: label.fontWeight,
                      color: label.color(v, row, p.i)
                    },
                    `l-${s.dataKey}-${p.i}`
                  );
                }) : null
              ) }),
              showAngleAxis && /* @__PURE__ */ jsx("g", { className: "ds-chart-angle-axis", fill: themeColors.axisText, fontSize: 11, children: data.map((_, i) => {
                const a = angleOf(i);
                const p = polarToCartesian(cx, cy, R + 10, a);
                const norm = (a % 360 + 360) % 360;
                const anchor = norm > 5 && norm < 175 ? "start" : norm > 185 && norm < 355 ? "end" : "middle";
                const baseline = norm < 5 || norm > 355 ? "auto" : norm > 175 && norm < 185 ? "hanging" : "middle";
                return /* @__PURE__ */ jsx("text", { x: p.x, y: p.y, textAnchor: anchor, dominantBaseline: baseline, children: angleLabels[i] }, i);
              }) }),
              showRadiusAxis && /* @__PURE__ */ jsx("g", { className: "ds-chart-radius-axis", fill: themeColors.axisText, fontSize: 10, textAnchor: "start", children: radial.ticks.map((t) => {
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
              var _a2, _b2;
              return {
                key: s.dataKey,
                label: (_a2 = s.name) != null ? _a2 : s.dataKey,
                color: colorOf(s, i),
                shape: ((_b2 = s.fillOpacity) != null ? _b2 : fillOpacity) > 0 ? "square" : "line"
              };
            })
          }
        )
      ]
    }
  );
};
var RadarChart = React.memo(RadarChartComponent);
RadarChart.displayName = "RadarChart";
var RadarChart_default = RadarChart;

export {
  RadarChart_default
};
//# sourceMappingURL=chunk-RZGPGIFX.mjs.map