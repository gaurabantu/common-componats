# Sprint 8 — Accessibility test coverage + compliance history (shared brief)

Same conventions, boundaries, quality bar and handoff rules as `_fleet/handoffs/05-orchestrator-sprint1-brief.md` — read it first. Started 2026-12-03.

## User request
"WCAG 2.2 AA reviewed — it is 5, can we increase it? Also increase test cases so we find bugs, and fix them."

## Orchestrator findings
- Dashboard "WCAG 2.2 AA: 5 of 5 reviews" = `COMPLIANCE_REVIEWS` in `src/portal/data.ts:559` (portal + sprint1–4). Completed reviews `_fleet/VERDICT-sprint5.md` and `_fleet/VERDICT-sprint6.md` were never added (comment at data.ts:557 still says "Sprint 5 is still under review"). Sprint 7 review is running now — do NOT add sprint7.
- Only 2 test files run axe-core (`src/ThemeShowcase.test.tsx`, `DateRangePicker.test.tsx`); 73 `*.stories.tsx` under `src/components` are never axe-checked. Baseline: `npx vitest run` → 94 files, 2039 tests, all green.

## Rules
- Honest numbers only: a review is counted only if its verdict file records a final PASS/PASS/PASS; cite real lines (`complianceSources.test.ts` re-reads them).
- New tests must assert real requirements (WCAG 2.2 AA / AGENTS.md / `_fleet/QUALITY_CHECKLIST.md`), not snapshot current behaviour. A failing test is a finding — never weaken a test or add a blanket rule-disable to make it pass; documented, justified per-story exclusions only (jsdom limits such as `color-contrast` are fine to disable globally with a comment — contrast is covered by the browser sweeps).
- Storybook dev server is running on :6006 — do not start or kill it.

## Slice H — story-wide accessibility harness (phase 1, report only)
Owns: new `src/a11y/**` (test files + helpers), `vitest.config.ts` only if strictly needed (say why).
- `src/a11y/stories.a11y.test.tsx`: import every `src/**/*.stories.tsx` (import.meta.glob, eager) and render each story via `composeStories` from `@storybook/react` (respect play functions? no — render only); run axe-core (already installed) on each; `it.each` per story so failures are named `<Title> / <Story>`.
- Extra generic checks per story: every interactive element (button, a[href], input, select, textarea, [role=button|tab|menuitem|switch|checkbox|radio|combobox|slider]) has an accessible name; no positive tabindex; ids unique; images have alt; no `aria-hidden` element containing focusable content.
- Stories that legitimately can't render in jsdom: skip with a reason in a single exclusion map.
- Do NOT fix component source in this slice. Produce `_fleet/handoffs/13h-component-author-to-orchestrator.md` with: total stories, pass/fail counts, and a findings table (component dir, story, rule, element, likely cause file:line, severity P1/P2/P3, real bug vs test-harness artefact). Group by component directory so the orchestrator can fan out fixes. Leave the failing tests in place but mark known findings with `it.fails`-free approach: put them in an `EXPECTED_FAILURES` map keyed by story id with the rule ids, so the suite stays green and each fix must remove its entry (test asserts the entry still fails — so stale entries are caught).

## Slice C — compliance history (phase 1)
Owns: `src/portal/data.ts` (COMPLIANCE_REVIEWS + its comment only), `src/portal/components/complianceSources.test.ts` (only if a sprint's verdict format needs parser support), dashboard tests only if a hard-coded count breaks.
- Add `sprint5` and `sprint6` entries from `_fleet/VERDICT-sprint5.md` / `VERDICT-sprint6.md`: rounds, firstRound, final, source lines, testsAtFinal + testsSource (the vitest total recorded in the final round). Fix the stale comment.
- Run `npx vitest run src/portal` and the full suite. Handoff `_fleet/handoffs/13c-component-author-to-compliance-reviewer.md`.

## Phase 2 — fix fan-out (added 2026-12-03 after `13h-component-author-to-orchestrator.md`)
User wants bugs found by the new tests FIXED. All 10 findings + H-TABS-1 are in scope (including the two best-practice ones, H-TABLE-2 and H-FEEDBACK-1).
Slices (exclusive file ownership):
- **F1 charts** — H-CHART-1. Owns `src/components/charts/PieChart.tsx` (+ its tests/stories).
- **F2 table** — H-TABLE-1, H-TABLE-2, H-TABLE-3. Owns `src/components/molecules/Table/**`.
- **F3 nav/inputs** — H-SIDEBAR-1, H-SEARCH-1, H-TABS-1. Owns `src/components/molecules/AppSidebar/**`, `src/components/atoms/TextInputSearch/**`, `src/components/molecules/Tabs/**`.
- **F4 feedback/stories** — H-FEEDBACK-1, H-FEEDBACK-2, H-CTX-1, H-HOOKS-1. Owns `src/components/molecules/FeedbackStates/**`, `src/stories/molecules/FeedbackStates.realworld.stories.tsx`, `src/components/molecules/ContextMenu/ContextMenu.stories.tsx`, `src/stories/hooks/UICommonHooks.stories.tsx`.
Rules:
- Do NOT edit `src/a11y/**` (shared). Prove each fix with `A11Y_ONLY=<regex> npx vitest run src/a11y` — the harness must now FAIL with "listed rule now passes" for exactly your entries (that is the expected signal). List the exact `EXPECTED_FAILURES` keys/rules to delete (and for F4 the `SKIPPED_STORIES` key) in your handoff; the orchestrator applies all deletions after the phase.
- Add a focused regression test in the component's own `*.test.tsx` for each component-source fix (not for story-only fixes).
- Backward compatibility: no public prop removed/renamed. H-SEARCH-1: default id must become unique per instance (useId) while an explicit `id` prop still wins.
- Run your component tests + full `npx vitest run`; record counts (expect only your harness "now passes" failures + other slices' in-flight ones).
- Handoff: `_fleet/handoffs/13{f1|f2|f3|f4}-component-author-to-compliance-reviewer.md`.
