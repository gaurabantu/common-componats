/**
 * Guard: the Atlas themes (atlas-light from Figma "Atlas Design System, Light v0.1", atlas-dark from
 * docs/design-system/ATLAS_DARK_DRAFT.md). Exact design values, light/dark parity, neutral rows, and the
 * theme hooks staying unset for every other theme. State / contrast / leakage rules shared by all themes
 * are in interactionStates.test.ts.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseTokenBlocks } from "../portal/tokens/parseTokens";

const read = (p: string) => readFileSync(join(__dirname, p), "utf8");
const css = read("tokens.css");
const blocks = parseTokenBlocks(css);

/** Declarations of the blocks that name the theme (later wins); base = the classic `[data-theme]` blocks. */
function declared(theme: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  for (const b of blocks) {
    const hit = theme ? b.themes.includes(theme) : b.themes.length === 0 || b.themes.includes("blue");
    if (hit) for (const t of b.tokens) out[t.name] = t.value;
  }
  return out;
}
const base = declared(null);
const light = declared("atlas-light");
const dark = declared("atlas-dark");
const others = ["blue", "dark", "green", "mist", "custom", "blue-mist", "green-mist", "infinia-light", "infinia-dark"];

function resolve(theme: Record<string, string>, name: string): string {
  let v = theme[name] ?? base[name] ?? "";
  for (let i = 0; i < 10 && /^var\(--[\w-]+\)$/.test(v); i++) {
    const ref = v.slice(4, -1);
    v = theme[ref] ?? base[ref] ?? "";
  }
  return v;
}
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(bl);
  };
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

describe("design values", () => {
  it.each([
    // token, atlas-light (Figma), atlas-dark (approved palette)
    ["--color-bg-page", "#fcfcfa", "#100d0a"],
    ["--color-bg-surface", "#fcfcfa", "#1c1714"],
    ["--color-bg-sidebar", "#f6f6f4", "#1c1714"],
    ["--color-text-primary", "#100d0a", "#fcfcfa"],
    ["--color-text-secondary", "#656360", "#a7a4a1"],
    ["--color-border-subtle", "#e5e4e3", "#3c3733"],
    ["--color-border-default", "#d6d6d4", "#504c49"],
    ["--color-border-strong", "#c0bdba", "#656360"],
    ["--color-focus-ring", "#414ca5", "#919cf5"],
    ["--button-primary-default-bg", "#414ca5", "#5560b9"],
    ["--button-primary-hover-bg", "#2d3891", "#414ca5"],
    ["--button-primary-active-bg", "#2d3891", "#414ca5"],
    ["--button-primary-border-color", "#7d88e1", "#7d88e1"],
    ["--button-primary-default-text", "#fcfcfa", "#fcfcfa"],
    ["--button-danger-bg", "#91312f", "#b9423f"],
    ["--button-danger-hover-bg", "#692422", "#91312f"],
    ["--field-bg", "#f6f6f4", "#2a2522"],
    ["--field-border-color", "#8f8c88", "#7b756e"],
    ["--color-bg-raised", "#ffffff", "#1c1714"],
    ["--color-bg-changed", "#efede9", "#2a2522"],
    ["--field-hover-bg", "#f0efed", "#3c3733"],
    ["--field-error-border-color", "#b9423f", "#ee716b"],
    ["--color-control-border", "#8f8c88", "#8f8c88"],
    ["--switch-off-bg", "#8f8c88", "#8f8c88"],
    ["--tooltip-bg", "#2a2522", "#3c3733"],
    ["--toast-bg", "#2a2522", "#3c3733"],
    ["--color-danger-strong", "#91312f", "#fc928a"],
    ["--color-success-strong", "#066928", "#77cb84"],
    ["--color-warning-strong", "#734f04", "#e1a948"],
    ["--color-state-error", "#b9423f", "#ee716b"],
    ["--color-state-success", "#0a8736", "#4cb663"],
    ["--color-state-warning", "#936608", "#cc900f"],
    ["--color-danger-fill", "#fff3f1", "#3f1d1a"],
    ["--color-success-fill", "#edfaee", "#132f18"],
    ["--color-warning-fill", "#fdf4e7", "#35260c"],
    ["--color-bg-brand-subtle", "#eef0fa", "#24264c"],
  ])("%s = %s (light) / %s (dark)", (token, l, d) => {
    expect(resolve(light, token)).toBe(l);
    expect(resolve(dark, token)).toBe(d);
  });

  it.each([
    ["--button-height-md", "2.25rem"],
    ["--button-height-lg", "2.75rem"],
    ["--button-height-sm", "1.75rem"],
    ["--button-radius", "12px"],
    ["--button-radius-sm", "8px"],
    ["--field-radius", "12px"],
    ["--menu-radius", "12px"],
    ["--menu-item-height", "2.375rem"],
    ["--modal-radius", "16px"],
    ["--card-radius", "16px"],
    ["--card-inset", "12px"],
    ["--badge-radius", "6px"],
    ["--alert-radius", "10px"],
    ["--app-sidebar-width", "260px"],
    ["--scale-press", "0.97"],
    ["--font-family-title", "'Space Grotesk', var(--font-family)"],
    ["--text-h1-size", "1.75rem"],
    ["--text-body-size", "0.875rem"],
  ])("both modes share %s = %s", (token, value) => {
    expect(light[token]).toBe(value);
    expect(dark[token]).toBe(value);
  });

  it("light and dark define exactly the same tokens", () => {
    expect(Object.keys(dark).sort()).toEqual(Object.keys(light).sort());
  });

  it("loads Space Grotesk Medium", () => {
    expect(css).toMatch(/@import url\([^)]*Space\+Grotesk:wght@500/);
  });
});

describe("List row, Nav item, Tab (brief 18 addendum)", () => {
  const cases = [
    ["atlas-light", light, "#f0efed", "#e5e4e3", "#504c49"],
    ["atlas-dark", dark, "#2a2522", "#3c3733", "#d6d6d4"],
  ] as const;

  it.each(cases)("%s: every neutral row, option, menu item and nav item uses the neutral hover / selected fill", (_id, t, hover, selected) => {
    for (const k of ["--color-interactive-row-hover", "--color-row-hover-bg", "--color-grid-row-hover-bg", "--color-option-hover-bg", "--color-option-active-bg", "--color-theme-surface-hover", "--app-sidebar-hover"]) {
      expect(resolve(t, k), k).toBe(hover);
    }
    for (const k of ["--color-selected-bg", "--color-option-selected-bg", "--app-sidebar-active-bg", "--tab-active-bg"]) {
      expect(resolve(t, k), k).toBe(selected);
    }
  });

  it.each(cases)("%s: list row radius 12, no accent bar", (_id, t) => {
    expect(t["--list-row-radius"]).toBe("12px");
    expect(t["--row-selected-edge"]).toBe("none");
  });

  it("List and Table draw the selected edge through the hook and keep the 3px bar elsewhere", () => {
    const list = read("../components/molecules/List/List.css");
    const table = read("../components/molecules/Table/Table.css");
    expect(list).toContain("box-shadow: var(--row-selected-edge, inset 3px 0 0 var(--color-selected-indicator, var(--color-text-primary)));");
    expect(table).toContain("box-shadow: var(--row-selected-edge, inset 3px 0 0 var(--color-selected-indicator, var(--color-border-selected)));");
    expect(list).toContain("border-radius: var(--list-row-radius, var(--radius-lg));");
  });

  it.each(cases)("%s: nav icon is one colour in every state, no border on the active row", (_id, t, _h, _s, icon) => {
    expect(t["--app-sidebar-nav-icon"]).toBe(icon);
    expect(t["--app-sidebar-nav-icon-active"]).toBe(icon);
    expect(t["--app-sidebar-active-tint"]).toBe("transparent");
    expect(t["--app-sidebar-radius-item"]).toBe("8px");
  });

  it.each(cases)("%s: tab label is ink when selected, underline is brand", (id, t) => {
    expect(resolve(t, "--tab-active-fg")).toBe(resolve(t, "--color-text-primary"));
    expect(resolve(t, "--color-tab-indicator")).toBe(id === "atlas-light" ? "#414ca5" : "#919cf5");
    expect(read("../components/molecules/Tabs/Tabs.css")).toContain("--tabs-text-active: var(--tab-active-fg, var(--color-selected-text, var(--tabs-indicator-color)));");
  });
});

describe("contrast of the Atlas-only pairs (WCAG 2.2 AA)", () => {
  const themes = [["atlas-light", light], ["atlas-dark", dark]] as const;
  const text: Array<[string, string]> = [
    ["--color-text-tertiary", "--color-bg-page"],
    ["--color-text-tertiary", "--color-bg-surface"],
    ["--color-text-tertiary", "--color-fill-muted"],
    ["--color-text-tertiary", "--color-state-hover-bg"],
    ["--button-primary-default-text", "--button-primary-hover-bg"],
    ["--button-danger-text", "--button-danger-bg"],
    ["--button-danger-text", "--button-danger-hover-bg"],
    ["--button-success-text", "--button-success-bg"],
    ["--button-warning-text", "--button-warning-bg"],
    ["--button-outline-primary-text", "--button-outline-primary-hover-bg"],
    ["--button-outline-primary-text", "--button-outline-primary-active-bg"],
    ["--button-soft-text", "--button-soft-active-bg"],
    ["--button-link-hover-color", "--color-bg-surface"],
    ["--on-dark-text-muted", "--color-noir-100"],
    ["--on-dark-text-muted", "--color-noir-80"],
    ["--on-dark-text-muted", "--on-dark-field-bg"],
    ["--on-dark-text-muted", "--on-dark-field-hover-bg"],
    ["--color-on-noir", "--on-dark-field-hover-bg"],
    ["--color-badge-neutral-soft-fg", "--row-chip-bg"],
    ["--color-success-strong", "--row-chip-bg"],
    ["--color-warning-strong", "--row-chip-bg"],
    ["--color-danger-strong", "--row-chip-bg"],
    ["--button-soft-text", "--row-chip-active-bg"],
    ["--color-text-primary", "--color-bg-changed"],
    ["--color-text-secondary", "--color-bg-changed"],
    ["--color-text-secondary", "--color-bg-raised"],
    ["--field-placeholder-fg", "--field-bg"],
    ["--field-placeholder-fg", "--field-focus-bg"],
    ["--tooltip-fg", "--tooltip-bg"],
    ["--toast-fg", "--toast-bg"],
    ["--toast-action-fg", "--toast-action-active-bg"],
    ["--menu-danger-fg", "--menu-danger-hover-bg"],
    ["--color-theme-text", "--color-theme-primary"],
    ["--color-theme-text", "--color-theme-active"],
    ["--color-theme-primary", "--color-bg-surface"],
    ["--color-text-on-primary", "--color-brand-primary"],
    ["--color-text-on-primary", "--color-state-success"],
    ["--color-text-on-primary", "--color-text-primary"],
    ["--color-state-error", "--color-bg-surface"],
    ["--app-sidebar-fg-muted", "--app-sidebar-active-bg"],
  ];
  const nonText: Array<[string, string]> = [
    ["--color-control-border", "--color-bg-surface"],
    ["--switch-off-bg", "--color-bg-surface"],
    ["--switch-thumb", "--switch-off-bg"],
    ["--switch-on-bg", "--color-bg-surface"],
    ["--field-border-color", "--field-bg"],
    ["--field-border-color", "--color-bg-page"],
    ["--field-border-color", "--color-bg-surface"],
    ["--field-border-color", "--color-bg-raised"],
    ["--field-hover-border-color", "--field-hover-bg"],
    ["--on-dark-field-border-color", "--on-dark-field-bg"],
    ["--on-dark-field-hover-border-color", "--on-dark-field-hover-bg"],
    ["--on-dark-focus-ring", "--color-noir-100"],
    ["--on-dark-focus-ring", "--on-dark-field-hover-bg"],
    ["--field-focus-border-color", "--field-focus-bg"],
    ["--field-error-border-color", "--field-bg"],
    ["--button-outline-secondary-border", "--color-bg-surface"],
    ["--color-tab-indicator", "--color-bg-surface"],
    ["--toast-action-border", "--toast-bg"],
    ["--toast-focus-ring", "--toast-bg"],
    ["--toast-danger-icon", "--toast-bg"],
    ["--toast-success-icon", "--toast-bg"],
    ["--alert-warning-border-color", "--color-bg-surface"],
    ["--app-sidebar-nav-icon", "--app-sidebar-active-bg"],
  ];
  it.each(themes.flatMap(([id, t]) => text.map(([f, b]) => [id, f, b, t] as const)))("%s: %s on %s ≥ 4.5:1", (_id, f, b, t) => {
    expect(contrast(resolve(t, f), resolve(t, b))).toBeGreaterThanOrEqual(4.5);
  });
  it.each(themes.flatMap(([id, t]) => nonText.map(([f, b]) => [id, f, b, t] as const)))("%s: %s on %s ≥ 3:1", (_id, f, b, t) => {
    expect(contrast(resolve(t, f), resolve(t, b))).toBeGreaterThanOrEqual(3);
  });
});

/** Contents of the first rule in `source` whose selector list contains `selector`. */
const rule = (source: string, selector: string) => {
  const i = source.indexOf(selector);
  expect(i, selector).toBeGreaterThanOrEqual(0);
  return source.slice(source.indexOf("{", i) + 1, source.indexOf("}", i));
};

describe("review fixes (VERDICT-atlas-light, iteration 1)", () => {
  const topbar = read("../components/molecules/AppTopbar/AppTopbar.css");

  it("P1-1: the search in a dark top bar takes every field colour from the on-dark hooks", () => {
    const body = rule(topbar, ".app-topbar--dark .app-topbar__search");
    for (const k of ["--field-bg", "--field-hover-bg", "--field-focus-bg", "--field-disabled-bg", "--field-hover-border-color", "--field-focus-border-color", "--field-disabled-fg", "--shadow-field-focus"]) {
      // no fallback: with the hook unset the property is invalid and the field uses --color-bg-surface
      expect(body, k).toMatch(new RegExp(`${k}: var\\(--on-dark-[\\w-]+\\);`));
    }
    // border and placeholder need a value in every theme, so they go through the bar and keep a fallback
    const bar = rule(topbar, ".app-topbar--dark {");
    expect(bar).toContain("--app-topbar-search-border: var(--on-dark-field-border-color, ");
    expect(bar).toContain("--app-topbar-search-placeholder: var(--app-topbar-text-muted);");
    for (const t of [light, dark]) {
      for (const bg of ["--on-dark-field-bg", "--on-dark-field-hover-bg"]) {
        expect(contrast(resolve(t, "--color-on-noir"), resolve(t, bg))).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("P1-2: muted text on always-dark panels has its own hook", () => {
    expect(rule(topbar, ".app-topbar--dark {")).toContain("--app-topbar-text-muted: var(--on-dark-text-muted, var(--color-noir-20));");
    expect(read("../components/molecules/CodeBlock/CodeBlock.css")).toContain("--code-muted: var(--on-dark-text-muted, var(--color-noir-40));");
  });

  it("P1-3: global hook rules never fall back to `none` (it would erase a host's @layer style)", () => {
    const field = read("../components/atoms/ucs-field.css");
    expect(css + field).not.toMatch(/(?:box-shadow|scale):\s*var\(--[\w-]+,\s*none\)/);
    expect(css).toContain("box-shadow: var(--shadow-focus-halo, revert-layer);");
    expect(css).toContain("scale: var(--scale-press, revert-layer);");
    expect(css).not.toMatch(/scale:\s*none/);
    expect(field.match(/, revert-layer\);/g)?.length).toBeGreaterThanOrEqual(2);
  });

  it("P2-1 / C4: a selected row keeps its fill on hover in Atlas; other themes keep theirs", () => {
    for (const t of [light, dark]) expect(resolve(t, "--row-selected-hover-bg")).toBe(resolve(t, "--color-selected-bg"));
    expect(read("../components/molecules/List/List.css")).toMatch(
      /\.ds-list-item\[data-selected="true"\]:hover \{\s*background: var\(--row-selected-hover-bg, var\(--color-interactive-row-hover\)\);/,
    );
    expect(read("../components/molecules/Table/Table.css").match(/var\(--row-selected-hover-bg, color-mix/g)).toHaveLength(2);
  });

  it("C2 / C3: soft button and tag differ from the hovered row, and the button's hover from the selected row", () => {
    for (const t of [light, dark]) {
      expect(resolve(t, "--row-chip-bg")).not.toBe(resolve(t, "--color-interactive-row-hover"));
      expect(resolve(t, "--row-chip-hover-bg")).not.toBe(resolve(t, "--color-selected-bg"));
      expect(resolve(t, "--button-soft-bg")).not.toBe(resolve(t, "--color-selected-bg"));
    }
  });

  it("B11: no hover fill on a line tab", () => {
    for (const t of [light, dark]) expect(t["--tab-hover-bg"]).toBe("transparent");
  });
});

describe("selected cues (user decision on D2)", () => {
  const list = read("../components/molecules/List/List.css");
  const card = read("../components/molecules/Card/index.tsx");

  it("List row: brand check, 3:1 or better on the selected fill, also while hovered", () => {
    for (const [t, colour] of [[light, "#414ca5"], [dark, "#afbaff"]] as const) {
      expect(t["--row-check-content"]).toBe('""');
      expect(resolve(t, "--color-state-selected-text")).toBe(colour);
      for (const bg of ["--color-selected-bg", "--row-selected-hover-bg"]) {
        expect(contrast(colour, resolve(t, bg)), bg).toBeGreaterThanOrEqual(3);
      }
    }
    expect(list).toContain("content: var(--row-check-content, none);");
    expect(list).toContain("padding-inline-end: calc(var(--list-row-pad-x) + var(--row-check-space, 0px));");
    // narrow screens: the indented trailing area stays clear of the mark; hook off = 100%, as before
    expect(list).toContain("max-width: calc(100% - min(var(--row-check-space, 0px) * 2, var(--space-2) + 36px));");
    // the space must not outrank a class the app puts on the row
    expect(list).toContain(':where(.ds-list:has(> .ds-list-item[data-selectable="true"])) > .ds-list-item {');
    // the prop writes the same hooks, on the list itself
    expect(rule(list, '.ds-list[data-selection-indicator="none"]').match(/--row-check-\w+: initial;/g)).toHaveLength(3);
    expect(rule(list, '.ds-list[data-selection-indicator="check"]').match(/--row-check-\w+:/g)).toHaveLength(3);
  });

  it("Table row: same hooks as List, without raising the weight of the cell padding or position", () => {
    const table = read("../components/molecules/Table/Table.css");
    for (const k of ["content", "space", "position"]) expect(rule(table, ".table-ui,\n.table-base {")).toContain(`--ucs-table-check-${k}: var(--row-check-${k});`);
    expect(table).toContain("content: var(--ucs-table-check-content, none);");
    expect(table).toContain("position: var(--ucs-table-check-position, revert-layer);");
    // every rule that sets the cell padding also adds the space, 0 when the hook is unset
    expect(table.match(/padding-inline-start: calc\([^;]+ \+ var\(--ucs-cell-check-space, 0px\)\);/g)).toHaveLength(8);
    // a checkbox or radio in the row turns the theme's mark off; the prop comes later and weighs more
    expect(table.indexOf('.table-ui:where(:has(')).toBeGreaterThan(table.indexOf(".table-ui,\n.table-base {"));
    expect(table).toContain(':is(.table-ui, .table-base)[data-selection-indicator="check"] {');
  });

  it("Card in forced colours: a focused selected card keeps its selected line", () => {
    const css = read("../components/molecules/Card/Card.css");
    const forced = css.slice(css.indexOf("@media (forced-colors: active)"));
    expect(rule(forced, '[data-card-selected="true"]:focus-visible')).toContain("outline: 6px double Highlight;");
    expect(css.indexOf('[data-card-interactive="true"]:focus-visible')).toBeLessThan(css.indexOf('[data-card-selected="true"]:focus-visible'));
  });

  it("Card: 1px brand border, 3:1 or better inside and outside; other themes keep the 2px ink outline", () => {
    for (const [t, colour] of [[light, "#414ca5"], [dark, "#919cf5"]] as const) {
      expect(t["--card-selected-border-color"]).toBe(colour);
      expect(t["--card-selected-shadow"]).toBe("none");
      for (const bg of ["--card-selected-bg", "--color-bg-page", "--color-bg-surface"]) {
        expect(contrast(colour, resolve(t, bg)), bg).toBeGreaterThanOrEqual(3);
      }
    }
    expect(card).toContain('"1px solid var(--card-selected-border-color, var(--color-text-primary))"');
    expect(card).toContain('"1px solid var(--card-selected-border-color, transparent)"');
    expect(card).toContain("var(--card-selected-shadow, inset 0 0 0 1px var(--card-selected-border-color, var(--color-text-primary)))");
  });
});

describe("role tokens shared by every theme", () => {
  const all = [["blue", base], ...[...others.filter((o) => o !== "blue"), "atlas-light", "atlas-dark"].map((o) => [o, declared(o)])] as Array<[string, Record<string, string>]>;
  const avatars = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `--color-avatar-${n}`);
  const files = ["spreadsheet", "pdf", "document", "presentation", "html", "image", "other"].map((n) => `--color-file-${n}`);

  it.each(all)("%s: white label is 4.5:1 or better on every avatar and file colour", (_id, t) => {
    for (const k of avatars) expect(contrast(resolve(t, "--color-on-avatar"), resolve(t, k)), k).toBeGreaterThanOrEqual(4.5);
    for (const k of files) expect(contrast(resolve(t, "--color-file-fg"), resolve(t, k)), k).toBeGreaterThanOrEqual(4.5);
    expect(new Set(avatars.map((k) => resolve(t, k))).size).toBe(8);
  });

  it("raised and changed surfaces default to existing roles", () => {
    expect(base["--color-bg-raised"]).toBe("var(--color-bg-surface)");
    expect(base["--color-bg-changed"]).toBe("var(--color-fill-muted)");
  });
});

describe("theme hooks", () => {
  const INFINIA_HOOKS = ["--on-dark-focus-ring", "--field-border-color", "--color-control-border", "--switch-off-border-color"];
  const CONTRAST_HOOKS: Record<string, string[] | undefined> = {
    green: ["--on-dark-focus-ring"],
    "infinia-light": INFINIA_HOOKS,
    "infinia-dark": INFINIA_HOOKS,
  };
  const start = css.indexOf("* THEME HOOKS");
  const end = css.indexOf("/* Infinia-only role tokens", start);
  const hooks = [...css.slice(start, end).matchAll(/^\s*(--[\w-]+): initial;/gm)].map((m) => m[1]);

  it("are all unset in the base palette and in every non-Atlas theme", () => {
    expect(hooks.length).toBeGreaterThan(80);
    for (const h of hooks) expect(base[h], h).toBe("initial");
    for (const id of others.filter((t) => t !== "blue")) {
      const d = declared(id);
      // Contrast fixes (contrast.test.ts): focus ring for always-dark panels, and field / control edges that
      // Infinia needs darker (light) or lighter (dark) than its card border.
      const allowed = hooks.filter((h) => CONTRAST_HOOKS[id]?.includes(h));
      expect(hooks.filter((h) => h in d), id).toEqual(allowed);
    }
  });

  it("are all set by both Atlas themes", () => {
    expect(hooks.filter((h) => !(h in light) || !(h in dark))).toEqual([]);
  });

  it("are all read by a component with a fallback (no dead hook)", () => {
    const dir = join(__dirname, "../components");
    const files = (readdirSync(dir, { recursive: true }) as string[]).filter((f) => /\.(css|tsx?)$/.test(f) && !/\.(test|stories)\./.test(f));
    const source = css + files.map((f) => readFileSync(join(dir, f), "utf8")).join("\n");
    expect(hooks.filter((h) => !new RegExp(`(var\\(\\s*|")${h}(\\s*[,)]|")`).test(source))).toEqual([]);
  });
});
