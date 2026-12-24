/**
 * Guard: contrast of every theme (WCAG 2.2 AA). Text 4.5:1; borders, focus, icons and data marks 3:1; in
 * rest, hover, pressed and selected states. Add a pair here when a component starts to use a new one.
 * Exempt: disabled controls, decorative hairlines and illustrations, brand logos, and EXCEPTIONS below.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { THEMES, colorBlind, colorDifference, contrast, css, evalMix, rootOf } from "./themeResolver.testutil";

/** A name may be a fallback list, `hook|token`: the first one a theme sets counts, as in `var(--hook, var(--token))`. */
type Pair = [fg: string, min: number, bgs: string[]];

const SURFACES = ["--color-bg-surface", "--color-bg-page", "--color-bg-elevated"];
const ROWS = ["--color-row-hover-bg", "--color-interactive-row-hover", "--color-option-hover-bg", "--color-selected-bg", "--color-option-selected-bg"];

/** Known low pairs kept on purpose: `theme fg` → reason. A pair that passes again must leave this list. */
const EXCEPTIONS: Record<string, string> = {
  "infinia-light --color-selected-indicator": "user decision (handoff 09n): the yellow selection edge stays; the row also has a tint and dark text",
  "infinia-light --color-tab-indicator": "user decision (handoff 09n): the yellow tab line stays; the active label also changes colour",
  "infinia-dark --color-badge-warning-solid-fg|--color-text-on-primary-inverse": "waits for the user's decision about Infinia: white on #fec84b, older than this guard",
  "atlas-light --button-outline-secondary-border": "Atlas values are fixed by the design; the button label (4.5:1) identifies it",
  "atlas-dark --color-control-checked-border": "Atlas values are fixed by the design; the check mark on the fill (≥ 4.5:1) shows the state",
};

/** Chart series closer than 10 (CIEDE2000) that are kept for now. */
const CHART_ALIKE: Record<string, string[]> = {
  // Waits for the user's decision about Infinia (VERDICT-contrast.md): 1 and 5 are the same yellow, the others neighbours in the set
  "infinia-dark": ["1 and 3", "1 and 5", "2 and 7", "3 and 5", "3 and 8"],
};

/** Neighbouring series that look alike with red or green weakness. Also waits for the Infinia decision. */
const CHART_WEAK: Record<string, string[]> = {
  "infinia-light": ["1 and 2 protan", "4 and 5 protan"],
  "infinia-dark": ["7 and 8 protan", "1 and 3 protan", "1 and 3 deutan"],
};

const PAIRS: Pair[] = [
  // text
  ["--color-text-primary", 4.5, [...SURFACES, ...ROWS, "--color-grid-row-hover-bg", "--color-option-active-bg|--color-fill-muted", "--color-control-hover-bg|--color-fill-muted", "--color-range-middle-bg|--color-fill-muted", "--color-day-hover-bg", "--color-bg-changed|--color-fill-muted", "--field-hover-bg|--color-bg-surface", "--field-focus-bg|--color-bg-surface"]],
  ["--color-selected-text", 4.5, ["--color-bg-surface"]],
  ["--color-text-secondary", 4.5, [...SURFACES, ...ROWS, "--color-fill-muted"]],
  ["--color-text-tertiary", 4.5, SURFACES],
  ["--color-state-success", 4.5, SURFACES],
  ["--color-state-error", 4.5, SURFACES],
  ["--color-text-warning", 4.5, SURFACES],
  ["--color-text-link", 4.5, [...SURFACES, ...ROWS, "--color-fill-muted"]],
  ["--color-brand-link", 4.5, [...SURFACES, ...ROWS, "--color-fill-muted"]],
  ["--color-text-on-inverse", 4.5, ["--color-surface-inverse"]],
  ["--color-on-noir", 4.5, ["--color-noir-100"]],
  ["--color-danger-strong", 4.5, ["--color-bg-surface", "--color-danger-fill"]],
  ["--color-success-strong", 4.5, ["--color-bg-surface", "--color-success-fill"]],
  ["--color-warning-strong", 4.5, ["--color-bg-surface", "--color-warning-fill"]],
  ["--color-info-strong", 4.5, ["--color-bg-surface", "--color-info-fill"]],
  ["--color-control-checked-fg", 4.5, ["--color-control-checked-bg", "--color-control-checked-hover-bg|--color-control-checked-bg"]],
  ["--color-range-endpoint-fg|--color-bg-elevated", 4.5, ["--color-range-endpoint-bg|--color-text-primary"]],
  ["--color-step-current-fg|--color-text-on-primary", 4.5, ["--color-step-current-bg|--color-brand-primary"]],
  ["--color-step-complete-fg|--color-text-on-primary", 4.5, ["--color-step-complete-bg|--color-state-success"]],
  ["--color-state-hover-fg", 4.5, ["--color-state-hover-bg", "--color-state-active-bg"]],
  ["--app-shell-topbar-text", 4.5, ["--app-shell-topbar-bg"]],
  ["--app-shell-topbar-text-muted", 4.5, ["--app-shell-topbar-bg"]],
  ["--app-sidebar-fg", 4.5, ["--app-sidebar-tone-0", "--app-sidebar-tone-1"]],
  ["--app-sidebar-fg-muted", 4.5, ["--app-sidebar-tone-0", "--app-sidebar-tone-1"]],
  // badges: text on the fill of each tone
  ["--color-badge-primary-soft-fg|--color-theme-primary", 4.5, ["--color-badge-primary-soft-bg|--color-bg-surface"]],
  ["--color-badge-primary-solid-fg|--color-theme-text", 4.5, ["--color-badge-primary-solid-bg|--color-theme-primary"]],
  ["--color-badge-success-soft-fg|--color-state-success", 4.5, ["--color-badge-success-soft-bg|--color-accent-mint-10"]],
  ["--color-badge-danger-soft-fg|--color-danger-strong", 4.5, ["--color-badge-danger-soft-bg|--color-danger-fill"]],
  ["--color-badge-info-soft-fg|--color-brand-link", 4.5, ["--color-badge-info-soft-bg|--color-accent-sky-10"]],
  ["--color-badge-info-solid-fg|--color-text-on-primary", 4.5, ["--color-badge-info-solid-bg|--color-brand-link"]],
  ["--color-badge-danger-solid-fg|--color-text-on-primary", 4.5, ["--color-badge-danger-solid-bg|--color-state-error"]],
  ["--color-badge-success-solid-fg|--color-text-on-primary", 4.5, ["--color-badge-success-solid-bg|--color-state-success"]],
  ["--color-badge-neutral-soft-fg|--color-text-secondary", 4.5, ["--color-badge-neutral-soft-bg|--color-surface-mist"]],
  ["--color-badge-neutral-solid-fg|--color-bg-surface", 4.5, ["--color-badge-neutral-solid-bg|--color-text-secondary"]],
  ["--color-badge-neutral-outline-fg|--color-text-secondary", 4.5, ["--color-bg-surface"]],
  ["--color-badge-primary-outline-fg|--color-theme-primary", 4.5, ["--color-bg-surface"]],
  ["--color-badge-success-outline-fg|--color-state-success", 4.5, ["--color-bg-surface"]],
  ["--color-badge-danger-outline-fg|--color-state-error", 4.5, ["--color-bg-surface"]],
  ["--color-badge-info-outline-fg|--color-brand-link", 4.5, ["--color-bg-surface"]],
  // file tiles (AttachmentCard): the type label on the tile
  ["--color-file-fg|--color-bg-surface", 4.5, ["--color-file-other|--color-text-secondary", "--color-file-image|--color-text-secondary", "--color-file-spreadsheet|--color-success-strong", "--color-file-pdf|--color-danger-strong", "--color-file-document|--color-info-strong", "--color-file-html|--color-info-strong", "--color-file-presentation|--color-warning-strong"]],
  ["--color-badge-warning-solid-fg|--color-text-on-primary-inverse", 4.5, ["--color-badge-warning-solid-bg|--color-state-warning"]],
  ["--color-state-selected-text", 4.5, ["--color-bg-surface", "--color-selected-bg"]],
  ["--color-day-selected-fg", 4.5, ["--color-day-selected-bg"]],
  ["--color-page-current-fg", 4.5, ["--color-page-current-bg"]],
  ["--color-segment-selected-fg", 4.5, ["--color-segment-selected-bg"]],
  ["--color-text-on-primary", 4.5, ["--color-brand-primary", "--color-text-primary", "--color-state-success"]],
  // buttons: label on its fill in every state; link and outline labels also on the surfaces behind them
  ["--button-primary-default-text", 4.5, ["--button-primary-default-bg", "--button-primary-hover-bg", "--button-primary-active-bg"]],
  ["--button-secondary-text", 4.5, ["--button-secondary-bg", "--button-secondary-hover-bg", "--button-secondary-active-bg"]],
  ["--button-success-text", 4.5, ["--button-success-bg", "--button-success-hover-bg", "--button-success-active-bg"]],
  ["--button-danger-text", 4.5, ["--button-danger-bg", "--button-danger-hover-bg", "--button-danger-active-bg"]],
  ["--button-warning-text", 4.5, ["--button-warning-bg", "--button-warning-hover-bg", "--button-warning-active-bg"]],
  ["--button-soft-text", 4.5, ["--button-soft-bg", "--button-soft-hover-bg", "--button-soft-active-bg"]],
  ["--button-outline-primary-text", 4.5, [...SURFACES, "--color-selected-bg", "--button-outline-primary-hover-bg", "--button-outline-primary-active-bg"]],
  ["--button-outline-secondary-text", 4.5, [...SURFACES, "--button-outline-secondary-hover-bg", "--button-outline-secondary-active-bg"]],
  ["--button-link-color", 4.5, [...SURFACES, "--color-fill-muted"]],
  ["--button-link-hover-color", 4.5, [...SURFACES, "--color-fill-muted"]],
  // borders, icons, marks
  ["--color-warning-edge", 3, SURFACES],
  ["--color-control-checked-border", 3, ["--color-bg-surface", "--color-selected-bg"]],
  ["--color-control-hover-border", 3, ["--color-bg-surface", "--color-row-hover-bg"]],
  ["--color-selected-indicator", 3, ["--color-bg-surface"]],
  ["--color-tab-indicator", 3, ["--color-bg-surface"]],
  ["--color-icon-brand", 3, ["--color-bg-surface"]],
  ["--color-accent-line", 3, ["--color-bg-surface", "--color-border-subtle"]],
  ["--button-outline-primary-border", 3, ["--color-bg-surface", "--button-outline-primary-active-bg"]],
  ["--button-outline-secondary-border", 3, ["--color-bg-surface", "--button-outline-secondary-hover-bg", "--button-outline-secondary-active-bg"]],
  ["--color-focus-ring", 3, [...SURFACES, "--color-fill-muted", "--color-selected-bg"]],
  ["--button-primary-focus-ring", 3, SURFACES],
  ["--otp-box-border-color|--field-border-color|--color-border-interactive", 3, ["--color-bg-surface", "--field-bg|--color-bg-surface"]],
  ["--color-border-interactive", 3, ["--color-bg-surface"]],
  ["--field-error-border-color|--color-border-error", 3, ["--color-bg-surface", "--field-bg|--color-bg-surface"]],
  ["--field-focus-border-color|--color-focus-ring", 3, ["--color-bg-surface"]],
  ["--field-hover-border-color|--color-border-strong", 3, ["--color-bg-surface"]],
  ["--color-state-info", 3, SURFACES],
  ["--color-icon-secondary|--color-text-secondary", 3, ["--color-bg-surface"]],
  ["--switch-on-border-color|--switch-on-bg|--color-theme-primary", 3, ["--color-bg-surface"]],
  ["--app-shell-topbar-focus-ring", 3, ["--app-shell-topbar-bg"]],
  ["--app-sidebar-focus", 3, ["--app-sidebar-tone-0", "--app-sidebar-tone-1"]],
  ["--app-sidebar-nav-icon", 3, ["--app-sidebar-tone-0"]],
];

/** Flattens a resolved value (hex, rgba, color-mix) to a hex over an opaque colour. */
function paint(value: string, under: string): string {
  const hex = (v: string) =>
    v.replace(/rgba?\((\d+), ?(\d+), ?(\d+)(?:, ?([\d.]+))?\)/g, (_m, r, g, b, a = "1") => {
      const u = [1, 3, 5].map((i) => parseInt(under.slice(i, i + 2), 16));
      return "#" + [r, g, b].map((c, i) => Math.round(Number(c) * Number(a) + u[i] * (1 - Number(a))).toString(16).padStart(2, "0")).join("");
    });
  const out = evalMix(hex(value), under);
  expect(out, `cannot flatten "${value}"`).toMatch(/^#[0-9a-f]{6}$/i);
  return out;
}
const isHook = (v: string | undefined) => v === undefined || v === "initial" || v === "INVALID";

describe.each(THEMES)("contrast: %s", (id) => {
  const t = rootOf(id);
  const surface = t["--color-bg-surface"];
  const value = (names: string) => t[names.split("|").find((n) => !isHook(t[n]) && t[n] !== "transparent") ?? names]; // a transparent edge leaves the fill to show the shape
  const ratio = (fg: string, bg: string) => {
    const b = paint(value(bg), surface);
    return contrast(paint(value(fg), b), b);
  };

  it.each(PAIRS)("%s ≥ %s:1", (fg, min, bgs) => {
    const ratios = bgs.map((bg) => ({ bg, r: ratio(fg, bg) }));
    const low = ratios.filter(({ r }) => r < min).map(({ bg, r }) => `${bg} ${r.toFixed(2)}`);
    if (EXCEPTIONS[`${id} ${fg}`]) expect(low, "passes now: remove it from EXCEPTIONS").not.toEqual([]);
    else expect(low).toEqual([]);
  });

  it("warning badge ≥ 4.5:1 on its soft fill and as an outline", () => {
    const text = (hook: string) => (isHook(t[hook]) ? `color-mix(in srgb, ${t["--color-state-warning"]} 55%, ${t["--color-text-on-primary-inverse"]})` : t[hook]);
    const soft = paint(value("--color-badge-warning-soft-bg|--color-accent-amber-10"), surface);
    expect(contrast(paint(text("--color-badge-warning-soft-fg"), soft), soft), "soft").toBeGreaterThanOrEqual(4.5);
    expect(contrast(paint(text("--color-badge-warning-outline-fg"), surface), surface), "outline").toBeGreaterThanOrEqual(4.5);
  });

  it("code text ≥ 4.5:1 on the always-dark code panel", () => {
    expect(contrast(isHook(t["--color-code-fg"]) ? "#f5f5f5" : t["--color-code-fg"], t["--color-noir-100"])).toBeGreaterThanOrEqual(4.5);
  });

  it("selected segment: its edge, where a theme draws one, ≥ 3:1", () => {
    if (t["--color-segment-selected-border"] === "transparent") return; // the fill and label colour show it
    expect(ratio("--color-segment-selected-border", "--color-bg-surface")).toBeGreaterThanOrEqual(3);
  });

  it("field border ≥ 3:1 on its own fill and on the surface", () => {
    const border = isHook(t["--field-border-color"]) ? "--color-border-default" : "--field-border-color";
    const fill = isHook(t["--field-bg"]) ? "--color-bg-surface" : "--field-bg";
    for (const bg of [fill, "--color-bg-surface"]) expect(ratio(border, bg), `${border} on ${bg}`).toBeGreaterThanOrEqual(3);
  });

  it("checkbox, radio and switch edge ≥ 3:1 on the surface", () => {
    for (const hook of ["--color-control-border", "--switch-off-border-color"]) {
      expect(ratio(isHook(t[hook]) ? "--color-border-default" : hook, "--color-bg-surface"), hook).toBeGreaterThanOrEqual(3);
    }
    if (!isHook(t["--switch-on-thumb"])) {
      expect(ratio("--switch-on-thumb", "--color-theme-primary")).toBeGreaterThanOrEqual(3);
    }
  });

  it("sortable table header text ≥ 4.5:1 on its hover fill", () => {
    const own = t["--color-header-hover-bg"];
    const bg = isHook(own) ? `color-mix(in srgb, ${t["--color-text-primary"]} 6%, ${t["--color-bg-secondary"]})` : own;
    expect(contrast(t["--color-text-secondary"], paint(bg, surface))).toBeGreaterThanOrEqual(4.5);
  });

  it("calendar arrow and selected year ≥ 4.5:1 on the accent tint", () => {
    for (const mix of [12, 18]) {
      const tint = paint(`color-mix(in srgb, ${t["--color-day-selected-bg"]} ${mix}%, ${surface})`, surface);
      expect(contrast(t["--color-day-accent-fg"], tint), `${mix}%`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("row action in the sidebar ≥ 3:1 on the rail and on its hover fill", () => {
    const rail = t["--app-sidebar-tone-0"];
    const fg = isHook(t["--app-sidebar-row-action-fg"]) ? t["--color-text-primary"] : t["--app-sidebar-row-action-fg"];
    const hover = isHook(t["--app-sidebar-row-action-hover-bg"]) ? t["--color-theme-surface-hover"] : t["--app-sidebar-row-action-hover-bg"];
    expect(contrast(fg, rail)).toBeGreaterThanOrEqual(3);
    expect(contrast(fg, paint(hover, rail))).toBeGreaterThanOrEqual(3);
  });

  it("sidebar and top bar text ≥ 4.5:1 on hovered and active items, icons ≥ 3:1", () => {
    const over = (bg: string, base: string) => paint(value(bg), paint(t[base], surface));
    const check = (fg: string, bg: string, base: string, min: number) => expect(contrast(paint(value(fg), over(bg, base)), over(bg, base)), `${fg} on ${bg}`).toBeGreaterThanOrEqual(min);
    for (const bg of ["--app-sidebar-hover", "--app-sidebar-active-bg"]) {
      check("--app-sidebar-fg", bg, "--app-sidebar-tone-0", 4.5);
      check("--app-sidebar-nav-icon-active|--app-sidebar-fg", bg, "--app-sidebar-tone-0", 3);
    }
    check("--app-sidebar-utility-icon|--app-sidebar-fg-muted", "--app-sidebar-hover", "--app-sidebar-tone-0", 3);
    for (const bg of ["--app-shell-topbar-hover", "--app-shell-topbar-active-bg", "--app-shell-topbar-bg-elevated"]) check("--app-shell-topbar-text", bg, "--app-shell-topbar-bg", 4.5);
  });

  it("muted text on always-dark panels ≥ 4.5:1 (dark top bar, CodeBlock)", () => {
    for (const fallback of ["--color-noir-20", "--color-noir-40"]) expect(ratio(`--on-dark-text-muted|${fallback}`, "--color-noir-100"), fallback).toBeGreaterThanOrEqual(4.5);
  });

  it("filled buttons with their own border: border ≥ 3:1 on rest, hover and pressed fills", () => {
    if (isHook(t["--button-secondary-border-color"]) || id.startsWith("atlas")) return; // no border / drawn from Figma: the label identifies the button
    expect(ratio("--button-secondary-border-color", "--button-secondary-bg")).toBeGreaterThanOrEqual(3);
    expect(ratio("--button-secondary-hover-border-color", "--button-secondary-hover-bg")).toBeGreaterThanOrEqual(3);
    expect(ratio("--button-secondary-active-border-color", "--button-secondary-active-bg")).toBeGreaterThanOrEqual(3);
  });

  it("chart series ≥ 3:1 on the surface; inside labels ≥ 4.5:1 on every series", () => {
    for (let i = 1; i <= 8; i++) {
      expect(ratio(`--color-chart-${i}`, "--color-bg-surface"), `series ${i}`).toBeGreaterThanOrEqual(3);
      expect(ratio("--color-text-on-primary", `--color-chart-${i}`), `label on series ${i}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("all eight chart series are different colours", () => {
    const alike: string[] = [];
    for (let i = 1; i <= 8; i++) for (let j = i + 1; j <= 8; j++) {
      if (colorDifference(t[`--color-chart-${i}`], t[`--color-chart-${j}`]) < 10) alike.push(`${i} and ${j}`);
    }
    expect(alike).toEqual(CHART_ALIKE[id] ?? []);
  });

  it("neighbouring chart series stay apart with red and green weakness", () => {
    const weak: string[] = [];
    // 1 and 3 touch in a pie of three
    for (const [i, j] of [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [1, 3]]) {
      const [a, b] = [t[`--color-chart-${i}`], t[`--color-chart-${j}`]];
      for (const kind of ["protan", "deutan"] as const) {
        if (colorDifference(colorBlind(a, kind), colorBlind(b, kind)) < 12) weak.push(`${i} and ${j} ${kind}`);
      }
    }
    expect(weak).toEqual(CHART_WEAK[id] ?? []);
  });

  it("waterfall total differs from increase and decrease", () => {
    for (const other of ["--color-state-success", "--color-state-error"]) {
      expect(colorDifference(t["--color-chart-total"], t[other]), other).toBeGreaterThanOrEqual(10);
    }
    expect(ratio("--color-chart-total", "--color-bg-surface")).toBeGreaterThanOrEqual(3);
  });

  it("placeholder ≥ 4.5:1 on the field fill", () => {
    const fg = isHook(t["--field-placeholder-fg"]) ? "--color-text-tertiary" : "--field-placeholder-fg";
    expect(ratio(fg, isHook(t["--field-bg"]) ? "--color-bg-surface" : "--field-bg")).toBeGreaterThanOrEqual(4.5);
  });

  it("destructive menu item ≥ 4.5:1 on its hover tint", () => {
    const fg = isHook(t["--menu-danger-fg"]) ? "--color-state-error" : "--menu-danger-fg";
    const bg = isHook(t["--menu-danger-hover-bg"]) ? `color-mix(in srgb, ${t["--color-state-error"]} 8%, ${t["--color-bg-elevated"]})` : t["--menu-danger-hover-bg"];
    const b = paint(bg, surface);
    expect(contrast(t[fg], b)).toBeGreaterThanOrEqual(4.5);
  });

  it("brand icon ≥ 3:1 on its own 12% accent tint (IconBox)", () => {
    const tint = paint(`color-mix(in srgb, ${t["--color-theme-primary"]} 12%, ${surface})`, surface);
    expect(contrast(t["--color-icon-brand"], tint)).toBeGreaterThanOrEqual(3);
  });

  it("count badge ≥ 4.5:1", () => {
    const bg = isHook(t["--color-badge-bg"]) ? "--color-state-error" : "--color-badge-bg";
    expect(ratio("--color-badge-fg", bg)).toBeGreaterThanOrEqual(4.5);
  });

  it("focus ring on always-dark panels ≥ 3:1", () => {
    const ring = isHook(t["--on-dark-focus-ring"]) ? "--color-focus-ring" : "--on-dark-focus-ring";
    expect(ratio(ring, "--color-noir-100")).toBeGreaterThanOrEqual(3);
  });
});

describe("contrast rules that live in component CSS", () => {
  const read = (p: string) => readFileSync(join(__dirname, "../components", p), "utf8");
  it("Clear and Show value in Input ring on keyboard focus", () => {
    expect(read("atoms/ucs-field.css")).toMatch(/\.ucs-field-affix-button:focus-visible \{\s*outline: 2px solid var\(--color-focus-ring\);/);
  });
  it("no component resets a control inline: an inline `all` removes the focus outline for good", () => {
    const files = readdirSync(join(__dirname, "../components"), { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx") && !/\.(stories|test)\./.test(f));
    expect(files.length).toBeGreaterThan(50);
    expect(files.filter((f) => /\ball: *["'`](unset|initial|revert)/.test(read(f)))).toEqual([]);
  });
  it("placeholder colour is set for every theme", () => {
    expect(read("atoms/ucs-field.css")).toContain("color: var(--field-placeholder-fg, var(--color-text-tertiary));");
  });
  it("a coloured table header keeps a dark fill on hover and rings itself in its text colour", () => {
    const table = read("molecules/Table/Table.css");
    for (const v of ["dark", "primary"]) expect(table).toContain(`.table-thead-theme-${v} .table-sortable:hover {`);
    expect(table).toMatch(/:is\(\.table-thead-theme-dark, \.table-thead-theme-primary\) \.table-sortable:focus-visible \{\s*outline-color: currentColor;/);
    expect(table).not.toMatch(/\.table-sort-icon \{[^}]*opacity/);
  });
  it('AppTopbar theme="dark" colours its title and outline actions from the bar, not from the page', () => {
    const bar = read("molecules/AppTopbar/AppTopbar.css");
    expect(bar).toMatch(/\.app-topbar__title \{[^}]*color: var\(--app-topbar-text,/);
    expect(bar).toContain("--button-outline-primary-text: var(--app-topbar-text);");
  });
  it("Calendar focus ring is opaque", () => {
    expect(read("molecules/Calendar/Calendar.config.ts")).toContain('focusRing: "var(--color-focus-ring)"');
  });
  it("tokens.css keeps the readable success and error values", () => {
    expect(css).not.toMatch(/--color-state-(success|error): #(28a745|dc3545|039855|d92d20);/);
  });
});

describe("leftovers", () => {
  const read = (p: string) => readFileSync(join(__dirname, "../components", p), "utf8");
  it("FeedbackStates headings and paragraphs carry no browser margin", () => {
    expect(read("molecules/FeedbackStates/FeedbackStates.css")).toMatch(/\.ds-feedback-shell > :is\(h1[^)]*p\)[^{]*\{\s*margin: 0;/);
  });
  it('Table theme="dark": stripe and hover leave selected rows alone', () => {
    expect(read("molecules/Table/Table.css").match(/:where\(:not\(\.table-row-selected\)\) td \{/g)?.length).toBeGreaterThanOrEqual(2);
  });
  it("second row of a grouped header reserves no check mark space", () => {
    expect(read("molecules/Table/Table.css")).toMatch(/:has\(> :first-child\[rowspan\][^{]*\{\s*--ucs-cell-check-space: initial;/);
  });
});
