#!/usr/bin/env node
/**
 * Figma token export — tokens.css → design-token JSON for Figma.
 *
 *   node scripts/export-figma-tokens.mjs            (also runs at the end of `npm run build`)
 *   node scripts/export-figma-tokens.mjs --out DIR  (write elsewhere)      --help  (usage only, writes nothing)
 *
 * Writes dist/figma/:
 *   tokens.json                 Tokens Studio for Figma — sets `global`, `infinia-light`, `infinia-dark`
 *                               plus `$themes` (Light = global + infinia-light, Dark = global + infinia-dark).
 *   infinia-light.tokens.json   W3C DTCG, one file per mode (Figma's own Variables import, Style Dictionary…).
 *   infinia-dark.tokens.json
 *   atlas-light.tokens.json / atlas-dark.tokens.json   same, for the Atlas pair. In tokens.json Atlas has
 *                               its own sets (`atlas-global`, `atlas-light`, `atlas-dark`), so the Infinia
 *                               sets do not depend on it.
 *   native/<theme>.tokens.json  For Figma's own variables import (DTCG 2025.10): px and second objects, sRGB
 *                               colour objects, only types Figma imports (weights are `number`), and the same
 *                               names in both modes of a pair. native/report.json lists what was left out: values
 *                               a Figma variable cannot hold (shadows, easing, em) and one-mode tokens.
 *   report.json                 What was exported and what was skipped (and why).
 *
 * How a theme is resolved: every top-level rule in tokens.css whose selector matches
 * `<html data-theme="<theme>">` (`:root`, `[data-theme]`, `[data-theme="<theme>"]`, `:is(...)` lists)
 * contributes its custom properties, in cascade order (specificity, then source order) — the same
 * result the browser computes. `var(--x)` becomes an alias `{group.name}`; a token equal in both
 * themes of a family goes to its shared set (`global`, `atlas-global`), a token that differs goes to each theme set.
 *
 * Group = first word of the token (`--color-bg-surface` → color / bg-surface); multi-word prefixes
 * such as `app-sidebar` and `app-shell` are kept together so names never collide.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const USAGE = `Usage: node scripts/export-figma-tokens.mjs [--out <dir>]

Exports src/design-system/tokens.css as design tokens for Figma.

  --out <dir>   Folder to write to. Default: dist/figma in the repository.
  -h, --help    Show this text. Writes nothing.`;
/** Read before anything is written, so a mistyped option never overwrites dist/figma. */
function readArgs() {
  try {
    const { values } = parseArgs({ options: { out: { type: 'string' }, help: { type: 'boolean', short: 'h' } } });
    if (values.out !== undefined && !values.out.trim()) throw new Error('Option --out needs a folder.');
    return values;
  } catch (e) {
    console.error(`${e.message}\n\n${USAGE}`);
    process.exit(1);
  }
}
const args = readArgs();
if (args.help) {
  console.log(USAGE);
  process.exit(0);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = resolve(root, 'src/design-system/tokens.css');
/** `--out <dir>` writes elsewhere (e.g. to compare two versions without touching dist). */
const OUT = args.out ? resolve(args.out) : resolve(root, 'dist/figma');
/** One entry per light/dark pair: the set for tokens equal in both modes, then the two themes. */
const FAMILIES = [
  { shared: 'global', themes: ['infinia-light', 'infinia-dark'] },
  { shared: 'atlas-global', themes: ['atlas-light', 'atlas-dark'] },
];
const THEMES = FAMILIES.flatMap((f) => f.themes);
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));

// ── 1. Parse top-level rules (selector + custom properties); at-rules are skipped ──────────────
function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function topLevelRules(css) {
  const rules = [];
  let i = 0;
  let order = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const prelude = css.slice(i, open).trim();
    // find the matching close brace
    let depth = 1;
    let j = open + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    const sel = prelude.replace(/^[\s\S]*;/, '').trim(); // drop a preceding `@import …;`
    if (sel && !sel.startsWith('@')) rules.push({ selector: sel, body, order: order++ });
    i = j;
  }
  return rules;
}

function customProps(body) {
  const out = [];
  // declarations at depth 0 only
  let depth = 0;
  let cur = '';
  for (const ch of body) {
    if (ch === '{') depth++;
    if (ch === '}') depth--;
    if (ch === ';' && depth === 0) {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  out.push(cur);
  return out
    .map((d) => d.trim())
    .filter((d) => d.startsWith('--'))
    .map((d) => {
      const k = d.indexOf(':');
      return [d.slice(0, k).trim(), d.slice(k + 1).trim().replace(/\s+/g, ' ')];
    })
    .filter(([, v]) => v !== '');
}

// ── 2. Which selectors match <html data-theme="theme">, and their specificity ─────────────────
function splitList(s) {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

/** Specificity (as one number, b*1000 + c) of a compound selector that matches the root, else -1. */
function matchRoot(sel, theme) {
  sel = sel.replace(/\s+/g, '');
  if (!sel || /[\s>+~]/.test(sel)) return -1;
  const is = sel.match(/^:is\((.*)\)$/);
  if (is) {
    const best = Math.max(...splitList(is[1]).map((s) => matchRoot(s, theme)));
    return best;
  }
  let spec = 0;
  let rest = sel;
  const take = (re, w) => {
    const m = rest.match(re);
    if (!m) return false;
    rest = rest.slice(m[0].length);
    spec += w;
    return m;
  };
  take(/^html/, 1);
  while (rest) {
    if (take(/^:root/, 1000)) continue;
    const attr = rest.match(/^\[data-theme(?:=(["'])([^"']*)\1)?\]/);
    if (attr) {
      if (attr[2] !== undefined && attr[2] !== theme) return -1;
      rest = rest.slice(attr[0].length);
      spec += 1000;
      continue;
    }
    return -1; // classes, other pseudo-classes or elements: not the themed root
  }
  return spec;
}

function themeValues(rules, theme) {
  const hits = [];
  for (const r of rules) {
    const spec = Math.max(...splitList(r.selector).map((s) => matchRoot(s, theme)));
    if (spec < 0) continue;
    hits.push({ spec, order: r.order, props: customProps(r.body) });
  }
  hits.sort((a, b) => a.spec - b.spec || a.order - b.order);
  const map = new Map();
  for (const h of hits) for (const [k, v] of h.props) map.set(k, v);
  return map;
}

// ── 3. Token names, groups and types ───────────────────────────────────────────────────────────
const MULTI = ['app-sidebar', 'app-shell', 'layout-gap', 'button-icon', 'text-on'];
function path(name) {
  const n = name.replace(/^--/, '');
  for (const m of MULTI) if (n.startsWith(m + '-')) return [m, n.slice(m.length + 1)];
  const i = n.indexOf('-');
  return i < 0 ? ['misc', n] : [n.slice(0, i), n.slice(i + 1)];
}
const ref = (name) => `{${path(name).join('.')}}`;

const COLOR = /^(#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)|transparent|white|black|currentColor)$/i;
function typeOf(name, value) {
  if (COLOR.test(value)) return 'color';
  if (/^-?\d*\.?\d+(px|rem|em)$/.test(value)) return 'dimension';
  if (/^-?\d*\.?\d+m?s$/.test(value)) return 'duration';
  if (/^-?\d*\.?\d+%$/.test(value)) return 'number';
  if (/^-?\d*\.?\d+$/.test(value)) return /weight/.test(name) ? 'fontWeight' : 'number';
  if (/^cubic-bezier\(/.test(value)) return 'cubicBezier';
  if (/font-family|font-sans|font-mono/.test(name)) return 'fontFamily';
  if (/shadow/.test(name)) return 'shadow';
  return null;
}

// ── color-mix(in srgb, A p%, B [q%]) → one colour, as the browser computes it (premultiplied alpha) ──
function parseColor(v) {
  v = v.trim().toLowerCase();
  if (v === 'transparent') return [0, 0, 0, 0];
  let m = v.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  m = v.match(/^rgba?\(([^)]*)\)$/);
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    return [p[0], p[1], p[2], p[3] ?? 1];
  }
  return null;
}
function hex([r, g, b, a]) {
  const h = (x) => Math.round(Math.min(255, Math.max(0, x))).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}${a < 1 ? h(a * 255) : ''}`;
}
/** Resolve var() chains within one theme to a plain value (or null). */
function resolveIn(map, value, depth = 0) {
  if (depth > 20) return null;
  return value.replace(/var\(\s*(--[\w-]+)\s*(?:,([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (_, n, fb) => {
    const v = map.get(n);
    if (v !== undefined && !/^(initial|inherit|unset)$/.test(v)) return resolveIn(map, v, depth + 1) ?? '';
    return fb !== undefined ? resolveIn(map, fb.trim(), depth + 1) ?? '' : '';
  });
}
function colorMix(value) {
  const m = value.match(/^color-mix\(\s*in\s+srgb\s*,(.*)\)$/i);
  if (!m) return null;
  const parts = splitList(m[1]).map((p) => {
    const pm = p.match(/^(.*?)\s+(\d*\.?\d+)%$/);
    return pm ? { c: parseColor(pm[1]), p: parseFloat(pm[2]) / 100 } : { c: parseColor(p), p: null };
  });
  if (parts.length !== 2 || parts.some((x) => !x.c)) return null;
  let [a, b] = parts;
  if (a.p === null && b.p === null) a.p = b.p = 0.5;
  else if (a.p === null) a.p = 1 - b.p;
  else if (b.p === null) b.p = 1 - a.p;
  const sum = a.p + b.p;
  const pa = a.p / sum, pb = b.p / sum;
  const alpha = a.c[3] * pa + b.c[3] * pb;
  const ch = (i) => (alpha === 0 ? 0 : (a.c[i] * a.c[3] * pa + b.c[i] * b.c[3] * pb) / alpha);
  return hex([ch(0), ch(1), ch(2), alpha * Math.min(1, sum)]);
}

/** A value Figma can store: a plain value, or a single var() alias (with or without fallback). */
function toToken(name, value, known, map) {
  const alias = value.match(/^var\(\s*(--[\w-]+)\s*(?:,[\s\S]*)?\)$/);
  if (alias && known.has(alias[1]) && !/^(initial|inherit|unset)$/.test(map.get(alias[1]) ?? '')) return { $value: ref(alias[1]) };
  if (/^color-mix\(/i.test(value)) {
    const mixed = colorMix(resolveIn(map, value));
    if (mixed) return { $type: 'color', $value: mixed, $description: `Computed from ${value}` };
  }
  if (/var\(|calc\(|color-mix\(|env\(|min\(|max\(|clamp\(/.test(value)) return { skip: 'computed (var/calc/color-mix) — not storable as a Figma variable' };
  if (/^(initial|inherit|unset|none)$/.test(value) && !/shadow/.test(name)) return { skip: `"${value}" — no value in this theme` };
  const t = typeOf(name, value);
  if (!t) return { skip: `unrecognised value "${value}"` };
  return { $type: t, $value: t === 'number' && value.endsWith('%') ? parseFloat(value) / 100 : t === 'number' || t === 'fontWeight' ? Number(value) : value };
}

function put(tree, name, token) {
  const [g, k] = path(name);
  (tree[g] ??= {})[k] = token;
}

// ── 4. Build ───────────────────────────────────────────────────────────────────────────────────
const rules = topLevelRules(stripComments(readFileSync(SRC, 'utf8')));
const byTheme = Object.fromEntries(THEMES.map((t) => [t, themeValues(rules, t)]));
const names = [...new Set(THEMES.flatMap((t) => [...byTheme[t].keys()]))].sort();
const known = new Set(names);

const sets = Object.fromEntries(FAMILIES.flatMap((f) => [f.shared, ...f.themes]).map((name) => [name, {}]));
const perMode = Object.fromEntries(THEMES.map((t) => [t, {}]));
const skipped = [];

for (const { shared, themes } of FAMILIES) {
  for (const name of names) {
    const tokens = themes.map((t) => {
      const v = byTheme[t].get(name);
      return v === undefined ? { skip: 'not defined in this theme' } : toToken(name, v, known, byTheme[t]);
    });
    tokens.forEach((tok, i) => {
      if (tok.skip) skipped.push({ token: name, theme: themes[i], value: byTheme[themes[i]].get(name) ?? null, reason: tok.skip });
      else put(perMode[themes[i]], name, tok);
    });
    if (tokens.some((t) => t.skip)) tokens.forEach((tok, i) => !tok.skip && put(sets[themes[i]], name, tok));
    else if (JSON.stringify(tokens[0]) === JSON.stringify(tokens[1])) put(sets[shared], name, tokens[0]);
    else tokens.forEach((tok, i) => put(sets[themes[i]], name, tok));
  }
}

// Tokens Studio: aliases may point at tokens in the other sets of the same theme — fine. Any alias
// whose target was skipped in a theme is dropped from that theme's output (Figma would show it broken).
function prune(tree, theme) {
  const ok = (v) => {
    const m = typeof v === 'string' && v.match(/^\{([\w-]+)\.([\w.-]+)\}$/);
    if (!m) return true;
    const target = `--${m[1] === 'misc' ? '' : m[1] + '-'}${m[2]}`;
    return perMode[theme][m[1]]?.[m[2]] !== undefined || !known.has(target);
  };
  for (const g of Object.keys(tree))
    for (const k of Object.keys(tree[g]))
      if (!ok(tree[g][k].$value)) {
        skipped.push({ token: `--${g}-${k}`, theme, value: tree[g][k].$value, reason: 'alias to a token skipped in this theme' });
        delete tree[g][k];
      }
}
for (let pass = 0; pass < 3; pass++) {
  for (const t of THEMES) prune(perMode[t], t);
}
for (const { shared, themes } of FAMILIES) {
  for (const t of themes) {
    for (const set of [shared, t]) {
      for (const g of Object.keys(sets[set]))
        for (const k of Object.keys(sets[set][g])) if (perMode[t][g]?.[k] === undefined) delete sets[set][g][k];
    }
  }
}

const tokensStudio = {
  ...sets,
  $themes: [
    { id: 'infinia-light', name: 'Infinia Light', group: 'Infinia', selectedTokenSets: { global: 'source', 'infinia-light': 'enabled' } },
    { id: 'infinia-dark', name: 'Infinia Dark', group: 'Infinia', selectedTokenSets: { global: 'source', 'infinia-dark': 'enabled' } },
    { id: 'atlas-light', name: 'Atlas Light', group: 'Atlas', selectedTokenSets: { 'atlas-global': 'source', 'atlas-light': 'enabled' } },
    { id: 'atlas-dark', name: 'Atlas Dark', group: 'Atlas', selectedTokenSets: { 'atlas-global': 'source', 'atlas-dark': 'enabled' } },
  ],
  $metadata: { tokenSetOrder: Object.keys(sets) },
};

mkdirSync(OUT, { recursive: true });
const header = { $description: `ui-common-components ${pkg.version} — generated from src/design-system/tokens.css. Do not edit; regenerate with scripts/export-figma-tokens.mjs.` };
writeFileSync(resolve(OUT, 'tokens.json'), JSON.stringify(tokensStudio, null, 2) + '\n');
for (const t of THEMES) writeFileSync(resolve(OUT, `${t}.tokens.json`), JSON.stringify({ ...header, ...perMode[t] }, null, 2) + '\n');

const count = (tree) => Object.values(tree).reduce((n, g) => n + Object.keys(g).length, 0);
const report = {
  version: pkg.version,
  source: 'src/design-system/tokens.css',
  themes: THEMES,
  counts: {
    ...Object.fromEntries(Object.keys(sets).map((name) => [name, count(sets[name])])),
    perMode: Object.fromEntries(THEMES.map((t) => [t, count(perMode[t])])),
    skipped: skipped.length,
  },
  skipped,
};
writeFileSync(resolve(OUT, 'report.json'), JSON.stringify(report, null, 2) + '\n');
// ── 5. Figma's own import: one strict DTCG file per mode ───────────────────────────────────────
const aliasTarget = (v) => (typeof v === 'string' ? v.match(/^\{([\w-]+)\.([\w.-]+)\}$/) : null);
/** Follow aliases to the token that holds the value (its type is the alias's type). */
function leaf(tree, token) {
  for (let n = 0; token && n < 20; n++) {
    const m = aliasTarget(token.$value);
    if (!m) return token;
    token = tree[m[1]]?.[m[2]];
  }
  return null;
}
function nativeValue({ $type, $value }) {
  if ($type === 'color') {
    const c = parseColor($value);
    if (!c) return null;
    const components = c.slice(0, 3).map((x) => Number((x / 255).toFixed(4)));
    return { colorSpace: 'srgb', components, alpha: Number(c[3].toFixed(4)), hex: hex([c[0], c[1], c[2], 1]) };
  }
  if ($type === 'dimension') {
    const m = $value.match(/^(-?\d*\.?\d+)(px|rem)$/); // em depends on the text it is used on
    return m ? { value: Number((parseFloat(m[1]) * (m[2] === 'rem' ? 16 : 1)).toFixed(4)), unit: 'px' } : null;
  }
  if ($type === 'duration') {
    const m = $value.match(/^(-?\d*\.?\d+)(ms|s)$/);
    return m ? { value: Number((parseFloat(m[1]) / (m[2] === 'ms' ? 1000 : 1)).toFixed(4)), unit: 's' } : null;
  }
  if ($type === 'number' || $type === 'fontWeight') return $value;
  if ($type === 'fontFamily') return $value.split(',')[0].trim().replace(/^["']|["']$/g, '');
  return null; // shadow, cubicBezier: not a variable type
}
/** Figma imports color, dimension, fontFamily, duration, number, string. A weight is a plain number there. */
const nativeType = (type) => (type === 'fontWeight' ? 'number' : type);
const nativeSkipped = [];
const native = {};
mkdirSync(resolve(OUT, 'native'), { recursive: true });
for (const t of THEMES) {
  const tree = {};
  for (const [g, tokens] of Object.entries(perMode[t])) {
    for (const [k, token] of Object.entries(tokens)) {
      const end = leaf(perMode[t], token);
      const value = end && nativeValue(end);
      if (value === null || value === undefined) {
        nativeSkipped.push({ token: `${g}.${k}`, theme: t, value: token.$value, reason: `no Figma variable type for ${end?.$type ?? 'a missing alias target'}` });
        continue;
      }
      (tree[g] ??= {})[k] = { $type: nativeType(end.$type), $value: aliasTarget(token.$value) ? token.$value : value };
    }
  }
  native[t] = tree;
}
// Figma creates only variables found, with one type, in every imported mode, and drops the rest silently.
// Leave those out of both files and say so. Repeat: an alias to a removed token has to go as well.
for (const { themes } of FAMILIES) {
  const drop = (t, g, k, reason) => {
    nativeSkipped.push({ token: `${g}.${k}`, theme: t, value: native[t][g][k].$value, reason });
    delete native[t][g][k];
    if (!Object.keys(native[t][g]).length) delete native[t][g];
  };
  for (let changed = true; changed; ) {
    changed = false;
    for (const [t, other] of [themes, [...themes].reverse()]) {
      for (const [g, k, token] of Object.entries(native[t]).flatMap(([g, ts]) => Object.entries(ts).map(([k, v]) => [g, k, v]))) {
        const m = aliasTarget(token.$value);
        const twin = native[other][g]?.[k];
        const reason =
          m && !native[t][m[1]]?.[m[2]] ? 'alias to a token left out of this file'
          : !twin ? `no value in ${other}; both modes need the same names`
          : twin.$type !== token.$type ? `another type in ${other}; both modes need the same type`
          : null;
        if (reason) (drop(t, g, k, reason), (changed = true));
      }
    }
  }
}
for (const t of THEMES) writeFileSync(resolve(OUT, 'native', `${t}.tokens.json`), JSON.stringify({ ...header, ...native[t] }, null, 2) + '\n');
writeFileSync(resolve(OUT, 'native/report.json'), JSON.stringify({ version: pkg.version, skipped: nativeSkipped }, null, 2) + '\n');
console.log(`figma tokens → ${OUT} (${Object.keys(sets).map((n) => `${n} ${report.counts[n]}`).join(', ')}; skipped ${skipped.length} — see report.json)`);
