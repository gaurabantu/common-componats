/** Test helper: resolves tokens.css per theme with a small cascade model, plus the WCAG contrast maths. */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const css = readFileSync(join(__dirname, "tokens.css"), "utf8");

export type Decls = Record<string, string>;
interface Rule { selectors: string[]; decls: Array<[string, string]>; order: number }
interface Ctx { root: boolean; attr: string | null }

export function splitTop(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let buf = "";
  for (const ch of text) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(buf.trim());
      buf = "";
    } else buf += ch;
  }
  if (buf.trim()) parts.push(buf.trim());
  return parts;
}

function parseRules(source: string): Rule[] {
  let text = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@import[^\n]*\n/g, "");
  // Drop @media blocks (mobile sizing / forced-colors are not theme colours).
  let out = "";
  let i = 0;
  for (;;) {
    const at = text.indexOf("@media", i);
    if (at < 0) {
      out += text.slice(i);
      break;
    }
    out += text.slice(i, at);
    let j = text.indexOf("{", at) + 1;
    let depth = 1;
    while (depth > 0 && j < text.length) {
      if (text[j] === "{") depth++;
      else if (text[j] === "}") depth--;
      j++;
    }
    i = j;
  }
  text = out;
  const rules: Rule[] = [];
  const ruleRe = /([^{}]+)\{([^{}]*)\}/g;
  let m: RegExpExecArray | null;
  let order = 0;
  while ((m = ruleRe.exec(text))) {
    const decls: Array<[string, string]> = [];
    const declRe = /(--[\w-]+)\s*:\s*([^;]+);/g;
    let d: RegExpExecArray | null;
    while ((d = declRe.exec(m[2]))) decls.push([d[1], d[2].trim()]);
    if (decls.length) rules.push({ selectors: splitTop(m[1].trim()), decls, order: order++ });
  }
  return rules;
}

function specificity(selector: string, ctx: Ctx): number {
  const s = selector.trim();
  if (s === ":root") return ctx.root ? 10 : -1;
  if (s === "[data-theme]") return ctx.attr !== null ? 10 : -1;
  const attr = /^(:root)?\[data-theme="([\w-]+)"\]$/.exec(s);
  if (attr) {
    if (attr[1] && !ctx.root) return -1;
    return ctx.attr === attr[2] ? (attr[1] ? 20 : 10) : -1;
  }
  const is = /^:is\((.*)\)$/.exec(s);
  if (is) return splitTop(is[1]).some((p) => specificity(p, ctx) >= 0) ? 10 : -1;
  return -1;
}

const RULES = parseRules(css);

function resolve(ctx: Ctx, parent: Decls = {}): Decls {
  const best: Record<string, { v: string; sp: number; order: number }> = {};
  for (const rule of RULES) {
    const sp = Math.max(...rule.selectors.map((s) => specificity(s, ctx)));
    if (sp < 0) continue;
    for (const [k, v] of rule.decls) {
      const cur = best[k];
      if (!cur || sp > cur.sp || (sp === cur.sp && rule.order >= cur.order)) best[k] = { v, sp, order: rule.order };
    }
  }
  const own: Decls = {};
  for (const k of Object.keys(best)) own[k] = best[k].v;
  const out: Decls = { ...parent };
  const seen = new Set<string>();
  const valueOf = (name: string): string | undefined => {
    if (!(name in own)) return parent[name];
    if (seen.has(name)) return "CYCLE";
    seen.add(name);
    let value = own[name];
    const varRe = /var\((--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\)[^()]*)*))?\)/;
    for (let guard = 0; guard < 50 && value.includes("var("); guard++) {
      value = value.replace(varRe, (_all, ref: string, fallback?: string) => {
        const r = valueOf(ref);
        if (r === undefined || r === "initial" || r === "INVALID") return fallback !== undefined ? fallback.trim() : "INVALID";
        return r;
      });
    }
    seen.delete(name);
    return value;
  };
  for (const k of Object.keys(own)) out[k] = valueOf(k) as string;
  return out;
}

export const THEMES = ["classic", "blue", "dark", "green", "mist", "custom", "blue-mist", "green-mist", "infinia-light", "infinia-dark", "atlas-light", "atlas-dark"];
export const INFINIA = ["infinia-light", "infinia-dark"];
export const rootOf = (id: string) => resolve({ root: true, attr: id === "classic" ? null : id });
export const nestedIn = (id: string, parent: string) => resolve({ root: false, attr: id }, rootOf(parent));

export function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Evaluates `color-mix(in srgb, A p%, B)` (A/B hex or `transparent` = composited over `under`). */
export function evalMix(value: string, under: string): string {
  const re = /color-mix\(in srgb, (#[0-9a-f]{6}|transparent) (\d+(?:\.\d+)?)%, (#[0-9a-f]{6}|transparent)\)/i;
  let v = value;
  for (let guard = 0; guard < 10 && re.test(v); guard++) {
    v = v.replace(re, (_all, a: string, p: string, b: string) => {
      const A = a === "transparent" ? under : a;
      const B = b === "transparent" ? under : b;
      const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
      const q = Number(p) / 100;
      const [ra, rb] = [rgb(A), rgb(B)];
      return `#${ra.map((c, i) => Math.round(c * q + rb[i] * (1 - q)).toString(16).padStart(2, "0")).join("")}`;
    });
  }
  return v;
}

/** How a colour looks with full red (`protan`) or green (`deutan`) weakness: Machado 2009, in linear RGB. */
export function colorBlind(hex: string, kind: "protan" | "deutan"): string {
  const m = {
    protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  }[kind];
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const out = m.map((row) => Math.min(1, Math.max(0, row.reduce((sum, k, i) => sum + k * rgb[i], 0))));
  return "#" + out.map((c) => Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)).toString(16).padStart(2, "0")).join("");
}

/** Perceived colour difference, CIEDE2000 (0 = same; below about 10 two chart colours are hard to tell apart). */
export function colorDifference(a: string, b: string): number {
  const lab = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    const f = (v: number) => (v > 216 / 24389 ? Math.cbrt(v) : (v * 24389) / 27 / 116 + 16 / 116);
    const x = f((0.4124 * r + 0.3576 * g + 0.1805 * bl) / 0.95047);
    const y = f(0.2126 * r + 0.7152 * g + 0.0722 * bl);
    const z = f((0.0193 * r + 0.1192 * g + 0.9505 * bl) / 1.08883);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  };
  const rad = Math.PI / 180;
  const [[l1, a1, b1], [l2, a2, b2]] = [lab(a), lab(b)];
  const c7 = ((Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2) ** 7;
  const g = 0.5 * (1 - Math.sqrt(c7 / (c7 + 25 ** 7)));
  const [p1, p2] = [a1 * (1 + g), a2 * (1 + g)];
  const [c1, c2] = [Math.hypot(p1, b1), Math.hypot(p2, b2)];
  const hue = (y: number, x: number) => (x === 0 && y === 0 ? 0 : (Math.atan2(y, x) / rad + 360) % 360);
  const [h1, h2] = [hue(b1, p1), hue(b2, p2)];
  const grey = c1 * c2 === 0;
  let dh = grey ? 0 : h2 - h1;
  if (dh > 180) dh -= 360;
  else if (dh < -180) dh += 360;
  const dH = 2 * Math.sqrt(c1 * c2) * Math.sin((dh / 2) * rad);
  const L = (l1 + l2) / 2;
  const C = (c1 + c2) / 2;
  let H = h1 + h2;
  if (!grey) H = Math.abs(h1 - h2) > 180 ? (H < 360 ? H + 360 : H - 360) / 2 : H / 2;
  const T = 1 - 0.17 * Math.cos((H - 30) * rad) + 0.24 * Math.cos(2 * H * rad) + 0.32 * Math.cos((3 * H + 6) * rad) - 0.2 * Math.cos((4 * H - 63) * rad);
  const sl = 1 + (0.015 * (L - 50) ** 2) / Math.sqrt(20 + (L - 50) ** 2);
  const sc = 1 + 0.045 * C;
  const sh = 1 + 0.015 * C * T;
  const rt = -2 * Math.sqrt(C ** 7 / (C ** 7 + 25 ** 7)) * Math.sin(60 * Math.exp(-(((H - 275) / 25) ** 2)) * rad);
  const [x, y, z] = [(l2 - l1) / sl, (c2 - c1) / sc, dH / sh];
  return Math.sqrt(x * x + y * y + z * z + rt * y * z);
}
