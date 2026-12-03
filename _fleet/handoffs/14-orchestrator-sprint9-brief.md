# Sprint 9 — Sprint 8 review leftovers + zero tsc errors (shared brief)

Same conventions, boundaries, quality bar and handoff rules as `_fleet/handoffs/05-orchestrator-sprint1-brief.md` — read it first. Started 2026-12-03.

## User request + decisions (user: "fix these also as per recommendation")
Fix the pre-existing findings from `_fleet/VERDICT-sprint8.md` (ranked fix list) and apply the orchestrator's recommendations:
- Collapsed AppSidebar: clicking a parent item **expands the rail and opens that submenu** (not a flyout).
- OfflineBanner spacing in stories: **wrap in a spacer element** — do NOT add a `style` prop (no public API change).
- Goal: `npx tsc --noEmit -p tsconfig.json` → **0 errors** (baseline 5, listed per slice below).

## Rules
- Real fixes only; no rule disabling. Add a regression test in the component's own `*.test.tsx` for every component-source change. Story-only fixes are covered by the story-wide a11y harness (`src/a11y/**`, must stay with EMPTY EXPECTED_FAILURES / SKIPPED_STORIES) and by browser checks.
- Contrast: text must reach 4.5:1 (large text 3:1) — never dim text with `opacity`; use tokens (e.g. `--color-text-secondary`) and measure.
- Back-compat: no public prop removed/renamed; new props optional.
- Storybook runs on :6006 — don't start/kill it. You MAY use it (headless Chrome, e.g. puppeteer-core as earlier reviewers did; scripts in the session scratchpad) to measure contrast / 375px overflow.
- Run your tests + full `npx vitest run` + tsc; record counts. Handoff `_fleet/handoffs/14{a|b|c}-component-author-to-compliance-reviewer.md`.

## Slice A — FeedbackStates stories
Owns: `src/stories/molecules/FeedbackStates.realworld.stories.tsx`, `src/stories/molecules/FeedbackStateVariants.stories.tsx`.
- P2: opacity-dimmed text fails 1.4.3 — `FeedbackStates.realworld.stories.tsx:386` (metrics offline, 2.67:1 light / 3.37–3.70 dark) and `:442` (wizard future steps, 2.67:1). Keep the "stale/disabled" meaning with tokens + a non-colour cue if needed.
- P3: Wizard step row +44px horizontal scroll at 375px (`:437-455`) — must wrap/reflow.
- tsc: `:139` and `:373` pass `style` to OfflineBanner (no such prop) → wrap in a spacer div carrying the margin.
- tsc: `FeedbackStateVariants.stories.tsx:102` (`size` not on `VariantStoryArgs`) and `:219` (`string | Error` as ReactNode) — fix the story types/rendering properly.

## Slice B — AppSidebar
Owns: `src/components/molecules/AppSidebar/**`.
- UX decision: in the collapsed rail, activating a parent item (click / Enter / Space) expands the rail (via the existing collapsed state: uncontrolled → internal state; controlled → `onCollapsedChange(false)`) and opens that item's submenu; focus stays on the item. Keep the Sprint 8 fix (aria-expanded/aria-controls only when the submenu is rendered). Document in JSDoc + story.
- P3: +44px horizontal scroll at 375px on the collapsed-rail and governance-noir stories — find the real cause (reviewer suspected a pseudo-element in the rail CSS) and fix it.
- Tests for both.

## Slice C — Charts, ContextMenu story, misc
Owns: `src/components/charts/PieChart.tsx` (+ chart CSS if a pie slice rule is needed, + `ChartsExtended.test.tsx` PieChart block), `src/components/molecules/ContextMenu/ContextMenu.stories.tsx`, `src/components/common/useRipple.tsx`, `src/a11y/stories.a11y.test.tsx` (comment only).
- P3: pie slice `:focus-visible` ring uses the browser default → use `--color-focus-ring` token (class `.ds-chart-pie-slice` has no CSS today).
- P3: slices are buttons when only `onActiveIndexChange` is set, but Enter/Space do nothing → Enter/Space must activate (set active index) — or don't expose them as buttons; choose the one consistent with APG and explain.
- P3: ContextMenu controlled-grid +1px horizontal scroll at 375px (`ContextMenu.stories.tsx:108`).
- tsc: `useRipple.tsx:28` (`number` vs `Timeout`) → use `ReturnType<typeof setTimeout>` or equivalent.
- P3: stale ResizeObserver comment `stories.a11y.test.tsx:44-46` (Tabs is now guarded) — update the comment only; keep the stub if other components still need it (check).
