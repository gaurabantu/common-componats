"use client";

/**
 * Shared mark helpers for the native-SVG charts: marker symbols (recharts `Symbols` equivalent)
 * and data labels (recharts `LabelList` equivalent).
 */
import React from "react";
import type {
  ChartDataLabelConfig,
  ChartDataLabelOption,
  ChartDataLabelPosition,
  ChartDataPoint,
  ChartMarkerShape,
} from "./Chart.types";

const fmt = (n: number) => Number(n.toFixed(3));

function polygon(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${fmt(x)} ${fmt(y)}`).join(" ") + " Z";
}

/**
 * SVG path for a marker centred on `(cx, cy)`. `r` is the half-size in px (radius for a circle),
 * so every shape occupies roughly a `2r` box.
 */
export function symbolPath(shape: ChartMarkerShape | undefined, cx: number, cy: number, r: number): string {
  const rr = Math.max(0, r);
  switch (shape) {
    case "square": {
      const h = rr * 0.9;
      return polygon([
        [cx - h, cy - h],
        [cx + h, cy - h],
        [cx + h, cy + h],
        [cx - h, cy + h],
      ]);
    }
    case "diamond":
      return polygon([
        [cx, cy - rr * 1.2],
        [cx + rr * 0.8, cy],
        [cx, cy + rr * 1.2],
        [cx - rr * 0.8, cy],
      ]);
    case "triangle":
    case "triangleDown": {
      const R = rr * 1.2;
      const base = shape === "triangle" ? -90 : 90;
      return polygon(
        [0, 120, 240].map((a) => {
          const rad = ((base + a) * Math.PI) / 180;
          return [cx + R * Math.cos(rad), cy + R * Math.sin(rad)] as [number, number];
        }),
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
        [cx - t, cy - t],
      ]);
    }
    case "star": {
      const outer = rr * 1.2;
      const inner = outer * 0.45;
      const pts: [number, number][] = [];
      for (let i = 0; i < 10; i++) {
        const rad = ((-90 + i * 36) * Math.PI) / 180;
        const d = i % 2 === 0 ? outer : inner;
        pts.push([cx + d * Math.cos(rad), cy + d * Math.sin(rad)]);
      }
      return polygon(pts);
    }
    case "wye": {
      // Three arms at 120°, each a `2t`-wide bar from the centre.
      const t = rr / 3.2;
      const pts: [number, number][] = [];
      for (let k = 0; k < 3; k++) {
        const a = ((-90 + k * 120) * Math.PI) / 180;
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

/** A marker symbol (`<path>`); `size` is the half-size / radius in px. */
export function ChartSymbol({
  shape = "circle",
  cx,
  cy,
  size,
  ...rest
}: { shape?: ChartMarkerShape; cx: number; cy: number; size: number } & Omit<React.SVGProps<SVGPathElement>, "d">) {
  return <path d={symbolPath(shape, cx, cy, size)} data-shape={shape} {...rest} />;
}

/** Fully resolved data-label settings for one series. */
export interface ResolvedDataLabel {
  position: ChartDataLabelPosition;
  text: (value: number, datum: ChartDataPoint, index: number) => string;
  offset: number;
  fontSize: number;
  fontWeight?: number | string;
  color: (value: number, datum: ChartDataPoint, index: number) => string | undefined;
}

/**
 * Merge a series `dataLabels` option over the chart `showDataLabels` option.
 * Returns `null` when labels are off for the series.
 */
export function resolveDataLabel(
  seriesOpt: ChartDataLabelOption | undefined,
  chartOpt: ChartDataLabelOption | undefined,
  dataKey: string,
  defaults: { position: ChartDataLabelPosition; format: (value: number, dataKey: string) => string },
): ResolvedDataLabel | null {
  if (seriesOpt === false) return null;
  if (seriesOpt === undefined && !chartOpt) return null;
  const chartCfg: ChartDataLabelConfig = typeof chartOpt === "object" ? chartOpt : {};
  const seriesCfg: ChartDataLabelConfig = typeof seriesOpt === "object" ? seriesOpt : {};
  const cfg: ChartDataLabelConfig = { ...chartCfg, ...seriesCfg };
  const color = cfg.color;
  return {
    position: cfg.position ?? defaults.position,
    text: (v, d, i) => (cfg.formatter ? cfg.formatter(v, d, i, dataKey) : defaults.format(v, dataKey)),
    offset: cfg.offset ?? 4,
    fontSize: cfg.fontSize ?? 11,
    fontWeight: cfg.fontWeight,
    color: (v, d, i) => (typeof color === "function" ? color(v, d, i) : color),
  };
}

type Anchor = "start" | "middle" | "end";
type Baseline = "auto" | "middle" | "hanging";
export interface LabelPlacement {
  x: number;
  y: number;
  anchor: Anchor;
  baseline: Baseline;
  /** Label sits inside the mark (default colour switches to on-primary text). */
  inside: boolean;
}

/**
 * Label placement for a bar rectangle. `horizontal` = bars grow along X; `negative` = the data
 * end is the left / bottom side.
 */
export function barLabelPlacement(
  rect: { x: number; y: number; w: number; h: number },
  position: ChartDataLabelPosition,
  offset: number,
  horizontal: boolean,
  negative: boolean,
): LabelPlacement {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const top = { x: cx, y: rect.y - offset, anchor: "middle" as Anchor, baseline: "auto" as Baseline };
  const bottom = { x: cx, y: rect.y + rect.h + offset, anchor: "middle" as Anchor, baseline: "hanging" as Baseline };
  const left = { x: rect.x - offset, y: cy, anchor: "end" as Anchor, baseline: "middle" as Baseline };
  const right = { x: rect.x + rect.w + offset, y: cy, anchor: "start" as Anchor, baseline: "middle" as Baseline };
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
      // Which physical edge is the requested end?
      const farSide = atEnd !== negative; // positive data end = top (vertical) / right (horizontal)
      if (horizontal) {
        return farSide
          ? { x: rect.x + rect.w - offset, y: cy, anchor: "end", baseline: "middle", inside: true }
          : { x: rect.x + offset, y: cy, anchor: "start", baseline: "middle", inside: true };
      }
      return farSide
        ? { x: cx, y: rect.y + offset, anchor: "middle", baseline: "hanging", inside: true }
        : { x: cx, y: rect.y + rect.h - offset, anchor: "middle", baseline: "auto", inside: true };
    }
    case "outside":
    default:
      if (horizontal) return { ...(negative ? left : right), inside: false };
      return { ...(negative ? bottom : top), inside: false };
  }
}

/** Label placement next to a point marker. */
export function pointLabelPlacement(x: number, y: number, position: ChartDataLabelPosition, offset: number): LabelPlacement {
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

/** Default text colours for labels (design tokens). */
export const DATA_LABEL_COLORS = {
  outside: "var(--color-text-secondary)",
  inside: "var(--color-text-on-primary)",
};

/** One data label `<text>`; renders nothing for empty text. */
export function DataLabelText({
  text,
  placement,
  fontSize,
  fontWeight,
  color,
  opacity,
}: {
  text: string;
  placement: LabelPlacement;
  fontSize: number;
  fontWeight?: number | string;
  color?: string;
  opacity?: number;
}) {
  if (!text) return null;
  return (
    <text
      className="ds-chart-data-label"
      x={placement.x}
      y={placement.y}
      textAnchor={placement.anchor}
      dominantBaseline={placement.baseline}
      fontSize={fontSize}
      fontWeight={fontWeight}
      fill={color ?? (placement.inside ? DATA_LABEL_COLORS.inside : DATA_LABEL_COLORS.outside)}
      opacity={opacity}
      pointerEvents="none"
    >
      {text}
    </text>
  );
}
