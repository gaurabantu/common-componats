/** Guard: scripts/export-figma-tokens.mjs `native/` files hold only what Figma's own variables import accepts. */
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const ROOT = resolve(__dirname, "../..");
type Token = { $type: string; $value: unknown };
type Tree = Record<string, Record<string, Token>>;
let out: string;
const load = (file: string) => {
  const { $description: _d, ...tree } = JSON.parse(readFileSync(join(out, file), "utf8"));
  return tree as Tree;
};

beforeAll(() => {
  out = mkdtempSync(join(tmpdir(), "figma-export-"));
  execFileSync(process.execPath, [join(ROOT, "scripts/export-figma-tokens.mjs"), "--out", out]);
});
afterAll(() => rmSync(out, { recursive: true, force: true }));

describe.each(["infinia-light", "infinia-dark", "atlas-light", "atlas-dark"])("native/%s.tokens.json", (theme) => {
  it("every token has a type and a px / s / sRGB value, or an alias to a token of the same type", () => {
    const tree = load(`native/${theme}.tokens.json`);
    const tokens = Object.entries(tree).flatMap(([g, ts]) => Object.entries(ts).map(([k, t]) => [`${g}.${k}`, t] as const));
    expect(tokens.length).toBeGreaterThan(300);
    for (const [name, t] of tokens) {
      const alias = typeof t.$value === "string" && /^\{([\w-]+)\.([\w.-]+)\}$/.exec(t.$value);
      if (alias) {
        expect(tree[alias[1]]?.[alias[2]]?.$type, name).toBe(t.$type);
        continue;
      }
      const v = t.$value as { unit?: string; value?: number; colorSpace?: string; components?: number[]; alpha?: number };
      if (t.$type === "color") {
        expect(v.colorSpace, name).toBe("srgb");
        expect(v.components!.length === 3 && v.components!.every((c) => c >= 0 && c <= 1), name).toBe(true);
        expect(v.alpha! >= 0 && v.alpha! <= 1, name).toBe(true);
      } else if (t.$type === "dimension") expect([v.unit, Number.isFinite(v.value)], name).toEqual(["px", true]);
      else if (t.$type === "duration") expect([v.unit, Number.isFinite(v.value)], name).toEqual(["s", true]);
      else if (t.$type === "fontFamily") expect(typeof t.$value, name).toBe("string");
      else {
        expect(t.$type, name).toBe("number"); // Figma has no fontWeight type: a token with it is not imported
        expect(typeof t.$value, name).toBe("number");
      }
    }
  });
});

it.each([["infinia-light", "infinia-dark"], ["atlas-light", "atlas-dark"]])("%s and %s hold the same names with the same types", (a, b) => {
  const names = (theme: string) =>
    Object.entries(load(`native/${theme}.tokens.json`)).flatMap(([g, ts]) => Object.entries(ts).map(([k, t]) => `${g}.${k} ${t.$type}`)).sort();
  expect(names(a)).toEqual(names(b));
});

it("reports the tokens it leaves out because one mode has no value", () => {
  const { skipped } = JSON.parse(readFileSync(join(out, "native/report.json"), "utf8")) as { skipped: { token: string; theme: string; reason: string }[] };
  const oneMode = skipped.filter((s) => s.reason.includes("both modes need the same names")).map((s) => `${s.theme} ${s.token}`);
  expect(oneMode.sort()).toEqual(["infinia-dark button.secondary-border", "infinia-light color.badge-primary-soft-fg"]);
});

describe("command line", () => {
  const run = (...args: string[]) => spawnSync(process.execPath, [join(ROOT, "scripts/export-figma-tokens.mjs"), ...args], { encoding: "utf8" });

  it.each(["--help", "-h"])("%s prints usage and writes nothing", (flag) => {
    const target = join(out, `help${flag}`);
    const r = run("--out", target, flag);
    expect([r.status, r.stdout.split("\n")[0]]).toEqual([0, "Usage: node scripts/export-figma-tokens.mjs [--out <dir>]"]);
    expect(existsSync(target)).toBe(false);
  });

  it.each([["an unknown option", "--bogus"], ["a stray argument", "somewhere"]])("%s stops before writing", (_n, arg) => {
    const target = join(out, `bad${arg}`);
    const r = run("--out", target, arg);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("Usage:");
    expect(existsSync(target)).toBe(false);
  });

  it("--out needs a folder", () => {
    expect(run("--out").status).toBe(1);
    expect(run("--out=").status).toBe(1);
  });
});

it("converts known values", () => {
  const t = load("native/atlas-light.tokens.json");
  expect(t.color["bg-raised"].$value).toEqual({ colorSpace: "srgb", components: [1, 1, 1], alpha: 1, hex: "#ffffff" });
  expect(t.button["height-md"].$value).toEqual({ value: 36, unit: "px" });
  expect(t.duration.fast.$value).toEqual({ value: 0.15, unit: "s" });
  expect(t.text["body-weight"].$type).toBe("number");
  // the existing files keep their format
  expect(load("atlas-light.tokens.json").button["height-md"].$value).toBe("2.25rem");
});
