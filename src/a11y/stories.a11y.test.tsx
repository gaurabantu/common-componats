/**
 * Story-wide accessibility harness (Sprint 8 Slice H).
 *
 * Renders every `src/**\/*.stories.tsx` story via `composeStories` (render only — play functions are
 * not run) and checks it with axe-core + the generic checks in `./storyA11y`. Test names are
 * `<Title> / <Story>`.
 *
 * Known findings live in `EXPECTED_FAILURES` (story id → rule ids). For those stories the test
 * asserts the listed rules STILL fail (stale entries are caught — a fix must delete its entry) and
 * that nothing else fails. Stories that cannot render in jsdom are listed in `SKIPPED_STORIES` with
 * a reason. Play functions and preview.tsx decorators are NOT applied (preview.tsx needs the
 * Storybook channel; its only decorator sets data-theme, which does not affect jsdom checks).
 *
 * Triage env vars: `A11Y_REPORT=/abs/path.json` dumps every story's findings; `A11Y_ONLY=<regex>`
 * limits to matching story files; `A11Y_PROGRESS=/abs/path.txt` appends per-story timing (find hangs).
 */
import React from "react";
import { act, cleanup, render } from "@testing-library/react";
import { composeStories } from "@storybook/react";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { formatFindings, runStoryA11y, type A11yFinding } from "./storyA11y";
import { EXPECTED_FAILURES, SKIPPED_STORIES } from "./storyA11y.expectations";

type StoryModule = Record<string, unknown> & { default?: { title?: string } };
type Composed = React.ComponentType & { id: string; storyName: string };

const modules = import.meta.glob<StoryModule>("../**/*.stories.tsx", { eager: true });

const ONLY = process.env.A11Y_ONLY ? new RegExp(process.env.A11Y_ONLY) : null;
const PROGRESS = process.env.A11Y_PROGRESS;
const cases: { name: string; id: string; file: string; Story: Composed }[] = [];
for (const [file, mod] of Object.entries(modules)) {
  const title = mod.default?.title ?? file;
  const composed = composeStories(mod as Parameters<typeof composeStories>[0]) as Record<string, Composed>;
  for (const Story of Object.values(composed)) {
    if (ONLY && !ONLY.test(file)) continue;
    cases.push({ name: `${title} / ${Story.storyName}`, id: Story.id, file: file.replace(/^\.\.\//, "src/"), Story });
  }
}

const report: Record<string, { name: string; file: string; findings: A11yFinding[]; error?: string }> = {};

/**
 * jsdom has no ResizeObserver. Every current library user feature-detects it (Tabs since H-TABS-1,
 * Drawer, SegmentedControl, portal motion.tsx), and the full harness passes with this stub disabled
 * (Sprint 9 slice C check). The no-op stub is kept as a defensive default so a future story or
 * third-party dependency that calls `new ResizeObserver` unguarded still renders and gets its ARIA
 * checked; layout measurement itself is out of scope for jsdom.
 */
const originalResizeObserver = globalThis.ResizeObserver;
beforeAll(() => {
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  }
});

afterEach(() => cleanup());

afterAll(async () => {
  globalThis.ResizeObserver = originalResizeObserver;
  const out = process.env.A11Y_REPORT;
  if (!out) return;
  const fs = await import("node:fs");
  fs.writeFileSync(out, JSON.stringify(report, null, 2));
});

async function settle() {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 0));
  });
}

describe("story accessibility harness", () => {
  it("discovers stories from every *.stories.tsx module", () => {
    if (!ONLY) expect(Object.keys(modules).length).toBeGreaterThan(70);
    if (!ONLY) expect(cases.length).toBeGreaterThan(300);
  });

  it.skipIf(!!ONLY)("has no stale skip / expected-failure entries (every key is a real story id)", () => {
    const ids = new Set(cases.map((c) => c.id));
    expect(Object.keys(SKIPPED_STORIES).filter((id) => !ids.has(id))).toEqual([]);
    expect(Object.keys(EXPECTED_FAILURES).filter((id) => !ids.has(id))).toEqual([]);
  });

  it.each(cases)("$name", async ({ id, name, file, Story }) => {
    const skip = SKIPPED_STORIES[id];
    if (skip) {
      expect(skip.length).toBeGreaterThan(10); // a reason is mandatory
      return;
    }
    let findings: A11yFinding[] = [];
    const t0 = performance.now();
    try {
      render(<Story />);
      await settle();
      findings = await runStoryA11y(document.body);
    } catch (e) {
      report[id] = { name, file, findings, error: String(e) };
      throw e;
    }
    report[id] = { name, file, findings };
    if (PROGRESS) (await import("node:fs")).appendFileSync(PROGRESS, `${Math.round(performance.now() - t0)}ms ${id} ${findings.map((f) => f.rule).join(",")}\n`);

    const failing = [...new Set(findings.map((f) => f.rule))].sort();
    const expected = [...(EXPECTED_FAILURES[id]?.rules ?? [])].sort();
    // stale-entry guard: a listed rule that now passes must be removed from EXPECTED_FAILURES
    expect(expected.filter((r) => !failing.includes(r)), `${id}: EXPECTED_FAILURES entry is stale (fixed?) — remove it`).toEqual([]);
    // no new violations
    expect(formatFindings(findings.filter((f) => !expected.includes(f.rule))), `${id}: new a11y violations`).toEqual([]);
  }, 30_000);
});
