# Handoff: component-author (Sprint 9 slice A) -> compliance-reviewer

- **Task:** Sprint 9 slice A. Fix the Sprint 8 leftovers in the FeedbackStates stories: opacity-dimmed text (1.4.3), the Wizard step row scrolling sideways at 375px, the OfflineBanner `style` tsc errors (spacer wrapper), and the FeedbackStateVariants story type errors.
- **Status:** ready

## Objective
Check slice A against `_fleet/QUALITY_CHECKLIST.md` A/B/C and `_fleet/handoffs/14-orchestrator-sprint9-brief.md` → Slice A, and confirm that `VERDICT-sprint8.md` fix-list items 1 and 3 and the 4 FeedbackStates tsc errors are closed.

## Output format
Add a slice A section to `_fleet/VERDICT-sprint9.md` with PASS/FAIL per dimension (A11y / Security / Responsiveness). Each finding is `[P1|P2|P3] file:line — evidence (command + output)`.

## Sources and tools
- Changed files (the only ones I edited): `src/stories/molecules/FeedbackStates.realworld.stories.tsx`, `src/stories/molecules/FeedbackStateVariants.stories.tsx`.
- Story ids (Storybook :6006): `design-system-molecules-feedback-states-real-world-usage--{metrics-dashboard-offline,wizard-with-error-in-card,user-management-table}` and `design-system-molecules-feedback-states-feedbackstate--{playground,all-variants,wired-with-hooks}`.
- Browser scripts I used are in the session scratchpad at `/private/tmp/claude-501/-Users-gaurabkumar-Documents-my-code-common-componant-main/5d35da22-60d3-4bf6-b0a9-aa4b6315589e/scratchpad/sliceA/`. `check.cjs <storyId...>` runs axe and measures document overflow for 6 themes × 3 widths (375/768/1440). `wiz.cjs` clicks the Wizard forward to step 3 and runs axe for 8 themes × 2 widths, plus reads the computed colours of the Stale badge and delta text. `one.cjs` dumps the contrast nodes for the green-theme AllVariants story. They use puppeteer-core from `scratchpad/review/node_modules`. Each navigation waits for `load` + `#storybook-root > *`. Do not use `networkidle0`: the HMR socket makes it time out.
- Story-wide jsdom harness: `A11Y_ONLY='FeedbackState' npx vitest run src/a11y`.

## Boundaries
- In scope: the two story files above.
- Out of scope: these belong to other slices or are pre-existing. Slices B and C own AppSidebar, PieChart, ContextMenu and useRipple. Component sources are out of scope too (no change under `src/components/**`), and so is the green-theme Button/FeedbackState contrast finding in Open questions.
- Stop once the slice A verdict is written. Do not edit any files.

## Context digest
- **Metrics offline** (`FeedbackStates.realworld.stories.tsx:390-412`): I removed the Card `opacity: 0.6`. Stale data is now shown at full opacity in three ways: a `<Badge variant="neutral" size="sm">Stale</Badge>` next to each KPI label (`:399`), the delta text switching to `var(--color-text-secondary)` instead of the success/danger colour (`:402-405`), and a " (last known)" text suffix (`:407`). The footer "⚠ Data may be stale" line is unchanged. Measured in the browser: Stale badge and delta both `rgb(94,94,94)` at opacity 1 in light, `rgb(168,176,187)` in dark. axe color-contrast passes.
- **Wizard step indicator** (`:450-494`): the old flex `div` row with `opacity: 0.4` on future steps and flex-grow connector bars is now `<ol aria-label="Progress">` with `flexWrap: "wrap"` and token gaps (`:457-463`).
  - Upcoming steps: full-opacity `TextView color="secondary"` label, plus an outlined marker (`1px solid var(--color-border-strong)` on a transparent background) as a non-colour cue (`:473-479`).
  - Current step: `aria-current="step"` on the `li` (`:470`) and a 600-weight label.
  - Completed steps: an aria-hidden ✓ marker plus sr-only " (completed)". Upcoming steps get sr-only " (not started)" (`:488-490`).
  - The connector bars were dropped. They forced a min width (3×16px plus gaps) and look wrong once the row wraps. This is a visual change to the story; the step state is still fully conveyed.
- **375px**: at 375 the 4th step wraps to a second row (li top 99 → 141). Document overflow is 0 for every theme and width I tested.
- **OfflineBanner spacer** (`:134-144`, `:368-379`): per the user decision, the margin moved to a wrapper `<div style={{ marginBottom: var(--space-*) }}>`. No `style` prop was added to OfflineBanner, so there is no public API change.
- **FeedbackStateVariants types** (`FeedbackStateVariants.stories.tsx:83-101`): `Omit<FeedbackStateProps,"variant">` on a discriminated union keeps only the keys shared by every member, which is why `size` and `title` were missing. `VariantStoryArgs` is now a flat explicit type (`title/description/size: FeedbackSize/align/compact/tone` + story knobs), and the `(rest as {...})` casts in Playground are gone (`:109-160`). `:231` `details` now gets `forcedError.message`. Before, it was passed the `Error` object itself, which is a tsc error and would also throw at runtime ("Objects are not valid as a React child") the first time the "error" phase rendered.
- **Legacy name**: the local import alias `TextInput` was renamed to `Input` in both files (the canonical export name; the file path `atoms/TextInput` is unchanged). Grep for `AppShell|Avatar\b|Tooltip\b|<TextInput|"outlined"|"filled"|dangerouslySetInnerHTML` in both files finds nothing.

### Self-check (QUALITY_CHECKLIST A/B/C)
- A4 contrast: no `opacity` on text remains in either file (grep `opacity` returns only the explanatory comments at `realworld:393,453`). axe color-contrast is clean for metrics-offline and the wizard at step 0 and step 3, across classic/dark/mist/green/infinia-dark/blue-mist (+infinia-light/custom for the wizard).
- A1/A2 semantics: the wizard progress is an `ol` with `aria-label` and `aria-current="step"` (`realworld:457,470`), and the markers are `aria-hidden` (`:473`).
- A8: the OfflineBanner live region is unchanged (wrapper div only, `:136-143`, `:370-378`).
- B1-B7: no `dangerouslySetInnerHTML`, `eval` or inline string handlers in either file. Story-only change.
- C1 375px: wizard row wraps (`realworld:460`) and KPI label rows wrap (`:397`). Overflow is 0 at 375/768/1440 for all 6 FeedbackStates stories × 6 themes (108 runs).
- C3 dark mode: same axe sweep, dark and infinia-dark clean.

### Results
- `npx tsc --noEmit -p tsconfig.json`: **0 errors**, exit 0 (the baseline was 5; slice C's useRipple fix was already on disk when I ran it).
- `A11Y_ONLY='FeedbackState' npx vitest run src/a11y`: 23 passed, 1 skipped (pre-existing skip). EXPECTED_FAILURES and SKIPPED_STORIES are untouched.
- Full `npx vitest run`: **95 files, 2764/2764 passed**. This includes other slices' in-flight changes at the time of the run.
- Browser sweep (`check.cjs`, 6 stories × 6 themes × 3 widths = 108 runs): 0 overflow. axe found violations only in `feedbackstate--all-variants`, green theme, 375 and 768 (see Open questions). The render of that story is unchanged by this slice.

## Failed approaches
- With `waitUntil: "networkidle0"` puppeteer times out at 30s because the Storybook HMR socket keeps the network busy. Use `load` plus a selector wait.
- Running many stories in one Chrome instance kept failing with "detached Frame" / "Connection closed". This is probably Storybook reloading (HMR) while the parallel slices B and C edit files, or Chrome being restarted by another agent. What worked was a fresh browser per story (shell loop) with up to 3 retries.
- There is no `--radius-full` token. Use `--radius-circle` (50%).

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/stories/molecules/FeedbackStates.realworld.stories.tsx | metrics offline: Stale badge instead of opacity; wizard: wrapping `ol` progress with aria-current; OfflineBanner spacer wrappers; `Input` import alias | final |
| src/stories/molecules/FeedbackStateVariants.stories.tsx | flat `VariantStoryArgs`, no casts; `details` gets the error message string; `Input` import alias | final |

No component source changed, so the brief's rule for this slice applies: no unit test was added, and coverage comes from the story-wide a11y harness plus the browser checks above. No barrel exports needed.

## Acceptance criteria
- `npx tsc --noEmit -p tsconfig.json` reports 0 errors, and none in either story file.
- metrics-dashboard-offline and wizard-with-error-in-card (wizard at step 0 and after 2× Next): axe color-contrast clean in light and dark, with no `opacity` on text.
- wizard-with-error-in-card at 375px: `scrollWidth - clientWidth === 0`.
- OfflineBanner usage in the stories has no `style` prop, and `OfflineBannerProps` is unchanged.
- `src/a11y` harness green with empty EXPECTED_FAILURES / SKIPPED_STORIES. Full vitest green.

## Open questions
- **New finding, not caused by this slice, outside slice A's files:** the green theme fails contrast on outlinePrimary Buttons inside tinted FeedbackState shells. "Try again" in `.ds-feedback-shell--danger` is **3.97:1** (#15803d on #ebe3e4) and "Retry" in `.ds-feedback-shell--tone-warning` is **4.02:1** (#15803d on #e9e6df), both 12px. The story is `feedbackstate--all-variants`, green theme, 375 and 768; at 1440 it was clean in my sweep. It is deterministic (same result after a 1s and a 4s wait). Repro: `node scratchpad/sliceA/one.cjs`. The fix belongs to the component or tokens (green `--color-brand/theme-primary` text on the tinted danger/warning shell surface, `src/components/molecules/FeedbackStates/FeedbackStates.css` / tokens.css). It relates to the existing escalation "green success-strong 4.04:1 on bg-page". Orchestrator should decide whether it goes into Sprint 9 or the backlog.
- Removing the wizard connector bars is a small visual design change. Reviewer or orchestrator: accept it, or ask for connectors that hide when the row wraps (that needs CSS, not inline styles).
