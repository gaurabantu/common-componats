// src/components/charts/chartMarks.tsx
import { jsx } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx("path", { d: symbolPath(shape, cx, cy, size), "data-shape": shape, ...rest });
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
  return /* @__PURE__ */ jsx(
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

export {
  symbolPath,
  ChartSymbol,
  resolveDataLabel,
  barLabelPlacement,
  pointLabelPlacement,
  DATA_LABEL_COLORS,
  DataLabelText
};
//# sourceMappingURL=chunk-6TRDREND.mjs.map