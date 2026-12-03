"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/entries/charts.ts
var charts_exports = {};
__export(charts_exports, {
  AreaChart: () => AreaChart_default,
  BarChart: () => BarChart_default,
  CHART_COLORS: () => CHART_COLORS,
  CHART_THEME_COLORS: () => CHART_THEME_COLORS,
  ChartTooltip: () => ChartTooltip,
  ComposedChart: () => ComposedChart_default,
  LineChart: () => LineChart_default,
  PieChart: () => PieChart_default,
  PolarChart: () => PolarChart_default,
  RadarChart: () => RadarChart_default,
  ScatterChart: () => ScatterChart_default,
  WaterfallChart: () => WaterfallChart_default,
  computeWaterfallSteps: () => computeWaterfallSteps,
  pieLabelNamePercent: () => pieLabelNamePercent
});
module.exports = __toCommonJS(charts_exports);

// src/components/charts/LineChart.tsx
var import_react4 = __toESM(require("react"));

// src/components/charts/Chart.types.ts
var CHART_THEME_COLORS = {
  light: {
    tooltipBg: "var(--color-bg-surface)",
    tooltipBorder: "var(--color-border-default)",
    tooltipText: "var(--color-text-primary)",
    legendText: "var(--color-text-secondary)",
    axisText: "var(--color-text-secondary)",
    gridColor: "var(--color-border-default)"
  },
  dark: {
    tooltipBg: "var(--color-bg-surface)",
    tooltipBorder: "var(--color-border-default)",
    tooltipText: "var(--color-text-primary)",
    legendText: "var(--color-text-secondary)",
    axisText: "var(--color-text-secondary)",
    gridColor: "var(--color-border-subtle)"
  }
};
var CHART_COLORS = [
  "var(--button-primary-default-bg)",
  "var(--color-state-success)",
  "var(--color-state-warning)",
  "var(--color-state-error)",
  "var(--color-accent-lavender-40)",
  "var(--color-accent-sky-10)",
  "var(--color-accent-mint-10)",
  "var(--color-accent-amber-10)"
];

// src/components/charts/chartPrimitives.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function AnimatedLineStroke({
  pathD,
  progress,
  color,
  strokeWidth
}) {
  const ref = (0, import_react.useRef)(null);
  const [length, setLength] = (0, import_react.useState)(0);
  (0, import_react.useLayoutEffect)(() => {
    const el = ref.current;
    if (!el || !pathD) {
      setLength(0);
      return;
    }
    try {
      setLength(el.getTotalLength());
    } catch (e) {
      setLength(0);
    }
  }, [pathD]);
  const len = length || 1;
  const offset = len * (1 - progress);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "path",
    {
      ref,
      d: pathD,
      fill: "none",
      stroke: color,
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeDasharray: len,
      strokeDashoffset: offset
    }
  );
}

// src/components/charts/ChartTooltip.tsx
var import_react2 = __toESM(require("react"));
var import_jsx_runtime2 = require("react/jsx-runtime");
function cls(...parts) {
  return parts.filter(Boolean).join(" ");
}
var ChartTooltip = import_react2.default.memo(function ChartTooltip2({
  theme,
  open,
  pointerX,
  pointerY,
  containerWidth,
  containerHeight,
  label,
  items,
  animation = true,
  followPointer = true
}) {
  const themeColors = CHART_THEME_COLORS[theme];
  const ref = (0, import_react2.useRef)(null);
  const [pos, setPos] = (0, import_react2.useState)({ left: 0, top: 0 });
  const [enter, setEnter] = (0, import_react2.useState)(false);
  (0, import_react2.useLayoutEffect)(() => {
    if (!open || !ref.current)
      return;
    const el = ref.current;
    const tw = el.offsetWidth;
    const th = el.offsetHeight;
    const pad = 8;
    const gap = 12;
    let left = pointerX + gap;
    let top = pointerY + gap;
    if (followPointer) {
      if (left + tw > containerWidth - pad) {
        left = pointerX - tw - gap;
      }
      if (top + th > containerHeight - pad) {
        top = pointerY - th - gap;
      }
      if (left < pad)
        left = pad;
      if (top < pad)
        top = pad;
    }
    left = Math.max(pad, Math.min(left, Math.max(pad, containerWidth - tw - pad)));
    top = Math.max(pad, Math.min(top, Math.max(pad, containerHeight - th - pad)));
    setPos({ left, top });
  }, [
    open,
    pointerX,
    pointerY,
    containerWidth,
    containerHeight,
    followPointer,
    label,
    items.length
  ]);
  import_react2.default.useEffect(() => {
    if (!open) {
      setEnter(false);
      return;
    }
    setEnter(false);
    const id = requestAnimationFrame(() => setEnter(true));
    return () => cancelAnimationFrame(id);
  }, [open]);
  if (!open)
    return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      ref,
      role: "tooltip",
      "data-chart-theme": theme,
      className: cls(
        "ds-chart-tooltip",
        animation && "ds-chart-tooltip--motion",
        animation && enter && "ds-chart-tooltip--enter"
      ),
      style: {
        left: pos.left,
        top: pos.top,
        background: themeColors.tooltipBg,
        border: `1px solid ${themeColors.tooltipBorder}`,
        color: themeColors.tooltipText
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "div",
          {
            className: "ds-chart-tooltip__label",
            style: {
              borderBottomWidth: 1,
              borderBottomStyle: "solid",
              borderBottomColor: themeColors.tooltipBorder
            },
            children: label
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ds-chart-tooltip__rows", children: items.map((item, i) => {
          var _a;
          return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ds-chart-tooltip__row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ds-chart-tooltip__dot", style: { background: item.color }, "aria-hidden": true }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ds-chart-tooltip__name", style: { color: themeColors.legendText }, children: item.name }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ds-chart-tooltip__value", children: (_a = item.displayValue) != null ? _a : item.value })
          ] }, `${item.name}-${i}`);
        }) })
      ]
    }
  );
});

// src/components/charts/useChartAnimation.ts
var import_react3 = require("react");
var DEFAULT_MS_LINE = 800;
var DEFAULT_MS_BAR = 650;
var DEFAULT_MS_PIE = 750;
function resolveChartAnimation(option, kind) {
  var _a, _b;
  const base = kind === "bar" ? DEFAULT_MS_BAR : kind === "pie" ? DEFAULT_MS_PIE : DEFAULT_MS_LINE;
  if (option === false) {
    return { enabled: false, durationMs: base, easing: "ease-out", barStagger: false };
  }
  if (option === true || option === void 0) {
    return { enabled: true, durationMs: base, easing: "ease-out", barStagger: false };
  }
  const obj = option;
  return {
    enabled: obj.enabled !== false,
    durationMs: (_a = obj.durationMs) != null ? _a : base,
    easing: (_b = obj.easing) != null ? _b : "ease-out",
    barStagger: obj.barStagger === true
  };
}
function chartEase(t, preset) {
  const x = Math.min(1, Math.max(0, t));
  switch (preset) {
    case "linear":
      return x;
    case "ease-in":
      return x * x * x;
    case "ease-out":
      return 1 - (1 - x) ** 3;
    case "ease-in-out":
      return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
    case "default":
    default:
      return 1 - (1 - x) ** 3;
  }
}
function usePrefersReducedMotion() {
  const [reduced, setReduced] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduced;
}
function useChartAnimationProgress(enabled, durationMs, easing, resetKey) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = (0, import_react3.useState)(() => !enabled || reduced ? 1 : 0);
  (0, import_react3.useEffect)(() => {
    if (!enabled || reduced) {
      setProgress(1);
      return;
    }
    setProgress(0);
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / Math.max(16, durationMs));
      setProgress(chartEase(t, easing));
      if (t < 1)
        raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, reduced, durationMs, easing, resetKey]);
  return reduced ? 1 : progress;
}
function barProgressForIndex(global, index, total, stagger) {
  if (!stagger || total <= 1)
    return global;
  const w = 0.55;
  const start = total > 1 ? index / (total - 1) * w : 0;
  if (global <= start)
    return 0;
  return Math.min(1, (global - start) / (1 - start));
}

// src/components/charts/utils.ts
function getValueExtent(data, series, stacked = false) {
  let min = Infinity;
  let max = -Infinity;
  if (stacked) {
    min = 0;
    for (const row of data) {
      let sum = 0;
      for (const s of series) {
        const v = row[s.dataKey];
        sum += typeof v === "number" ? v : 0;
      }
      if (sum > max)
        max = sum;
    }
  } else {
    for (const row of data) {
      for (const s of series) {
        const v = row[s.dataKey];
        if (typeof v === "number") {
          const n = v;
          if (n < min)
            min = n;
          if (n > max)
            max = n;
        }
      }
    }
  }
  if (min === Infinity)
    min = 0;
  if (max === -Infinity)
    max = 100;
  if (min === max)
    max = min + 1;
  return [min, max];
}
function linePath(points, curve) {
  if (points.length === 0)
    return "";
  if (points.length === 1)
    return `M ${points[0].x} ${points[0].y}`;
  if (curve === "linear") {
    return points.map((p, i) => i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`).join(" ");
  }
  if (curve === "step" || curve === "stepBefore" || curve === "stepAfter") {
    const parts = [`M ${points[0].x} ${points[0].y}`];
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      if (curve === "step") {
        const midX = (prev.x + curr.x) / 2;
        parts.push(`L ${midX} ${prev.y}`);
        parts.push(`L ${midX} ${curr.y}`);
        parts.push(`L ${curr.x} ${curr.y}`);
      } else if (curve === "stepBefore") {
        parts.push(`L ${curr.x} ${prev.y}`);
        parts.push(`L ${curr.x} ${curr.y}`);
      } else {
        parts.push(`L ${prev.x} ${curr.y}`);
        parts.push(`L ${curr.x} ${curr.y}`);
      }
    }
    return parts.join(" ");
  }
  const d = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 1; i < points.length; i++) {
    const p0 = points[Math.max(0, i - 2)];
    const p1 = points[i - 1];
    const p2 = points[i];
    const p3 = points[Math.min(points.length - 1, i + 1)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d.push(`C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p2.x} ${p2.y}`);
  }
  return d.join(" ");
}
function areaPath(points, baseY, curve) {
  if (points.length === 0)
    return "";
  const line = linePath(points, curve);
  const close = `L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`;
  return line + " " + close;
}
function degToRad(deg) {
  return deg * Math.PI / 180;
}
function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = degToRad(angleDeg - 90);
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
function arcPath(cx, cy, r, startAngleDeg, endAngleDeg, innerRadius = 0) {
  const span = endAngleDeg - startAngleDeg;
  if (span <= 0)
    return "";
  const start = polarToCartesian(cx, cy, r, startAngleDeg);
  const end = polarToCartesian(cx, cy, r, endAngleDeg);
  const largeArc = span >= 180 ? 1 : 0;
  const sweep = 1;
  if (innerRadius <= 0) {
    return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} ${sweep} ${end.x} ${end.y} Z`;
  }
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngleDeg);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endAngleDeg);
  const innerLargeArc = span >= 180 ? 1 : 0;
  return `M ${innerStart.x} ${innerStart.y} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} ${sweep} ${end.x} ${end.y} L ${innerEnd.x} ${innerEnd.y} A ${innerRadius} ${innerRadius} 0 ${innerLargeArc} 0 ${innerStart.x} ${innerStart.y} Z`;
}

// src/components/charts/chartMarks.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var fmt = (n) => Number(n.toFixed(3));
function polygon(pts) {
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${fmt(x)} ${fmt(y)}`).join(" ") + " Z";
}
function symbolPath(shape, cx, cy, r) {
  const rr = Math.max(0, r);
  switch (shape) {
    case "square": {
      const h = rr * 0.9;
      return polygon([
        [cx - h, cy - h],
        [cx + h, cy - h],
        [cx + h, cy + h],
        [cx - h, cy + h]
      ]);
    }
    case "diamond":
      return polygon([
        [cx, cy - rr * 1.2],
        [cx + rr * 0.8, cy],
        [cx, cy + rr * 1.2],
        [cx - rr * 0.8, cy]
      ]);
    case "triangle":
    case "triangleDown": {
      const R = rr * 1.2;
      const base = shape === "triangle" ? -90 : 90;
      return polygon(
        [0, 120, 240].map((a) => {
          const rad = (base + a) * Math.PI / 180;
          return [cx + R * Math.cos(rad), cy + R * Math.sin(rad)];
        })
      );
    }
    case "cross":
    case "plus": {
      const t = rr / 3;
      return polygon([
        [cx - t, cy - rr],
        [cx + t, cy - rr],
        [cx + t, cy - t],
        [cx + rr, cy - t],
        [cx + rr, cy + t],
        [cx + t, cy + t],
        [cx + t, cy + rr],
        [cx - t, cy + rr],
        [cx - t, cy + t],
        [cx - rr, cy + t],
        [cx - rr, cy - t],
        [cx - t, cy - t]
      ]);
    }
    case "star": {
      const outer = rr * 1.2;
      const inner = outer * 0.45;
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const rad = (-90 + i * 36) * Math.PI / 180;
        const d = i % 2 === 0 ? outer : inner;
        pts.push([cx + d * Math.cos(rad), cy + d * Math.sin(rad)]);
      }
      return polygon(pts);
    }
    case "wye": {
      const t = rr / 3.2;
      const pts = [];
      for (let k = 0; k < 3; k++) {
        const a = (-90 + k * 120) * Math.PI / 180;
        const ux = Math.cos(a);
        const uy = Math.sin(a);
        const px = -uy;
        const py = ux;
        pts.push([cx + px * t + ux * (t * 0.58), cy + py * t + uy * (t * 0.58)]);
        pts.push([cx + px * t + ux * rr, cy + py * t + uy * rr]);
        pts.push([cx - px * t + ux * rr, cy - py * t + uy * rr]);
      }
      return polygon(pts);
    }
    case "circle":
    default:
      return `M ${fmt(cx - rr)} ${fmt(cy)} a ${fmt(rr)} ${fmt(rr)} 0 1 0 ${fmt(2 * rr)} 0 a ${fmt(rr)} ${fmt(rr)} 0 1 0 ${fmt(-2 * rr)} 0 Z`;
  }
}
function ChartSymbol({
  shape = "circle",
  cx,
  cy,
  size,
  ...rest
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: symbolPath(shape, cx, cy, size), "data-shape": shape, ...rest });
}
function resolveDataLabel(seriesOpt, chartOpt, dataKey, defaults) {
  var _a, _b, _c;
  if (seriesOpt === false)
    return null;
  if (seriesOpt === void 0 && !chartOpt)
    return null;
  const chartCfg = typeof chartOpt === "object" ? chartOpt : {};
  const seriesCfg = typeof seriesOpt === "object" ? seriesOpt : {};
  const cfg = { ...chartCfg, ...seriesCfg };
  const color = cfg.color;
  return {
    position: (_a = cfg.position) != null ? _a : defaults.position,
    text: (v, d, i) => cfg.formatter ? cfg.formatter(v, d, i, dataKey) : defaults.format(v, dataKey),
    offset: (_b = cfg.offset) != null ? _b : 4,
    fontSize: (_c = cfg.fontSize) != null ? _c : 11,
    fontWeight: cfg.fontWeight,
    color: (v, d, i) => typeof color === "function" ? color(v, d, i) : color
  };
}
function barLabelPlacement(rect, position, offset, horizontal, negative) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const top = { x: cx, y: rect.y - offset, anchor: "middle", baseline: "auto" };
  const bottom = { x: cx, y: rect.y + rect.h + offset, anchor: "middle", baseline: "hanging" };
  const left = { x: rect.x - offset, y: cy, anchor: "end", baseline: "middle" };
  const right = { x: rect.x + rect.w + offset, y: cy, anchor: "start", baseline: "middle" };
  switch (position) {
    case "top":
      return { ...top, inside: false };
    case "bottom":
      return { ...bottom, inside: false };
    case "left":
      return { ...left, inside: false };
    case "right":
      return { ...right, inside: false };
    case "center":
      return { x: cx, y: cy, anchor: "middle", baseline: "middle", inside: true };
    case "inside":
    case "insideEnd":
    case "insideBase": {
      const atEnd = position !== "insideBase";
      const farSide = atEnd !== negative;
      if (horizontal) {
        return farSide ? { x: rect.x + rect.w - offset, y: cy, anchor: "end", baseline: "middle", inside: true } : { x: rect.x + offset, y: cy, anchor: "start", baseline: "middle", inside: true };
      }
      return farSide ? { x: cx, y: rect.y + offset, anchor: "middle", baseline: "hanging", inside: true } : { x: cx, y: rect.y + rect.h - offset, anchor: "middle", baseline: "auto", inside: true };
    }
    case "outside":
    default:
      if (horizontal)
        return { ...negative ? left : right, inside: false };
      return { ...negative ? bottom : top, inside: false };
  }
}
function pointLabelPlacement(x, y, position, offset) {
  switch (position) {
    case "bottom":
      return { x, y: y + offset, anchor: "middle", baseline: "hanging", inside: false };
    case "left":
      return { x: x - offset, y, anchor: "end", baseline: "middle", inside: false };
    case "right":
      return { x: x + offset, y, anchor: "start", baseline: "middle", inside: false };
    case "center":
    case "inside":
    case "insideEnd":
    case "insideBase":
      return { x, y, anchor: "middle", baseline: "middle", inside: false };
    case "top":
    case "outside":
    default:
      return { x, y: y - offset, anchor: "middle", baseline: "auto", inside: false };
  }
}
var DATA_LABEL_COLORS = {
  outside: "var(--color-text-secondary)",
  inside: "var(--color-text-on-primary)"
};
function DataLabelText({
  text,
  placement,
  fontSize,
  fontWeight,
  color,
  opacity
}) {
  if (!text)
    return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "text",
    {
      className: "ds-chart-data-label",
      x: placement.x,
      y: placement.y,
      textAnchor: placement.anchor,
      dominantBaseline: placement.baseline,
      fontSize,
      fontWeight,
      fill: color != null ? color : placement.inside ? DATA_LABEL_COLORS.inside : DATA_LABEL_COLORS.outside,
      opacity,
      pointerEvents: "none",
      children: text
    }
  );
}

// src/components/charts/cartesian.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var AXIS_FONT_SIZE = 11;
var APPROX_CHAR_W = 6.5;
var defaultNumberFormat = typeof Intl !== "undefined" ? new Intl.NumberFormat(void 0, { maximumFractionDigits: 2 }) : null;
function defaultFormatNumber(v) {
  if (!Number.isFinite(v))
    return "";
  return defaultNumberFormat ? defaultNumberFormat.format(v) : String(Math.round(v * 100) / 100);
}
function isMissing(row, key) {
  const v = row == null ? void 0 : row[key];
  if (typeof v === "number")
    return !Number.isFinite(v);
  if (typeof v === "string")
    return v.trim() === "" || !Number.isFinite(Number(v));
  return true;
}
function num(row, key) {
  const v = row == null ? void 0 : row[key];
  if (typeof v === "number")
    return Number.isFinite(v) ? v : 0;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}
function niceNum(range, round) {
  const exp = Math.floor(Math.log10(range));
  const f = range / 10 ** exp;
  let nf;
  if (round)
    nf = f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10;
  else
    nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
  return nf * 10 ** exp;
}
function niceTicks(min, max, count = 5) {
  let lo = Math.min(min, max);
  let hi = Math.max(min, max);
  if (lo === hi) {
    hi = lo === 0 ? 1 : lo + Math.abs(lo) * 0.5;
    if (lo > 0)
      lo = 0;
  }
  const n = Math.max(2, Math.round(count));
  const step = niceNum(niceNum(hi - lo, false) / (n - 1), true);
  const nLo = Math.floor(lo / step) * step;
  const nHi = Math.ceil(hi / step) * step;
  const ticks = [];
  const decimals = Math.max(0, -Math.floor(Math.log10(step)) + 1);
  for (let t = nLo; t <= nHi + step / 2; t += step) {
    ticks.push(Number(t.toFixed(decimals)));
  }
  return { domain: [nLo, nHi], ticks };
}
function resolveAxes(props, series) {
  var _a, _b, _c, _d;
  const hasRight = series.some((s) => s.yAxis === "right");
  const vf = props.valueFormatter;
  const leftTickFormat = (_a = props.yTickFormatter) != null ? _a : vf ? (v) => vf(v) : defaultFormatNumber;
  const rightTickFormat = (_b = props.rightYTickFormatter) != null ? _b : leftTickFormat;
  const showYAxis = (_c = props.showYAxis) != null ? _c : Boolean(vf) || Boolean(props.yTickFormatter) || hasRight;
  return {
    showYAxis,
    hasRight,
    leftTickFormat,
    rightTickFormat,
    labelFormat: (_d = props.labelFormatter) != null ? _d : props.tooltipLabelFormatter,
    valueFormatter: vf,
    tooltipFormatter: props.tooltipFormatter
  };
}
function tooltipLabel(row, index, xAxisKey, labelFormat) {
  const raw = row[xAxisKey];
  return labelFormat ? labelFormat(raw, row, index) : String(raw != null ? raw : "");
}
function tooltipValue(vf, value, dataKey, tf, datum, index = 0) {
  if (tf && datum)
    return tf(value, dataKey, datum, index);
  return vf ? vf(value, dataKey) : void 0;
}
function xTickIndices(labels, interval, slotWidth, angle = 0) {
  const n = labels.length;
  if (n === 0)
    return [];
  let step = 1;
  if (interval === "auto") {
    const maxChars = labels.reduce((m, l) => Math.max(m, l.length), 0);
    const textW = maxChars * APPROX_CHAR_W;
    const rad = Math.abs(angle) * Math.PI / 180;
    const footprint = rad > 0.05 ? Math.min(textW, (AXIS_FONT_SIZE + 3) / Math.sin(rad)) : textW;
    step = Math.max(1, Math.ceil((footprint + 4) / Math.max(1, slotWidth)));
  } else if (typeof interval === "number" && interval > 0) {
    step = Math.floor(interval) + 1;
  }
  const out = [];
  for (let i = 0; i < n; i += step)
    out.push(i);
  return out;
}
function XAxisLabels({
  positions,
  labels,
  indices,
  y,
  angle = 0,
  color
}) {
  const rotated = Math.abs(angle) > 0.01;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "g",
    {
      className: "ds-chart-x-axis",
      fill: color,
      fontSize: AXIS_FONT_SIZE,
      textAnchor: rotated ? angle < 0 ? "end" : "start" : "middle",
      children: indices.map((i) => {
        const x = positions[i];
        if (x === void 0)
          return null;
        if (!rotated) {
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x, y, children: labels[i] }, i);
        }
        const ry = y - 6;
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x, y: ry, dy: "0.71em", transform: `rotate(${angle} ${x} ${ry})`, children: labels[i] }, i);
      })
    }
  );
}
function YAxisLabels({
  ticks,
  scale,
  x,
  side,
  format,
  color
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "g",
    {
      className: `ds-chart-y-axis ds-chart-y-axis--${side}`,
      fill: color,
      fontSize: AXIS_FONT_SIZE,
      textAnchor: side === "left" ? "end" : "start",
      children: ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x: side === "left" ? x - 6 : x + 6, y: scale(t), dominantBaseline: "middle", children: format(t) }, t))
    }
  );
}
function ChartLegend({
  items,
  position,
  textColor
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "div",
    {
      className: "ds-chart-legend",
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        justifyContent: position === "left" ? "flex-start" : position === "right" ? "flex-end" : "center",
        marginTop: position === "top" ? 0 : 8,
        marginBottom: position === "bottom" ? 0 : 8,
        fontSize: 12
      },
      children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
        it.marker ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { "aria-hidden": true, width: 12, height: 12, viewBox: "0 0 12 12", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: symbolPath(it.marker, 6, 6, 5), fill: it.color }) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "span",
          {
            "aria-hidden": true,
            style: {
              width: 12,
              height: it.shape === "line" ? 3 : 12,
              borderRadius: 2,
              background: it.color,
              opacity: it.shape === "band" ? 0.35 : 1
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { color: textColor }, children: it.label })
      ] }, it.key))
    }
  );
}
function buildValueAxis(extent, range, visible, tickCount = 5, fixed) {
  const lo = fixed && typeof fixed[0] === "number" && Number.isFinite(fixed[0]) ? fixed[0] : void 0;
  const hi = fixed && typeof fixed[1] === "number" && Number.isFinite(fixed[1]) ? fixed[1] : void 0;
  let domain = extent;
  let ticks = [];
  if (lo === void 0 && hi === void 0) {
    if (visible) {
      const nice = niceTicks(extent[0], extent[1], tickCount);
      domain = nice.domain;
      ticks = nice.ticks;
    }
  } else {
    const nice = niceTicks(lo != null ? lo : Math.min(extent[0], hi != null ? hi : extent[0]), hi != null ? hi : Math.max(extent[1], lo != null ? lo : extent[1]), tickCount);
    let d02 = lo != null ? lo : visible ? nice.domain[0] : extent[0];
    let d12 = hi != null ? hi : visible ? nice.domain[1] : extent[1];
    if (d02 === d12)
      d12 = d02 + 1;
    if (d02 > d12)
      [d02, d12] = [d12, d02];
    domain = [d02, d12];
    if (visible) {
      const eps = (d12 - d02) * 1e-9;
      ticks = niceTicks(d02, d12, tickCount).ticks.filter((t) => t >= d02 - eps && t <= d12 + eps);
      if (ticks.length < 2)
        ticks = [d02, d12];
    }
  }
  const [d0, d1] = domain;
  const span = d1 - d0 || 1;
  const k = (range[1] - range[0]) / span;
  const clamp = lo !== void 0 || hi !== void 0;
  const rMin = Math.min(range[0], range[1]);
  const rMax = Math.max(range[0], range[1]);
  return {
    domain,
    ticks,
    scale: clamp ? (v) => Math.min(rMax, Math.max(rMin, range[0] + (v - d0) * k)) : (v) => range[0] + (v - d0) * k
  };
}
var AXIS_TITLE_PAD = 18;
function AxisTitle({
  text,
  side,
  plot,
  width,
  height,
  color
}) {
  if (!text)
    return null;
  const common = { fill: color, fontSize: AXIS_FONT_SIZE, textAnchor: "middle" };
  if (side === "bottom") {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { className: "ds-chart-axis-title ds-chart-axis-title--bottom", x: plot.left + plot.width / 2, y: height - 4, ...common, children: text });
  }
  const x = side === "left" ? 12 : width - 12;
  const y = plot.top + plot.height / 2;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "text",
    {
      className: `ds-chart-axis-title ds-chart-axis-title--${side}`,
      x,
      y,
      transform: `rotate(${side === "left" ? -90 : 90} ${x} ${y})`,
      ...common,
      children: text
    }
  );
}
function gridFlags(mode, defaults) {
  if (!mode)
    return defaults;
  return { horizontal: mode !== "vertical", vertical: mode !== "horizontal" };
}
function seriesOnSide(series, side) {
  return series.filter((s) => {
    var _a;
    return ((_a = s.yAxis) != null ? _a : "left") === side;
  });
}

// src/components/charts/LineChart.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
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
  const animKey = (0, import_react4.useMemo)(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${xAxisKey}-${curve}`,
    [data.length, series, xAxisKey, curve]
  );
  const animProgress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const [tooltip, setTooltip] = (0, import_react4.useState)(null);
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
  const xLabels = (0, import_react4.useMemo)(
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
  const handleMouseMove = (0, import_react4.useCallback)(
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
  const handleMouseLeave = (0, import_react4.useCallback)(() => setTooltip(null), []);
  const gridYs = axes.showYAxis ? leftAxis.ticks.map((t) => leftAxis.scale(t)) : [0.25, 0.5, 0.75].map((t) => innerH * t);
  const tickIdx = xTickIndices(xLabels, xTickInterval, innerW / Math.max(1, data.length - 1), xTickAngle);
  const grid = gridFlags(gridLines, { horizontal: true, vertical: true });
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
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
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                grid.horizontal && gridYs.map((gy) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("line", { x1: m.left, y1: m.top + gy, x2: m.left + innerW, y2: m.top + gy }, gy)),
                grid.vertical && (gridLines ? tickIdx.map((idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("line", { x1: m.left + xScale(idx), y1: m.top, x2: m.left + xScale(idx), y2: m.top + innerH }, `v${idx}`)) : xLabels.slice(0, 6).map((_, i) => {
                  const idx = Math.floor(i / 5 * (data.length - 1));
                  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("line", { x1: m.left + xScale(idx), y1: m.top, x2: m.left + xScale(idx), y2: m.top + innerH }, i);
                }))
              ] }),
              paths.map(({ key, path: pathD, points, color, width: sw, dash, shape, r: dotR }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { children: [
                dash ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
                ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AnimatedLineStroke, { pathD, progress: animProgress, color, strokeWidth: sw }),
                showDots && points.map(
                  (p, i) => p.missing ? null : shape && shape !== "circle" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
                  ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
              paths.some((p) => p.label) && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("g", { className: "ds-chart-data-labels", opacity: Math.min(1, animProgress * 1.5), children: paths.map(
                ({ key, points, label, r: dotR }) => label ? points.map((p) => {
                  if (p.missing)
                    return null;
                  const row = data[p.i];
                  const v = num(row, key);
                  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
              showTooltip && showCrosshair && tooltip !== null && data.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { className: "ds-chart-crosshair", pointerEvents: "none", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
                  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
              axes.showYAxis && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
              axes.showYAxis && axes.hasRight && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
              showXAxis && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AxisTitle, { text: xAxisLabel, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AxisTitle, { text: yAxisLabel, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AxisTitle, { text: rightTitle, side: "right", plot: plotBox, width: w, height: h, color: themeColors.axisText })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
var LineChart_default = import_react4.default.memo(LineChartComponent);

// src/components/charts/BarChart.tsx
var import_react5 = __toESM(require("react"));
var import_jsx_runtime6 = require("react/jsx-runtime");
var DEFAULT_COLORS2 = [
  "var(--button-primary-default-bg)",
  "var(--color-state-success)",
  "var(--color-state-warning)",
  "var(--color-state-error)",
  "var(--color-accent-lavender-40)"
];
var STACK_GAP = 2;
function valueExtent(data, series, stacked) {
  let lo = 0;
  let hi = 0;
  for (const row of data) {
    if (stacked) {
      let pos = 0;
      let neg = 0;
      for (const s of series) {
        const v = num(row, s.dataKey);
        if (v >= 0)
          pos += v;
        else
          neg += v;
      }
      hi = Math.max(hi, pos);
      lo = Math.min(lo, neg);
    } else {
      for (const s of series) {
        const v = num(row, s.dataKey);
        hi = Math.max(hi, v);
        lo = Math.min(lo, v);
      }
    }
  }
  if (lo === hi)
    hi = lo + 1;
  return [lo, hi];
}
var BarChartComponent = (props) => {
  var _a, _b, _c, _d;
  const {
    data,
    xAxisKey = "name",
    series,
    colors = DEFAULT_COLORS2,
    layout = "vertical",
    orientation,
    barSize = 24,
    barGap = 4,
    barCategoryGap = "10%",
    radius = 4,
    stacked = false,
    getBarColor,
    colorKey,
    barStroke,
    categoryAxisWidth,
    missingValues = "zero",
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
    chartAnimation = true,
    className = "",
    style = {},
    xTickAngle = 0,
    xTickInterval = 0,
    yTickCount = 5,
    xTickFormatter
  } = props;
  const horizontal = orientation ? orientation === "horizontal-bars" : layout === "horizontal";
  const axisSeries = horizontal ? series.map((s) => ({ ...s, yAxis: "left" })) : series;
  const axes = resolveAxes(props, axisSeries);
  const animCfg = resolveChartAnimation(chartAnimation, "bar");
  const animKey = (0, import_react5.useMemo)(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${xAxisKey}-${horizontal}-${stacked}`,
    [data.length, series, xAxisKey, horizontal, stacked]
  );
  const animProgress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = (0, import_react5.useRef)(null);
  const [tooltip, setTooltip] = (0, import_react5.useState)(null);
  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const leftTitle = horizontal ? xAxisLabel : yAxisLabel;
  const bottomTitle = horizontal ? yAxisLabel : xAxisLabel;
  const rightTitle = !horizontal && axes.hasRight ? rightYAxisLabel : void 0;
  const m = {
    top: (_a = margin == null ? void 0 : margin.top) != null ? _a : 10,
    right: (_b = margin == null ? void 0 : margin.right) != null ? _b : (axes.hasRight && axes.showYAxis ? 48 : 20) + (rightTitle ? AXIS_TITLE_PAD : 0),
    bottom: (_c = margin == null ? void 0 : margin.bottom) != null ? _c : 30 + (bottomTitle ? AXIS_TITLE_PAD : 0),
    left: (_d = margin == null ? void 0 : margin.left) != null ? _d : (horizontal && categoryAxisWidth !== void 0 ? categoryAxisWidth : 40) + (leftTitle ? AXIS_TITLE_PAD : 0)
  };
  const innerW = w - m.left - m.right;
  const innerH = h - m.top - m.bottom;
  const n = Math.max(1, data.length);
  const skipMissing = missingValues === "skip";
  const sideOf = (s) => axes.hasRight && s.yAxis === "right" ? "right" : "left";
  const valueRange = horizontal ? [0, innerW] : [innerH, 0];
  const leftAxis = buildValueAxis(
    valueExtent(data, axes.hasRight ? axisSeries.filter((s) => sideOf(s) === "left") : axisSeries, stacked),
    valueRange,
    axes.showYAxis,
    yTickCount,
    yDomain
  );
  const rightAxis = axes.hasRight ? buildValueAxis(
    valueExtent(data, axisSeries.filter((s) => sideOf(s) === "right"), stacked),
    valueRange,
    axes.showYAxis,
    yTickCount,
    rightYDomain
  ) : leftAxis;
  const scaleFor = (s) => sideOf(s) === "right" ? rightAxis.scale : leftAxis.scale;
  const bandLen = horizontal ? innerH : innerW;
  const slot = bandLen / n;
  const catGap = typeof barCategoryGap === "string" && barCategoryGap.endsWith("%") ? slot * (parseFloat(barCategoryGap) / 100) : typeof barCategoryGap === "number" ? barCategoryGap : 8;
  const groupWidth = slot - catGap;
  const stackSides = axes.hasRight ? ["left", "right"] : ["left"];
  const barsPerGroup = stacked ? stackSides.length : series.length;
  const barWidth = Math.min(barSize, Math.max(2, (groupWidth - (barsPerGroup - 1) * barGap) / Math.max(1, barsPerGroup)));
  const totalBarWidth = barsPerGroup * barWidth + (barsPerGroup - 1) * barGap;
  const colorOf = (row, idx, s, si) => {
    var _a2;
    const custom = getBarColor == null ? void 0 : getBarColor(row, idx, s.dataKey);
    if (custom)
      return custom;
    if (colorKey) {
      const c = row[colorKey];
      if (typeof c === "string" && c)
        return c;
    }
    return (_a2 = s.color) != null ? _a2 : colors[si % colors.length];
  };
  const labelFor = series.map(
    (s) => resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
      position: stacked ? "center" : "outside",
      format: (v, k) => axes.valueFormatter ? axes.valueFormatter(v, k) : defaultFormatNumber(v)
    })
  );
  const rects = [];
  data.forEach((row, idx) => {
    const growth = animCfg.barStagger ? barProgressForIndex(animProgress, idx, n, true) : animProgress;
    const groupStart = idx * slot + (slot - totalBarWidth) / 2;
    const cumPos = { left: 0, right: 0 };
    const cumNeg = { left: 0, right: 0 };
    series.forEach((s, si) => {
      if (skipMissing && isMissing(row, s.dataKey))
        return;
      const v = num(row, s.dataKey);
      const side = sideOf(s);
      let v0 = 0;
      let v1 = v;
      let pos = si;
      if (stacked) {
        pos = stackSides.indexOf(side);
        if (v >= 0) {
          v0 = cumPos[side];
          cumPos[side] += v;
        } else {
          v0 = cumNeg[side];
          cumNeg[side] += v;
        }
        v1 = v0 + v;
      }
      const sc = scaleFor(s);
      const a = sc(v0 * growth);
      const b = sc(v1 * growth);
      const offset = groupStart + pos * (barWidth + barGap);
      const fill = colorOf(row, idx, s, si);
      const negative = v < 0;
      const group = stacked ? `${idx}-${side}-${negative ? "n" : "p"}` : `${idx}-${s.dataKey}`;
      const gap = stacked && v0 !== 0 && Math.abs(b - a) > STACK_GAP * 2 ? STACK_GAP : 0;
      if (horizontal) {
        const dir = negative ? "left" : "right";
        const x0 = m.left + Math.min(a, b) + (dir === "right" ? gap : 0);
        rects.push({ key: `${idx}-${s.dataKey}`, x: x0, y: m.top + offset, w: Math.max(0, Math.abs(b - a) - gap), h: barWidth, fill, idx, group, dir, value: v, label: labelFor[si] });
      } else {
        const dir = negative ? "down" : "up";
        const y0 = m.top + Math.min(a, b);
        const hh = Math.max(0, Math.abs(b - a) - gap);
        rects.push({ key: `${idx}-${s.dataKey}`, x: m.left + offset, y: dir === "down" ? y0 + gap : y0, w: barWidth, h: hh, fill, idx, group, dir, value: v, label: labelFor[si] });
      }
    });
  });
  const categoryLabels = (0, import_react5.useMemo)(
    () => data.map((d, i) => {
      var _a2;
      return xTickFormatter ? xTickFormatter(d[xAxisKey], i) : String((_a2 = d[xAxisKey]) != null ? _a2 : "");
    }),
    [data, xAxisKey, xTickFormatter]
  );
  const { valueFormatter, labelFormat, tooltipFormatter } = axes;
  const handleMouseMove = (0, import_react5.useCallback)(
    (e, idx) => {
      if (!showTooltip || !containerRef.current)
        return;
      const rect = containerRef.current.getBoundingClientRect();
      const row = data[idx];
      const items = [];
      series.forEach((s, i) => {
        var _a2;
        if (skipMissing && isMissing(row, s.dataKey))
          return;
        const v = num(row, s.dataKey);
        const custom = getBarColor == null ? void 0 : getBarColor(row, idx, s.dataKey);
        const keyed = colorKey && typeof row[colorKey] === "string" ? row[colorKey] : void 0;
        items.push({
          name: (_a2 = s.name) != null ? _a2 : s.dataKey,
          value: v,
          color: custom || keyed || s.color || colors[i % colors.length],
          displayValue: tooltipValue(valueFormatter, v, s.dataKey, tooltipFormatter, row, idx)
        });
      });
      setTooltip({
        pointerX: e.clientX - rect.left,
        pointerY: e.clientY - rect.top,
        cw: rect.width,
        ch: rect.height,
        label: tooltipLabel(row, idx, xAxisKey, labelFormat),
        items
      });
    },
    [showTooltip, data, series, xAxisKey, colors, getBarColor, colorKey, valueFormatter, labelFormat, tooltipFormatter, skipMissing]
  );
  const handleMouseLeave = (0, import_react5.useCallback)(() => setTooltip(null), []);
  const r = Array.isArray(radius) ? radius[0] : radius;
  const clipUid = `ds-bar-${(0, import_react5.useId)().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const clips = (0, import_react5.useMemo)(() => {
    if (!(r > 0))
      return [];
    const byGroup = /* @__PURE__ */ new Map();
    rects.forEach((b) => {
      const g = byGroup.get(b.group);
      if (!g)
        byGroup.set(b.group, { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h, dir: b.dir });
      else {
        g.x0 = Math.min(g.x0, b.x);
        g.y0 = Math.min(g.y0, b.y);
        g.x1 = Math.max(g.x1, b.x + b.w);
        g.y1 = Math.max(g.y1, b.y + b.h);
      }
    });
    return Array.from(byGroup.entries()).map(([group, g], i) => {
      let { x0, y0, x1, y1 } = g;
      if (g.dir === "up")
        y1 += r;
      else if (g.dir === "down")
        y0 -= r;
      else if (g.dir === "right")
        x0 -= r;
      else
        x1 += r;
      return { group, id: `${clipUid}-b${i}`, x: x0, y: y0, w: Math.max(0, x1 - x0), h: Math.max(0, y1 - y0) };
    });
  }, [rects.map((b) => `${b.group}:${b.x},${b.y},${b.w},${b.h}`).join("|"), r, clipUid]);
  const clipOf = (0, import_react5.useMemo)(() => new Map(clips.map((c) => [c.group, c.id])), [clips]);
  const bandCenters = data.map((_, i) => (horizontal ? m.top : m.left) + (i + 0.5) * slot);
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  const tickIdx = horizontal ? data.map((_, i) => i) : xTickIndices(categoryLabels, xTickInterval, slot, xTickAngle);
  const valueGrid = axes.showYAxis ? leftAxis.ticks.map((t) => leftAxis.scale(t)) : [0.25, 0.5, 0.75].map((t) => (horizontal ? innerW : innerH) * t);
  const grid = gridFlags(gridLines, { horizontal: !horizontal, vertical: horizontal });
  const showValueGrid = horizontal ? grid.vertical : grid.horizontal;
  const showCategoryGrid = horizontal ? grid.horizontal : grid.vertical;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "svg",
          {
            width: "100%",
            height: "100%",
            viewBox: `0 0 ${w} ${h}`,
            preserveAspectRatio: "xMidYMid meet",
            role: ariaLabel ? "img" : void 0,
            "aria-label": ariaLabel,
            onMouseLeave: handleMouseLeave,
            children: [
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                showValueGrid && valueGrid.map(
                  (g) => horizontal ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: m.left + g, y1: m.top, x2: m.left + g, y2: m.top + innerH }, g) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: m.left, y1: m.top + g, x2: m.left + innerW, y2: m.top + g }, g)
                ),
                showCategoryGrid && bandCenters.map(
                  (c, i) => horizontal ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: m.left, y1: c, x2: m.left + innerW, y2: c }, `c${i}`) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: c, y1: m.top, x2: c, y2: m.top + innerH }, `c${i}`)
                )
              ] }),
              showTooltip && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { className: "ds-chart-bar-bands", fill: "transparent", children: data.map(
                (_, idx) => horizontal ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: m.left, y: m.top + idx * slot, width: innerW, height: slot, onMouseMove: (e) => handleMouseMove(e, idx) }, idx) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: m.left + idx * slot, y: m.top, width: slot, height: innerH, onMouseMove: (e) => handleMouseMove(e, idx) }, idx)
              ) }),
              clips.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("defs", { children: clips.map((c) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("clipPath", { id: c.id, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: c.x, y: c.y, width: c.w, height: c.h, rx: r, ry: r }) }, c.id)) }),
              rects.map((b) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "rect",
                {
                  x: b.x,
                  y: b.y,
                  width: Math.max(0, b.w),
                  height: Math.max(0, b.h),
                  fill: b.fill,
                  stroke: barStroke,
                  clipPath: clipOf.has(b.group) ? `url(#${clipOf.get(b.group)})` : void 0,
                  "data-testid": "ds-chart-bar",
                  onMouseMove: (e) => handleMouseMove(e, b.idx)
                },
                b.key
              )),
              rects.some((b) => b.label) && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { className: "ds-chart-data-labels", opacity: Math.min(1, animProgress * 1.5), children: rects.map((b) => {
                if (!b.label)
                  return null;
                const row = data[b.idx];
                const place = barLabelPlacement(b, b.label.position, b.label.offset, horizontal, b.value < 0);
                return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  DataLabelText,
                  {
                    text: b.label.text(b.value, row, b.idx),
                    placement: place,
                    fontSize: b.label.fontSize,
                    fontWeight: b.label.fontWeight,
                    color: b.label.color(b.value, row, b.idx)
                  },
                  `l-${b.key}`
                );
              }) }),
              horizontal ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                showXAxis && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { className: "ds-chart-category-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "end", children: data.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("text", { x: m.left - 6, y: bandCenters[i], dominantBaseline: "middle", children: categoryLabels[i] }, i)) }),
                axes.showYAxis && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { className: "ds-chart-value-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "middle", children: leftAxis.ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("text", { x: m.left + leftAxis.scale(t), y: m.top + innerH + 16, children: axes.leftTickFormat(t) }, t)) })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                axes.showYAxis && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
                axes.showYAxis && axes.hasRight && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
                showXAxis && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  XAxisLabels,
                  {
                    positions: bandCenters,
                    labels: categoryLabels,
                    indices: tickIdx,
                    y: m.top + innerH + 16,
                    angle: xTickAngle,
                    color: themeColors.axisText
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AxisTitle, { text: bottomTitle, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AxisTitle, { text: leftTitle, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AxisTitle, { text: rightTitle, side: "right", plot: plotBox, width: w, height: h, color: themeColors.axisText })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          ChartLegend,
          {
            position: legendPosition,
            textColor: themeColors.legendText,
            items: series.map((s, i) => {
              var _a2, _b2;
              return { key: s.dataKey, label: (_a2 = s.name) != null ? _a2 : s.dataKey, color: (_b2 = s.color) != null ? _b2 : colors[i % colors.length], shape: "square" };
            })
          }
        )
      ]
    }
  );
};
var BarChart_default = import_react5.default.memo(BarChartComponent);

// src/components/charts/PieChart.tsx
var import_react6 = __toESM(require("react"));
var import_jsx_runtime7 = require("react/jsx-runtime");
var DEFAULT_COLORS3 = [
  "var(--button-primary-default-bg)",
  "var(--color-state-success)",
  "var(--color-state-warning)",
  "var(--color-state-error)",
  "var(--color-accent-lavender-40)",
  "var(--color-accent-sky-10)",
  "var(--color-accent-mint-10)",
  "var(--color-accent-amber-10)"
];
var pieLabelNamePercent = ({ name, percent }) => `${name} (${Math.round(percent)}%)`;
var PieChartComponent = ({
  data,
  innerRadius = 0,
  outerRadius = "80%",
  colors = DEFAULT_COLORS3,
  showLabels = false,
  showLabelLine = true,
  paddingAngle = 0,
  startAngle = 0,
  endAngle = 360,
  centerLabel,
  labelFormatter,
  labelPosition = "inside",
  valueFormatter,
  activeIndex,
  activeOnHover = false,
  onActiveIndexChange,
  activeShape = "expand",
  activeShapeSize = 8,
  onSliceClick,
  stroke,
  strokeWidth = 2,
  minSize = 280,
  ariaLabel,
  width = "100%",
  height = 300,
  margin = { top: 10, right: 10, left: 10, bottom: 10 },
  showTooltip = true,
  showLegend = true,
  legendPosition = "right",
  theme = "light",
  tooltipFollowPointer = true,
  tooltipAnimation = true,
  chartAnimation = true,
  className = "",
  style = {}
}) => {
  var _a, _b, _c, _d;
  const animCfg = resolveChartAnimation(chartAnimation, "pie");
  const animKey = (0, import_react6.useMemo)(() => `${data.map((d) => d.value).join(",")}-${data.length}`, [data]);
  const animProgress = useChartAnimationProgress(
    animCfg.enabled,
    animCfg.durationMs,
    animCfg.easing,
    animKey
  );
  const scaleFactor = 0.08 + animProgress * 0.92;
  const themeColors = CHART_THEME_COLORS[theme];
  const containerRef = (0, import_react6.useRef)(null);
  const [hovered, setHovered] = (0, import_react6.useState)(null);
  const [tooltip, setTooltip] = (0, import_react6.useState)(null);
  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;
  const floor = Math.min(200, Math.max(0, minSize));
  const chartW = Math.max(floor, typeof width === "number" ? width : 400);
  const chartH = Math.max(floor, typeof height === "number" ? height : 300);
  const m = {
    top: (_a = margin == null ? void 0 : margin.top) != null ? _a : 10,
    right: (_b = margin == null ? void 0 : margin.right) != null ? _b : 10,
    bottom: (_c = margin == null ? void 0 : margin.bottom) != null ? _c : 10,
    left: (_d = margin == null ? void 0 : margin.left) != null ? _d : 10
  };
  const size = Math.min(chartW - m.left - m.right, chartH - m.top - m.bottom);
  const cx = chartW / 2;
  const cy = chartH / 2;
  const or = typeof outerRadius === "string" && outerRadius.endsWith("%") ? size / 2 * (parseFloat(outerRadius) / 100) : typeof outerRadius === "number" ? outerRadius : size / 2;
  const ir = typeof innerRadius === "string" && innerRadius.endsWith("%") ? size / 2 * (parseFloat(innerRadius) / 100) : typeof innerRadius === "number" ? innerRadius : 0;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const n = data.length;
  const sweep = Math.min(360, Math.abs(endAngle - startAngle)) || 360;
  const dir = endAngle < startAngle ? -1 : 1;
  const totalPaddingDeg = paddingAngle * Math.max(0, n - 1);
  const totalSliceDeg = Math.max(0, sweep - totalPaddingDeg);
  const colorAt = (i) => {
    var _a2, _b2;
    return (_b2 = (_a2 = data[i]) == null ? void 0 : _a2.color) != null ? _b2 : colors[i % colors.length];
  };
  let currentDeg = startAngle;
  const slices = data.map((d, i) => {
    const pct = d.value / total;
    const spanDeg = Math.max(0.5, pct * totalSliceDeg);
    const a = currentDeg;
    const b = currentDeg + dir * spanDeg;
    currentDeg = b + dir * (i < n - 1 ? paddingAngle : 0);
    return {
      ...d,
      startDeg: Math.min(a, b),
      endDeg: Math.max(a, b),
      color: colorAt(i)
    };
  });
  const labelText = (i) => {
    const d = data[i];
    const percent = d.value / total * 100;
    return labelFormatter ? labelFormatter({ name: d.name, value: d.value, percent, index: i }) : `${percent.toFixed(0)}%`;
  };
  const fmtValue = (v, name) => valueFormatter ? valueFormatter(v, name) : String(v);
  const controlled = activeIndex !== void 0;
  const active = controlled ? activeIndex != null ? activeIndex : null : activeOnHover ? hovered : null;
  const interactive = Boolean(onSliceClick || onActiveIndexChange);
  const clickable = Boolean(onSliceClick);
  const lastNotified = (0, import_react6.useRef)(null);
  const notify = (0, import_react6.useCallback)(
    (i) => {
      if (lastNotified.current === i)
        return;
      lastNotified.current = i;
      onActiveIndexChange == null ? void 0 : onActiveIndexChange(i);
    },
    [onActiveIndexChange]
  );
  const geometry = (i, startDeg, endDeg) => {
    var _a2, _b2;
    const isActive = active === i;
    let dist = ((_b2 = (_a2 = data[i]) == null ? void 0 : _a2.explode) != null ? _b2 : 0) / 100 * or;
    if (isActive && activeShape === "offset")
      dist += activeShapeSize;
    const mid = (startDeg + endDeg) / 2;
    const off = dist > 0 ? polarToCartesian(0, 0, dist, mid) : { x: 0, y: 0 };
    const rOut = isActive && activeShape === "expand" ? or + activeShapeSize : or;
    return { dx: off.x, dy: off.y, rOut, isActive };
  };
  const handleSlicePointer = (0, import_react6.useCallback)(
    (e, i) => {
      var _a2, _b2;
      setHovered(i);
      notify(i);
      if (!showTooltip || !containerRef.current)
        return;
      const rect = containerRef.current.getBoundingClientRect();
      const slice = data[i];
      const pct = slice.value / total * 100;
      setTooltip({
        pointerX: e.clientX - rect.left,
        pointerY: e.clientY - rect.top,
        cw: rect.width,
        ch: rect.height,
        label: `${slice.name} (${pct.toFixed(1)}%)`,
        items: [
          {
            name: "Value",
            value: slice.value,
            color: (_b2 = (_a2 = data[i]) == null ? void 0 : _a2.color) != null ? _b2 : colors[i % colors.length],
            displayValue: valueFormatter ? valueFormatter(slice.value, slice.name) : void 0
          }
        ]
      });
    },
    [showTooltip, data, colors, total, valueFormatter, notify]
  );
  const handleMouseLeave = (0, import_react6.useCallback)(() => {
    setHovered(null);
    setTooltip(null);
    notify(null);
  }, [notify]);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "div",
    {
      ref: containerRef,
      className,
      style: {
        width: typeof width === "string" ? width : w,
        height: typeof height === "string" ? height : h,
        minWidth: minSize,
        minHeight: minSize,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: legendPosition === "left" || legendPosition === "right" ? "stretch" : "center",
        ...style
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "flex", alignItems: "center", flex: 1, minHeight: Math.max(0, minSize - 20), position: "relative" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "svg",
            {
              width: "100%",
              height: "100%",
              viewBox: `0 0 ${chartW} ${chartH}`,
              preserveAspectRatio: "xMidYMid meet",
              style: { overflow: "visible" },
              role: ariaLabel ? interactive ? "group" : "img" : void 0,
              "aria-label": ariaLabel,
              onMouseLeave: handleMouseLeave,
              children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { transform: `translate(${cx} ${cy}) scale(${scaleFactor}) translate(${-cx} ${-cy})`, children: [
                slices.map((slice, i) => {
                  const g = geometry(i, slice.startDeg, slice.endDeg);
                  const pct = (slice.value / total * 100).toFixed(1);
                  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "path",
                    {
                      d: arcPath(cx + g.dx, cy + g.dy, g.rOut, slice.startDeg, slice.endDeg, ir),
                      fill: slice.color,
                      stroke: stroke != null ? stroke : themeColors.tooltipBg,
                      strokeWidth,
                      opacity: hovered !== null && hovered !== i ? 0.5 : 1,
                      "data-active": g.isActive ? "true" : void 0,
                      className: "ds-chart-pie-slice",
                      onMouseEnter: (e) => handleSlicePointer(e, i),
                      onMouseMove: (e) => handleSlicePointer(e, i),
                      onClick: onSliceClick ? () => onSliceClick(data[i], i) : void 0,
                      tabIndex: interactive ? 0 : void 0,
                      role: clickable ? "button" : interactive ? "img" : void 0,
                      "aria-label": interactive ? `${slice.name}: ${fmtValue(slice.value, slice.name)} (${pct}%)` : void 0,
                      onFocus: interactive ? () => {
                        setHovered(i);
                        notify(i);
                      } : void 0,
                      onBlur: interactive ? () => {
                        setHovered(null);
                        notify(null);
                      } : void 0,
                      onKeyDown: onSliceClick ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSliceClick(data[i], i);
                        }
                      } : void 0,
                      style: { cursor: "pointer" },
                      children: !showTooltip && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("title", { children: [
                        slice.name,
                        ": ",
                        fmtValue(slice.value, slice.name),
                        " (",
                        pct,
                        "%)"
                      ] })
                    },
                    i
                  );
                }),
                showLabels && labelPosition === "inside" && slices.map((slice, i) => {
                  const midDeg = (slice.startDeg + slice.endDeg) / 2;
                  const g = geometry(i, slice.startDeg, slice.endDeg);
                  const labelR = ir + (g.rOut - ir) * 0.5;
                  const { x: lx, y: ly } = polarToCartesian(cx + g.dx, cy + g.dy, labelR, midDeg);
                  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "text",
                    {
                      x: lx,
                      y: ly,
                      textAnchor: "middle",
                      dominantBaseline: "middle",
                      fontSize: 11,
                      fill: themeColors.tooltipText,
                      opacity: animProgress,
                      style: { pointerEvents: "none" },
                      children: labelText(i)
                    },
                    i
                  );
                }),
                showLabels && labelPosition === "outside" && slices.map((slice, i) => {
                  const midDeg = (slice.startDeg + slice.endDeg) / 2;
                  const g = geometry(i, slice.startDeg, slice.endDeg);
                  const p0 = polarToCartesian(cx + g.dx, cy + g.dy, g.rOut, midDeg);
                  const p1 = polarToCartesian(cx + g.dx, cy + g.dy, g.rOut + 10, midDeg);
                  const pt = polarToCartesian(cx + g.dx, cy + g.dy, g.rOut + 14, midDeg);
                  const norm = (midDeg % 360 + 360) % 360;
                  const anchor = norm > 5 && norm < 175 ? "start" : norm > 185 && norm < 355 ? "end" : "middle";
                  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { opacity: animProgress, style: { pointerEvents: "none" }, children: [
                    showLabelLine && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("line", { x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y, stroke: slice.color, strokeWidth: 1 }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "text",
                      {
                        x: pt.x,
                        y: pt.y,
                        textAnchor: anchor,
                        dominantBaseline: "middle",
                        fontSize: 11,
                        fill: themeColors.axisText,
                        children: labelText(i)
                      }
                    )
                  ] }, i);
                })
              ] })
            }
          ),
          centerLabel != null && centerLabel !== false && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "div",
            {
              className: "ds-chart-pie-center",
              style: {
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                pointerEvents: "none",
                color: themeColors.tooltipText
              },
              children: centerLabel
            }
          )
        ] }),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "div",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              justifyContent: legendPosition === "left" ? "flex-start" : legendPosition === "right" ? "flex-end" : "center",
              marginTop: 8,
              fontSize: 12
            },
            children: data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "span",
                {
                  style: {
                    width: 12,
                    height: 12,
                    borderRadius: 2,
                    background: colorAt(i)
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { style: { color: themeColors.legendText }, children: [
                d.name,
                ": ",
                fmtValue(d.value, d.name)
              ] })
            ] }, d.name))
          }
        )
      ]
    }
  );
};
var PieChart_default = import_react6.default.memo(PieChartComponent);

// src/components/charts/AreaChart.tsx
var import_react7 = __toESM(require("react"));
var import_jsx_runtime8 = require("react/jsx-runtime");
var DEFAULT_COLORS4 = [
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
    colors = DEFAULT_COLORS4,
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
  const animKey = (0, import_react7.useMemo)(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${xAxisKey}-${stacked}-${curve}`,
    [data.length, series, xAxisKey, stacked, curve]
  );
  const animProgress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const [tooltip, setTooltip] = (0, import_react7.useState)(null);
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
  const xLabels = (0, import_react7.useMemo)(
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
  const handleMouseMove = (0, import_react7.useCallback)(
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
  const handleMouseLeave = (0, import_react7.useCallback)(() => setTooltip(null), []);
  const gridYs = axes.showYAxis ? leftAxis.ticks.map((t) => leftAxis.scale(t)) : [0.25, 0.5, 0.75].map((t) => innerH * t);
  const tickIdx = xTickIndices(xLabels, xTickInterval, innerW / Math.max(1, data.length - 1), xTickAngle);
  const grid = gridFlags(gridLines, { horizontal: true, vertical: false });
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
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
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                grid.horizontal && gridYs.map((gy) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("line", { x1: m.left, y1: m.top + gy, x2: m.left + innerW, y2: m.top + gy }, gy)),
                grid.vertical && tickIdx.map((idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("line", { x1: m.left + xScale(idx), y1: m.top, x2: m.left + xScale(idx), y2: m.top + innerH }, `v${idx}`))
              ] }),
              finalPaths.map(({ key, areaPath: ap, linePath: lp, color }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("g", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: ap, fill: color, fillOpacity: (fillOpacity != null ? fillOpacity : stacked ? 0.8 : 0.3) * animProgress, stroke: "none" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AnimatedLineStroke, { pathD: lp, progress: animProgress, color, strokeWidth })
              ] }, key)),
              showDots && finalPaths.map(({ key, points, color }, si) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("g", { className: "ds-chart-area-dots", opacity: Math.min(1, animProgress * 2.5), children: points.map((p, i) => {
                var _a2, _b2, _c2, _d2;
                return gone(data[i], key) ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
              labels.some(Boolean) && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("g", { className: "ds-chart-data-labels", opacity: Math.min(1, animProgress * 1.5), children: finalPaths.map(({ key, points }, si) => {
                const label = labels[si];
                if (!label)
                  return null;
                return points.map((p, i) => {
                  const row = data[i];
                  if (gone(row, key))
                    return null;
                  const v = num(row, key);
                  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
              showTooltip && showCrosshair && tooltip !== null && data.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("g", { className: "ds-chart-crosshair", pointerEvents: "none", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
                  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
              axes.showYAxis && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
              axes.showYAxis && axes.hasRight && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
              showXAxis && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AxisTitle, { text: xAxisLabel, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AxisTitle, { text: yAxisLabel, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AxisTitle, { text: rightTitle, side: "right", plot: plotBox, width: w, height: h, color: themeColors.axisText })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
var AreaChart_default = import_react7.default.memo(AreaChartComponent);

// src/components/charts/ComposedChart.tsx
var import_react8 = __toESM(require("react"));
var import_jsx_runtime9 = require("react/jsx-runtime");
var ComposedChartComponent = (props) => {
  var _a, _b, _c, _d;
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
    xTickFormatter
  } = props;
  const axes = resolveAxes(props, series);
  const animCfg = resolveChartAnimation(chartAnimation, "line");
  const animKey = (0, import_react8.useMemo)(
    () => `${data.length}-${series.map((s) => `${s.type}:${s.dataKey}`).join(",")}-${xAxisKey}`,
    [data.length, series, xAxisKey]
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = (0, import_react8.useRef)(null);
  const [tooltip, setTooltip] = (0, import_react8.useState)(null);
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
  const missing = (row, key) => skipMissing && isMissing(row, key);
  const innerW = w - m.left - m.right;
  const innerH = h - m.top - m.bottom;
  const n = Math.max(1, data.length);
  const slot = innerW / n;
  const centers = data.map((_, i) => m.left + (i + 0.5) * slot);
  const sideOf = (s) => axes.hasRight && s.yAxis === "right" ? "right" : "left";
  const colorOf = (s, i) => {
    var _a2;
    return (_a2 = s.color) != null ? _a2 : colors[i % colors.length];
  };
  const extentFor = (side) => {
    let lo = Infinity;
    let hi = -Infinity;
    const ss = series.filter((s) => sideOf(s) === side);
    if (ss.length === 0)
      return [0, 1];
    const push = (v) => {
      if (v < lo)
        lo = v;
      if (v > hi)
        hi = v;
    };
    if (ss.some((s) => s.type === "bar" || s.type === "area"))
      push(0);
    for (const row of data) {
      let pos = 0;
      let neg = 0;
      for (const s of ss) {
        const v = num(row, s.dataKey);
        if (s.type === "bar" && stackedBars) {
          if (v >= 0)
            pos += v;
          else
            neg += v;
        } else
          push(v);
        if (s.type === "range" && s.upperDataKey)
          push(num(row, s.upperDataKey));
      }
      if (stackedBars) {
        push(pos);
        push(neg);
      }
    }
    if (lo === Infinity)
      return [0, 1];
    if (lo === hi)
      hi = lo + 1;
    return [lo, hi];
  };
  const leftAxis = buildValueAxis(extentFor("left"), [innerH, 0], axes.showYAxis, yTickCount, yDomain);
  const rightAxis = axes.hasRight ? buildValueAxis(extentFor("right"), [innerH, 0], axes.showYAxis, yTickCount, rightYDomain) : leftAxis;
  const labelOf = series.map(
    (s) => s.type === "range" ? null : resolveDataLabel(s.dataLabels, showDataLabels, s.dataKey, {
      position: s.type === "bar" ? stackedBars ? "center" : "outside" : "top",
      format: (v, k) => axes.valueFormatter ? axes.valueFormatter(v, k) : defaultFormatNumber(v)
    })
  );
  const axisOf = (s) => sideOf(s) === "right" ? rightAxis : leftAxis;
  const yOf = (s, v) => m.top + axisOf(s).scale(v);
  const zeroY = (s) => {
    const [d0, d1] = axisOf(s).domain;
    return yOf(s, Math.min(Math.max(0, d0), d1));
  };
  const barSeries = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "bar");
  const stackSides = Array.from(new Set(barSeries.map(({ s }) => sideOf(s))));
  const barsPerGroup = stackedBars ? stackSides.length : barSeries.length;
  const catGap = typeof barCategoryGap === "string" && barCategoryGap.endsWith("%") ? slot * (parseFloat(barCategoryGap) / 100) : typeof barCategoryGap === "number" ? barCategoryGap : 8;
  const barWidth = Math.min(barSize, Math.max(2, (slot - catGap - (barsPerGroup - 1) * barGap) / Math.max(1, barsPerGroup)));
  const totalBarWidth = barsPerGroup * barWidth + Math.max(0, barsPerGroup - 1) * barGap;
  const barFill = (row, idx, s, i) => {
    const custom = getBarColor == null ? void 0 : getBarColor(row, idx, s.dataKey);
    if (custom)
      return custom;
    if (colorKey) {
      const c = row[colorKey];
      if (typeof c === "string" && c)
        return c;
    }
    return colorOf(s, i);
  };
  const bars = [];
  data.forEach((row, idx) => {
    const cumPos = {};
    const cumNeg = {};
    barSeries.forEach(({ s, i }, bi) => {
      var _a2, _b2;
      if (missing(row, s.dataKey))
        return;
      const v = num(row, s.dataKey);
      const side = sideOf(s);
      let v0 = 0;
      let pos = bi;
      if (stackedBars) {
        pos = stackSides.indexOf(side);
        if (v >= 0) {
          v0 = (_a2 = cumPos[side]) != null ? _a2 : 0;
          cumPos[side] = v0 + v;
        } else {
          v0 = (_b2 = cumNeg[side]) != null ? _b2 : 0;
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
        label: labelOf[i]
      });
    });
  });
  const pts = (s, key) => data.map((row, i) => ({ x: centers[i], y: yOf(s, num(row, key)), i, missing: missing(row, key) }));
  const gappedPath = (p, c) => {
    if (!skipMissing)
      return linePath(p, c);
    if (connectNulls)
      return linePath(p.filter((q) => !q.missing), c);
    const runs = [];
    let run = [];
    p.forEach((q) => {
      if (q.missing) {
        if (run.length)
          runs.push(run);
        run = [];
      } else
        run.push(q);
    });
    if (run.length)
      runs.push(run);
    return runs.map((r) => linePath(r, c)).join(" ");
  };
  const xLabels = (0, import_react8.useMemo)(
    () => data.map((d, i) => {
      var _a2;
      return xTickFormatter ? xTickFormatter(d[xAxisKey], i) : String((_a2 = d[xAxisKey]) != null ? _a2 : "");
    }),
    [data, xAxisKey, xTickFormatter]
  );
  const { valueFormatter, labelFormat, tooltipFormatter } = axes;
  const fmt2 = (0, import_react8.useCallback)(
    (v, key) => valueFormatter ? valueFormatter(v, key) : void 0,
    [valueFormatter]
  );
  const handleMove = (0, import_react8.useCallback)(
    (e, idx) => {
      if (!showTooltip || !containerRef.current)
        return;
      const rect = containerRef.current.getBoundingClientRect();
      const row = data[idx];
      const items = [];
      series.forEach((s, i) => {
        var _a2, _b2, _c2, _d2;
        if (missing(row, s.dataKey))
          return;
        const v = num(row, s.dataKey);
        if (s.type === "range" && s.upperDataKey) {
          const hi = num(row, s.upperDataKey);
          items.push({
            name: (_a2 = s.name) != null ? _a2 : `${s.dataKey}\u2013${s.upperDataKey}`,
            value: v,
            color: colorOf(s, i),
            displayValue: `${(_b2 = fmt2(v, s.dataKey)) != null ? _b2 : v} \u2013 ${(_c2 = fmt2(hi, s.upperDataKey)) != null ? _c2 : hi}`
          });
          return;
        }
        items.push({
          name: (_d2 = s.name) != null ? _d2 : s.dataKey,
          value: v,
          color: s.type === "bar" ? barFill(row, idx, s, i) : colorOf(s, i),
          displayValue: tooltipFormatter ? tooltipFormatter(v, s.dataKey, row, idx) : fmt2(v, s.dataKey)
        });
      });
      setTooltip({
        pointerX: e.clientX - rect.left,
        pointerY: e.clientY - rect.top,
        cw: rect.width,
        ch: rect.height,
        label: tooltipLabel(row, idx, xAxisKey, labelFormat),
        items,
        activeIndex: idx
      });
    },
    // colorOf is derived from series/colors
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showTooltip, data, series, colors, xAxisKey, labelFormat, fmt2, tooltipFormatter, skipMissing, getBarColor, colorKey]
  );
  const gridYs = axes.showYAxis ? leftAxis.ticks.map((t) => leftAxis.scale(t)) : [0.25, 0.5, 0.75].map((t) => innerH * t);
  const tickIdx = xTickIndices(xLabels, xTickInterval, slot, xTickAngle);
  const grid = gridFlags(gridLines, { horizontal: true, vertical: false });
  const plotBox = { left: m.left, top: m.top, width: innerW, height: innerH };
  const ordered = (type) => series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === type);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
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
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                grid.horizontal && gridYs.map((gy) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("line", { x1: m.left, y1: m.top + gy, x2: m.left + innerW, y2: m.top + gy }, gy)),
                grid.vertical && centers.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("line", { x1: c, y1: m.top, x2: c, y2: m.top + innerH }, `v${i}`))
              ] }),
              showTooltip && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("g", { fill: "transparent", children: data.map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("rect", { x: m.left + idx * slot, y: m.top, width: slot, height: innerH, onMouseMove: (e) => handleMove(e, idx) }, idx)) }),
              ordered("range").map(({ s, i }) => {
                var _a2, _b2;
                if (!s.upperDataKey)
                  return null;
                const c = (_a2 = s.curve) != null ? _a2 : curve;
                const keep = (_, k) => !missing(data[k], s.dataKey) && !missing(data[k], s.upperDataKey);
                const upper = pts(s, s.upperDataKey).filter(keep);
                const lower = pts(s, s.dataKey).filter(keep);
                if (upper.length === 0)
                  return null;
                const upperD = linePath(upper, c);
                const lowerRev = linePath([...lower].reverse(), c).replace(/^M/, "L");
                return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "path",
                  {
                    "data-series-type": "range",
                    d: `${upperD} ${lowerRev} Z`,
                    fill: colorOf(s, i),
                    fillOpacity: ((_b2 = s.fillOpacity) != null ? _b2 : 0.2) * progress,
                    stroke: "none",
                    pointerEvents: "none"
                  },
                  `range-${s.dataKey}`
                );
              }),
              ordered("area").map(({ s, i }) => {
                var _a2, _b2, _c2;
                const c = (_a2 = s.curve) != null ? _a2 : curve;
                const p = pts(s, s.dataKey).filter((q) => !q.missing);
                if (p.length === 0)
                  return null;
                const base = zeroY(s);
                const d = `${linePath(p, c)} L ${p[p.length - 1].x} ${base} L ${p[0].x} ${base} Z`;
                return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("g", { "data-series-type": "area", pointerEvents: "none", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d, fill: colorOf(s, i), fillOpacity: ((_b2 = s.fillOpacity) != null ? _b2 : 0.3) * progress, stroke: "none" }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AnimatedLineStroke, { pathD: linePath(p, c), progress, color: colorOf(s, i), strokeWidth: (_c2 = s.strokeWidth) != null ? _c2 : strokeWidth })
                ] }, `area-${s.dataKey}`);
              }),
              bars.map((b) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "rect",
                {
                  "data-series-type": "bar",
                  x: b.x,
                  y: b.y,
                  width: b.w,
                  height: Math.max(0, b.h),
                  fill: b.fill,
                  stroke: barStroke,
                  rx: radius,
                  ry: radius,
                  onMouseMove: (e) => handleMove(e, b.idx)
                },
                b.key
              )),
              ordered("line").map(({ s, i }) => {
                var _a2, _b2, _c2, _d2;
                const p = pts(s, s.dataKey);
                const d = gappedPath(p, (_a2 = s.curve) != null ? _a2 : curve);
                const color = colorOf(s, i);
                const sw = (_b2 = s.strokeWidth) != null ? _b2 : strokeWidth;
                const r = (_c2 = s.dotSize) != null ? _c2 : dotSize;
                return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("g", { "data-series-type": "line", pointerEvents: "none", children: [
                  s.strokeDasharray ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d, fill: "none", stroke: color, strokeWidth: sw, strokeDasharray: s.strokeDasharray, opacity: progress }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AnimatedLineStroke, { pathD: d, progress, color, strokeWidth: sw }),
                  ((_d2 = s.showDots) != null ? _d2 : showDots) && p.map(
                    (pt, k) => pt.missing ? null : s.dotShape && s.dotShape !== "circle" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                      ChartSymbol,
                      {
                        shape: s.dotShape,
                        cx: pt.x,
                        cy: pt.y,
                        size: r,
                        fill: color,
                        stroke: themeColors.tooltipBg,
                        strokeWidth: 1,
                        opacity: Math.min(1, progress * 2.5)
                      },
                      k
                    ) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("circle", { cx: pt.x, cy: pt.y, r, fill: color, stroke: themeColors.tooltipBg, strokeWidth: 1, opacity: Math.min(1, progress * 2.5) }, k)
                  )
                ] }, `line-${s.dataKey}`);
              }),
              labelOf.some(Boolean) && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("g", { className: "ds-chart-data-labels", opacity: Math.min(1, progress * 1.5), children: [
                bars.map((b) => {
                  if (!b.label)
                    return null;
                  const row = data[b.idx];
                  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    DataLabelText,
                    {
                      text: b.label.text(b.value, row, b.idx),
                      placement: barLabelPlacement(b, b.label.position, b.label.offset, false, b.value < 0),
                      fontSize: b.label.fontSize,
                      fontWeight: b.label.fontWeight,
                      color: b.label.color(b.value, row, b.idx)
                    },
                    `l-${b.key}`
                  );
                }),
                series.map((s, i) => {
                  var _a2, _b2;
                  const label = labelOf[i];
                  if (!label || s.type === "bar")
                    return null;
                  const lift = s.type === "line" && ((_a2 = s.showDots) != null ? _a2 : showDots) ? (_b2 = s.dotSize) != null ? _b2 : dotSize : 0;
                  return pts(s, s.dataKey).map((pt) => {
                    if (pt.missing)
                      return null;
                    const row = data[pt.i];
                    const v = num(row, s.dataKey);
                    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                      DataLabelText,
                      {
                        text: label.text(v, row, pt.i),
                        placement: pointLabelPlacement(pt.x, pt.y, label.position, label.offset + lift),
                        fontSize: label.fontSize,
                        fontWeight: label.fontWeight,
                        color: label.color(v, row, pt.i)
                      },
                      `l-${s.type}-${s.dataKey}-${pt.i}`
                    );
                  });
                })
              ] }),
              showTooltip && showCrosshair && tooltip !== null && data.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("g", { className: "ds-chart-crosshair", pointerEvents: "none", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "line",
                  {
                    x1: centers[tooltip.activeIndex],
                    y1: m.top,
                    x2: centers[tooltip.activeIndex],
                    y2: m.top + innerH,
                    stroke: themeColors.gridColor,
                    strokeWidth: 1,
                    strokeDasharray: "4 6",
                    opacity: 0.85
                  }
                ),
                series.map(
                  (s, i) => {
                    var _a2;
                    return (s.type === "line" || s.type === "area") && !missing(data[tooltip.activeIndex], s.dataKey) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                      "circle",
                      {
                        cx: centers[tooltip.activeIndex],
                        cy: yOf(s, num(data[tooltip.activeIndex], s.dataKey)),
                        r: activeDotSize != null ? activeDotSize : ((_a2 = s.dotSize) != null ? _a2 : dotSize) + 3,
                        fill: colorOf(s, i),
                        stroke: themeColors.tooltipBg,
                        strokeWidth: 2
                      },
                      `hit-${s.dataKey}`
                    ) : null;
                  }
                )
              ] }),
              axes.showYAxis && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(YAxisLabels, { ticks: leftAxis.ticks, scale: (v) => m.top + leftAxis.scale(v), x: m.left, side: "left", format: axes.leftTickFormat, color: themeColors.axisText }),
              axes.showYAxis && axes.hasRight && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
              showXAxis && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(XAxisLabels, { positions: centers, labels: xLabels, indices: tickIdx, y: m.top + innerH + 16, angle: xTickAngle, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AxisTitle, { text: xAxisLabel, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AxisTitle, { text: yAxisLabel, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AxisTitle, { text: rightTitle, side: "right", plot: plotBox, width: w, height: h, color: themeColors.axisText })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          ChartLegend,
          {
            position: legendPosition,
            textColor: themeColors.legendText,
            items: series.map((s, i) => {
              var _a2;
              return {
                key: `${s.type}-${s.dataKey}`,
                label: (_a2 = s.name) != null ? _a2 : s.dataKey,
                color: colorOf(s, i),
                shape: s.type === "line" ? "line" : s.type === "range" ? "band" : "square"
              };
            })
          }
        )
      ]
    }
  );
};
var ComposedChart = import_react8.default.memo(ComposedChartComponent);
ComposedChart.displayName = "ComposedChart";
var ComposedChart_default = ComposedChart;

// src/components/charts/WaterfallChart.tsx
var import_react9 = __toESM(require("react"));
var import_jsx_runtime10 = require("react/jsx-runtime");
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
  const steps = (0, import_react9.useMemo)(
    () => computeWaterfallSteps(data, { xAxisKey, valueKey, totalKey, subtotalKey }),
    [data, xAxisKey, valueKey, totalKey, subtotalKey]
  );
  const animCfg = resolveChartAnimation(chartAnimation, "bar");
  const animKey = (0, import_react9.useMemo)(
    () => `${steps.length}-${steps.map((s) => `${s.kind}:${s.value}`).join(",")}-${horizontal}`,
    [steps, horizontal]
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = (0, import_react9.useRef)(null);
  const [tooltip, setTooltip] = (0, import_react9.useState)(null);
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
  const categoryLabels = (0, import_react9.useMemo)(
    () => steps.map((st, i) => xTickFormatter ? xTickFormatter(st.datum[xAxisKey], i) : st.label),
    [steps, xAxisKey, xTickFormatter]
  );
  const { valueFormatter, labelFormat } = axes;
  const fmtStep = (0, import_react9.useCallback)(
    (st) => tooltipFormatter ? tooltipFormatter(st) : valueFormatter ? valueFormatter(st.value, valueKey) : defaultFormatNumber(st.value),
    [tooltipFormatter, valueFormatter, valueKey]
  );
  const handleMove = (0, import_react9.useCallback)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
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
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                showValueGrid && valueGrid.map(
                  (g) => horizontal ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("line", { x1: m.left + g, y1: m.top, x2: m.left + g, y2: m.top + innerH }, g) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("line", { x1: m.left, y1: m.top + g, x2: m.left + innerW, y2: m.top + g }, g)
                ),
                showCategoryGrid && centers.map(
                  (c, i) => horizontal ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("line", { x1: m.left, y1: c, x2: m.left + innerW, y2: c }, `c${i}`) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("line", { x1: c, y1: m.top, x2: c, y2: m.top + innerH }, `c${i}`)
                )
              ] }),
              showTooltip && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("g", { className: "ds-chart-waterfall-bands", fill: "transparent", children: steps.map(
                (_, i) => horizontal ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("rect", { x: m.left, y: m.top + i * slot, width: innerW, height: slot, onMouseMove: (e) => handleMove(e, i) }, i) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("rect", { x: m.left + i * slot, y: m.top, width: slot, height: innerH, onMouseMove: (e) => handleMove(e, i) }, i)
              ) }),
              bars.map(({ st, i, rect, fill }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
              showConnectors && steps.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
                    return horizontal ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("line", { "data-testid": "ds-chart-waterfall-connector", x1: m.left + level, y1: rect.y + rect.h, x2: m.left + level, y2: next.y }, k) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("line", { "data-testid": "ds-chart-waterfall-connector", x1: rect.x + rect.w, y1: m.top + level, x2: next.x, y2: m.top + level }, k);
                  })
                }
              ),
              label && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("g", { className: "ds-chart-data-labels", opacity: Math.min(1, progress * 1.5), children: bars.map(({ st, i, rect }) => {
                var _a2;
                const datum = st.datum;
                const text = dataLabelFormatter ? dataLabelFormatter(st) : label.text(st.value, datum, st.index);
                return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
              horizontal ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                showXAxis && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("g", { className: "ds-chart-category-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "end", children: steps.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("text", { x: m.left - 6, y: centers[i], dominantBaseline: "middle", children: categoryLabels[i] }, i)) }),
                axes.showYAxis && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("g", { className: "ds-chart-value-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "middle", children: axis.ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("text", { x: m.left + axis.scale(t), y: m.top + innerH + 16, children: axes.leftTickFormat(t) }, t)) })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                axes.showYAxis && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
                showXAxis && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AxisTitle, { text: bottomTitle, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AxisTitle, { text: leftTitle, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
var WaterfallChart = import_react9.default.memo(WaterfallChartComponent);
WaterfallChart.displayName = "WaterfallChart";
var WaterfallChart_default = WaterfallChart;

// src/components/charts/RadarChart.tsx
var import_react10 = __toESM(require("react"));
var import_jsx_runtime11 = require("react/jsx-runtime");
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
  const animKey = (0, import_react10.useMemo)(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${angleKey}`,
    [data.length, series, angleKey]
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = (0, import_react10.useRef)(null);
  const [tooltip, setTooltip] = (0, import_react10.useState)(null);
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
  const angleLabels = (0, import_react10.useMemo)(
    () => data.map((d, i) => {
      var _a2;
      return angleTickFormatter ? angleTickFormatter(d[angleKey], i) : String((_a2 = d[angleKey]) != null ? _a2 : "");
    }),
    [data, angleKey, angleTickFormatter]
  );
  const handleMove = (0, import_react10.useCallback)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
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
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("g", { className: "ds-chart-polar-grid", "data-grid-type": gridType, stroke: gridStroke, fill: "none", strokeOpacity: 0.8, children: [
                rings.map((t) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: ringPath(rOf(t)) }, t)),
                showSpokes && data.map((_, i) => {
                  const p = polarToCartesian(cx, cy, R, angleOf(i));
                  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("line", { x1: cx, y1: cy, x2: p.x, y2: p.y }, i);
                })
              ] }),
              polys.map(({ s, si, d, color }) => {
                var _a2, _b2, _c2, _d2;
                return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
                  return ((_a2 = s.showDots) != null ? _a2 : showDots) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("g", { className: "ds-chart-radar-dots", pointerEvents: "none", children: pts.map((p) => {
                    var _a3, _b2, _c2;
                    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
              polys.some((p) => p.label) && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("g", { className: "ds-chart-data-labels", opacity: progress, children: polys.map(
                ({ s, pts, label }) => label ? pts.map((p) => {
                  var _a2;
                  const row = data[p.i];
                  const v = num(row, s.dataKey);
                  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
              showAngleAxis && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("g", { className: "ds-chart-angle-axis", fill: themeColors.axisText, fontSize: 11, children: data.map((_, i) => {
                const a = angleOf(i);
                const p = polarToCartesian(cx, cy, R + 10, a);
                const norm = (a % 360 + 360) % 360;
                const anchor = norm > 5 && norm < 175 ? "start" : norm > 185 && norm < 355 ? "end" : "middle";
                const baseline = norm < 5 || norm > 355 ? "auto" : norm > 175 && norm < 185 ? "hanging" : "middle";
                return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("text", { x: p.x, y: p.y, textAnchor: anchor, dominantBaseline: baseline, children: angleLabels[i] }, i);
              }) }),
              showRadiusAxis && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("g", { className: "ds-chart-radius-axis", fill: themeColors.axisText, fontSize: 10, textAnchor: "start", children: radial.ticks.map((t) => {
                const p = polarToCartesian(cx, cy, rOf(t), startAngle);
                return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("text", { x: p.x + 4, y: p.y, dominantBaseline: "middle", children: tickFmt(t) }, t);
              }) })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
var RadarChart = import_react10.default.memo(RadarChartComponent);
RadarChart.displayName = "RadarChart";
var RadarChart_default = RadarChart;

// src/components/charts/ScatterChart.tsx
var import_react11 = __toESM(require("react"));
var import_jsx_runtime12 = require("react/jsx-runtime");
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
  const animKey = (0, import_react11.useMemo)(() => series.map((s) => {
    var _a2;
    return `${(_a2 = s.key) != null ? _a2 : s.name}:${s.data.length}`;
  }).join(","), [series]);
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = (0, import_react11.useRef)(null);
  const [active, setActive] = (0, import_react11.useState)(null);
  const [tooltip, setTooltip] = (0, import_react11.useState)(null);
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
  const showTip = (0, import_react11.useCallback)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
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
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("g", { stroke: gridStroke, strokeDasharray: "3 3", strokeOpacity: 0.6, children: [
                grid.horizontal && yAxis.ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("line", { x1: m.left, y1: m.top + yAxis.scale(t), x2: m.left + innerW, y2: m.top + yAxis.scale(t) }, `h${t}`)),
                grid.vertical && xAxis.ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("line", { x1: m.left + xAxis.scale(t), y1: m.top, x2: m.left + xAxis.scale(t), y2: m.top + innerH }, `v${t}`))
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("g", { className: "ds-chart-scatter-markers", children: drawOrder.map((mk) => {
                var _a2, _b2, _c2, _d2, _e, _f;
                return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
                    children: !showTooltip && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("title", { children: `${(_f = (_e = mk.p.name) != null ? _e : mk.s.name) != null ? _f : ""} (${xFmt(mk.p.x)}, ${yFmt(mk.p.y)})` })
                  },
                  mk.id
                );
              }) }),
              labelCfgs.some(Boolean) && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("g", { className: "ds-chart-data-labels", opacity: progress, children: markers.map((mk) => {
                var _a2;
                const cfg = labelCfgs[mk.si];
                if (!cfg)
                  return null;
                const datum = mk.p;
                const text = typeof showDataLabels === "object" && showDataLabels.formatter ? cfg.text(mk.p.y, datum, mk.i) : typeof mk.s.dataLabels === "object" && mk.s.dataLabels.formatter ? cfg.text(mk.p.y, datum, mk.i) : (_a2 = mk.p.name) != null ? _a2 : cfg.text(mk.p.y, datum, mk.i);
                return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
              showYAxis && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(YAxisLabels, { ticks: yAxis.ticks, scale: (v) => m.top + yAxis.scale(v), x: m.left, side: "left", format: yFmt, color: themeColors.axisText }),
              showXAxis && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("g", { className: "ds-chart-x-axis", fill: themeColors.axisText, fontSize: 11, textAnchor: "middle", children: xAxis.ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("text", { x: m.left + xAxis.scale(t), y: m.top + innerH + 16, children: xFmt(t) }, t)) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(AxisTitle, { text: xAxisLabel, side: "bottom", plot: plotBox, width: w, height: h, color: themeColors.axisText }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(AxisTitle, { text: yAxisLabel, side: "left", plot: plotBox, width: w, height: h, color: themeColors.axisText })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
var ScatterChart = import_react11.default.memo(ScatterChartComponent);
ScatterChart.displayName = "ScatterChart";
var ScatterChart_default = ScatterChart;

// src/components/charts/PolarChart.tsx
var import_react12 = __toESM(require("react"));
var import_jsx_runtime13 = require("react/jsx-runtime");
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
  const animKey = (0, import_react12.useMemo)(
    () => `${data.length}-${series.map((s) => s.dataKey).join(",")}-${stacked}`,
    [data.length, series, stacked]
  );
  const progress = useChartAnimationProgress(animCfg.enabled, animCfg.durationMs, animCfg.easing, animKey);
  const themeColors = CHART_THEME_COLORS[theme];
  const gridStroke = gridColor != null ? gridColor : themeColors.gridColor;
  const containerRef = (0, import_react12.useRef)(null);
  const [hovered, setHovered] = (0, import_react12.useState)(null);
  const [tooltip, setTooltip] = (0, import_react12.useState)(null);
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
  const angleLabels = (0, import_react12.useMemo)(
    () => data.map((d, i) => {
      var _a2;
      return angleTickFormatter ? angleTickFormatter(d[angleKey], i) : String((_a2 = d[angleKey]) != null ? _a2 : "");
    }),
    [data, angleKey, angleTickFormatter]
  );
  const handleMove = (0, import_react12.useCallback)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    "div",
    {
      ref: containerRef,
      className,
      style: { width: typeof width === "string" ? width : w, height: typeof height === "string" ? height : h, position: "relative", ...style },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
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
              showGrid && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("g", { className: "ds-chart-polar-grid", "data-grid-type": "circle", stroke: gridStroke, fill: "none", strokeOpacity: 0.8, children: [
                radial.ticks.filter((t) => rOf(t) > 0.5).map((t) => {
                  const r = rOf(t);
                  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z` }, t);
                }),
                data.map((_, i) => {
                  const p = polarToCartesian(cx, cy, R, startAngle + i * step);
                  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("line", { x1: cx, y1: cy, x2: p.x, y2: p.y }, i);
                })
              ] }),
              showTooltip && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("g", { fill: "transparent", children: data.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: arcPath(cx, cy, R, startAngle + i * step, startAngle + (i + 1) * step), onMouseMove: (e) => handleMove(e, i) }, i)) }),
              sectors.map((sc) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
              labels.some(Boolean) && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("g", { className: "ds-chart-data-labels", opacity: progress, children: sectors.map((sc) => {
                const label = labels[sc.si];
                if (!label)
                  return null;
                const row = data[sc.idx];
                const outside = label.position !== "center" && label.position !== "inside" && label.position !== "insideEnd" && label.position !== "insideBase";
                const p = polarToCartesian(cx, cy, outside ? sc.rOut + label.offset + 6 : sc.rMid, sc.mid);
                return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
              showAngleAxis && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("g", { className: "ds-chart-angle-axis", fill: themeColors.axisText, fontSize: 11, children: data.map((_, i) => {
                const a = startAngle + (i + 0.5) * step;
                const p = polarToCartesian(cx, cy, R + 10, a);
                const norm = (a % 360 + 360) % 360;
                const anchor = norm > 5 && norm < 175 ? "start" : norm > 185 && norm < 355 ? "end" : "middle";
                const baseline = norm < 5 || norm > 355 ? "auto" : norm > 175 && norm < 185 ? "hanging" : "middle";
                return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("text", { x: p.x, y: p.y, textAnchor: anchor, dominantBaseline: baseline, children: angleLabels[i] }, i);
              }) }),
              showRadiusAxis && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("g", { className: "ds-chart-radius-axis", fill: themeColors.axisText, fontSize: 10, textAnchor: "start", pointerEvents: "none", children: radial.ticks.map((t) => {
                const p = polarToCartesian(cx, cy, rOf(t), startAngle);
                return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("text", { x: p.x + 4, y: p.y, dominantBaseline: "middle", children: tickFmt(t) }, t);
              }) })
            ]
          }
        ),
        showTooltip && tooltip && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
        showLegend && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(PolarBars, { ...props });
  const filled = variant === "polarFill";
  const series = stroke ? props.series.map((s) => {
    var _a;
    return { ...s, stroke: (_a = s.stroke) != null ? _a : stroke };
  }) : props.series;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
var PolarChart = import_react12.default.memo(PolarChartComponent);
PolarChart.displayName = "PolarChart";
var PolarChart_default = PolarChart;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AreaChart,
  BarChart,
  CHART_COLORS,
  CHART_THEME_COLORS,
  ChartTooltip,
  ComposedChart,
  LineChart,
  PieChart,
  PolarChart,
  RadarChart,
  ScatterChart,
  WaterfallChart,
  computeWaterfallSteps,
  pieLabelNamePercent
});
//# sourceMappingURL=charts.js.map