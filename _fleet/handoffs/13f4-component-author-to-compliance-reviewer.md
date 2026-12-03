# Handoff: component-author (Sprint 8 phase 2, slice F4 feedback/stories) -> compliance-reviewer

- **Task:** Fix H-FEEDBACK-1, H-FEEDBACK-2, H-CTX-1, H-HOOKS-1 from `_fleet/handoffs/13h-component-author-to-orchestrator.md`.
- **Status:** ready

## Objective
Verify the four F4 fixes against WCAG 2.2 AA / `_fleet/QUALITY_CHECKLIST.md` A/B/C and confirm the listed `EXPECTED_FAILURES` / `SKIPPED_STORIES` keys can be deleted from `src/a11y/storyA11y.expectations.ts`.

## Output format
Per-slice verdict in the Sprint 8 verdict file (A / S / R = PASS|FAIL each), with file:line evidence for any defect, following the format of `_fleet/VERDICT-sprint6.md`.

## Sources and tools
- Changed files (all inside F4 ownership):
  - `src/components/molecules/FeedbackStates/OfflineBanner.tsx:94-106,154` — slim bar root `<aside>` -> `<div>` (role/aria-live/aria-atomic unchanged). Image ("panel") mode still renders `<section role={role}>` (line ~57) — `status` IS an allowed role on `<section>`, axe-clean (test below).
  - `src/components/molecules/FeedbackStates/FeedbackStates.test.tsx:125-142` — 2 regression tests: slim bar is not `<aside>`, keeps `aria-live="polite"`, axe `aria-allowed-role` clean; image mode axe-clean. Mutation-checked: with HEAD `OfflineBanner.tsx` restored, the slim-bar test fails (1 failed / 23 passed); with the fix, 24/24.
  - `src/stories/molecules/FeedbackStates.realworld.stories.tsx:463` — `<CardTitle as="h2">` (h1 -> h2, no skipped level). `as` is a real `CardTitle` prop (`Card/Card.types.ts:58`).
  - `src/components/molecules/ContextMenu/ContextMenu.stories.tsx:99-131` — ControlledGrid demo: cells wrapped in `role="row"` (`display: contents` so the outer CSS grid layout is unchanged); fixes axe `aria-required-children` / `aria-required-parent`.
  - `src/stories/hooks/UICommonHooks.stories.tsx:2,936-960` — `Child` hoisted to module-scope `MountLogChild({ onLog })`; parent passes a `useCallback`-stable `appendLog`. Identity is now stable, so no unmount/remount loop.
- Commands:
  - `npx vitest run src/components/molecules/FeedbackStates` -> 24/24.
  - `A11Y_ONLY='FeedbackStates|ContextMenu|UICommonHooks|OfflineBanner' npx vitest run src/a11y` -> 9 failed / 43 passed / 1 skipped; all 9 are "EXPECTED_FAILURES entry is stale (fixed?)", 0 "new a11y violations" (expected signal per brief).
  - Full `npx vitest run` -> 95 files, 2747 tests: 16 failed / 2731 passed. All 16 are stale-entry failures: my 9 + 7 from F1/F2/F3 (pie-chart-active-slice, appsidebar collapsed-rail, inputsearch sizes, table custom-toolbar/expandable/single-select/sticky-header). Zero other failures.

## Keys to delete in `src/a11y/storyA11y.expectations.ts` (orchestrator applies)
EXPECTED_FAILURES:
- `design-system-molecules-contextmenu--controlled-grid` (aria-required-children, aria-required-parent) — H-CTX-1
- `design-system-molecules-feedbackstates--offline` (aria-allowed-role) — H-FEEDBACK-1
- `design-system-molecules-feedbackstates--all-variants` (aria-allowed-role) — H-FEEDBACK-1
- `design-system-molecules-feedback-states-real-world-usage--metrics-dashboard-offline` (aria-allowed-role) — H-FEEDBACK-1
- `design-system-molecules-feedback-states-offlinebanner--playground` (aria-allowed-role) — H-FEEDBACK-1
- `design-system-molecules-feedback-states-offlinebanner--slim-warning` (aria-allowed-role) — H-FEEDBACK-1
- `design-system-molecules-feedback-states-offlinebanner--slim-neutral` (aria-allowed-role) — H-FEEDBACK-1
- `design-system-molecules-feedback-states-offlinebanner--custom-copy-with-dismiss` (aria-allowed-role) — H-FEEDBACK-1
- `design-system-molecules-feedback-states-real-world-usage--wizard-with-error-in-card` (heading-order) — H-FEEDBACK-2

SKIPPED_STORIES:
- `design-system-hooks-ui-common-hooks--use-mount-unmount-story` — H-HOOKS-1

## H-HOOKS-1 proof (src/a11y not edited)
- Scratch copy of the harness (`stories.a11y.test.tsx`, `storyA11y.ts`, `storyA11y.expectations.ts` with `SKIPPED_STORIES` emptied, glob changed to root-relative `/src/**/*.stories.tsx`) + a scratch vitest config (`root` = repo, include = scratch file; `node_modules` symlinked into the scratch dir). Run: `A11Y_PROGRESS=<file> A11Y_ONLY=UICommonHooks npx vitest run --config <scratch>/vitest.scratch.config.ts` -> exit 0, 25 passed / 1 skipped (the skip is the `it.skipIf(ONLY)` stale-key test), progress log: `41ms design-system-hooks-ui-common-hooks--use-mount-unmount-story` with no findings.
- Positive control: a scratch story file containing the HEAD version of the story (`OldBroken`) and the fixed version (`Fixed`), rendered with composeStories and a 200 ms settle: `Fixed` -> exactly 1 log entry, test passes; `OldBroken` -> process never finishes, killed by `timeout 45` (exit 124) even though the test timeout was 10 s, which matches the 13h report (synchronous render loop blocks the event loop).
- Scratch files were in the session scratchpad (`.../scratchpad/h-hooks-1/`) and may be gone; the recipe above is enough to rebuild them.

## Self-check (QUALITY_CHECKLIST A/B/C)
- A8 live feedback: `OfflineBanner.tsx:105-107` role=status + aria-live=polite + aria-atomic on the `<div>`; test `FeedbackStates.test.tsx:128-135`.
- A1/A3 keyboard/headings: heading order h1 -> h2 at `FeedbackStates.realworld.stories.tsx:463`; ControlledGrid cells keep `tabIndex={0}` (`ContextMenu.stories.tsx:~118`), grid/row/gridcell ownership valid.
- A10 names: no change to names; harness reports 0 new violations for all touched stories.
- B (security): no `dangerouslySetInnerHTML`, `eval`, or new inline handlers in the diff (grep of added lines: none). The diff adds no new legacy aliases.
- C (responsiveness): `<aside>` -> `<div>` keeps the same classes (`ds-offline-banner*`); no CSS targets `aside` (grep of `FeedbackStates.css`: none), so layout/dark mode/sticky are unchanged. ContextMenu row uses `display: contents`, so the 3-column demo grid renders as before. No fixed widths added.
- Backward compat: no public prop added/removed/renamed. `OfflineBanner` root element changes from `aside` to `div`. A consumer that queried the `complementary` landmark would now find `status` instead. That landmark was never valid with role=status anyway.

## Boundaries
- Out of scope: `src/a11y/**` (shared; orchestrator deletes keys), and the F1/F2/F3 files and their stale entries.
- Don't re-run the H-HOOKS-1 hang reproduction against the shared tree. It blocks the vitest worker until killed.

## Context digest
- The fixes are minimal and don't change the public API. Only one component-source change (OfflineBanner) and three story-only changes. Per the brief, regression tests were added only for the component-source fix.
- I kept image-mode `<section role=status>` because `status` is allowed on `section`, and an axe test proves it.
- I didn't run prettier on ContextMenu.stories.tsx. It rewrote unrelated stories, so I reverted it and applied a hand-indented minimal diff.

## Failed approaches
- `npx prettier --write` on ContextMenu.stories.tsx reformatted the whole file (+64/-23). I reverted it with `git checkout` and re-applied the change by hand.
- Scratch vitest config first failed with `Cannot find module 'vitest/config'` (scratch dir has no node_modules). Symlinking the repo `node_modules` into the scratch dir fixed it. Don't use `mergeConfig` with the repo config: it concatenates `include` arrays and would run the whole suite.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/molecules/FeedbackStates/OfflineBanner.tsx | aside -> div (H-FEEDBACK-1) | final |
| src/components/molecules/FeedbackStates/FeedbackStates.test.tsx | 2 regression tests | final |
| src/stories/molecules/FeedbackStates.realworld.stories.tsx | CardTitle as="h2" (H-FEEDBACK-2) | final |
| src/components/molecules/ContextMenu/ContextMenu.stories.tsx | role=row wrappers (H-CTX-1) | final |
| src/stories/hooks/UICommonHooks.stories.tsx | MountLogChild hoisted (H-HOOKS-1) | final |

## Acceptance criteria
- After the orchestrator deletes the 9 EXPECTED_FAILURES keys and the 1 SKIPPED_STORIES key above: `A11Y_ONLY='FeedbackStates|ContextMenu|UICommonHooks|OfflineBanner' npx vitest run src/a11y` is fully green, and the useMount story is executed rather than skipped.
- `npx vitest run src/components/molecules/FeedbackStates` passes 24/24.

## Open questions
- These errors existed before my changes and aren't from this slice (`npx tsc --noEmit`): `FeedbackStates.realworld.stories.tsx:139` and `:373` pass `style={{ marginBottom }}` to `OfflineBanner`, which has no `style` prop (TS2322), so the margin is silently dropped. Fix options: wrap the banner in a spacer div, or add `style` passthrough to OfflineBanner. The second is an API addition and needs an orchestrator decision. I left both unchanged.
- These were also there before my changes: `UICommonHooks.stories.tsx:32` imports the legacy `TextInput` (canonical `Input`). It's not new code, so I left it.
- In the ContextMenu story, `display: contents` on `role="row"` has historically dropped the element's role in some older browser versions (I haven't verified which ones). It's acceptable for a story demo. A real grid should use a table, or a `Table` with a row layout.
