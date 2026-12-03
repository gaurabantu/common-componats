# VERDICT — Sprint 9 (iteration 1)

Reviewer: compliance-reviewer · 2026-12-03 · Inputs: `_fleet/handoffs/14-orchestrator-sprint9-brief.md`, `14a/14b/14c-component-author-to-compliance-reviewer.md`, ledger row 16 (orchestrator tokens/FeedbackStates change + sidebar doc line).
Reviewer wrote only this file and its LEDGER row. `src/**` untouched.

## Summary

| Slice | Accessibility | Security | Responsiveness | Back-compat |
|---|---|---|---|---|
| A — FeedbackStates stories | PASS | PASS | PASS | PASS (story-only) |
| B — AppSidebar | PASS | PASS | PASS | PASS (documented behaviour change) |
| C — PieChart / ContextMenu / useRipple / RO comment | PASS | PASS | PASS | PASS (documented role change) |
| O — orchestrator: `--button-outline-rest-bg` + feedback actions | PASS | PASS | PASS | PASS: identical outside feedback actions |

**Sprint 9 gate: PASS.** All Sprint 8 leftovers in scope are closed, tsc errors are 0, and the change introduces no regression.

**1.0.0 release gate: CONDITIONAL PASS.** Before tagging, clear conditions R1–R3 (release bookkeeping and a build-artifact check). R4 is a pre-existing WCAG 1.4.3 defect that predates Sprint 9 and needs a user decision: fix it for 1.0.0 (recommended, one token block) or ship it as a known issue. See "1.0.0 release gate" at the end.

## Commands run (reviewer)
- `npx tsc --noEmit -p tsconfig.json` → exit 0, **0 errors** (baseline was 5).
- `npx vitest run` (full) → **95 files, 2765/2765 passed**. This includes the `src/a11y` story harness.
- `npx vitest run src/components/molecules/AppSidebar src/components/charts src/components/molecules/FeedbackStates src/components/molecules/ContextMenu src/components/atoms/Button` → 6 files, 190/190.
- `npm audit --omit=dev` → 0 vulnerabilities.
- Security grep (`dangerouslySetInnerHTML|innerHTML|outerHTML|document.write|eval(|new Function|insertAdjacentHTML`) on every changed file → 0 hits. A raw-hex grep on added lines found one hit, a CSS comment. A legacy-alias grep on the changed stories found 0.
- Browser checks against Storybook :6006 (headless Chrome, puppeteer-core, reduced motion, axe-core from the repo). Scripts are in `<scratchpad>/s9r/`, where scratchpad = `/private/tmp/claude-501/-Users-gaurabkumar-Documents-my-code-common-componant-main/5d35da22-60d3-4bf6-b0a9-aa4b6315589e/scratchpad`:
  - `sweep.cjs`: 6 FeedbackStates stories (real-world metrics-offline, wizard, user-table; feedbackstate playground, all-variants, wired-with-hooks) × light/dark/infinia-light/infinia-dark/green × 375/768/1440 = **90 runs: axe 0, overflow 0, story errors 0**.
  - `sweep.cjs`: AppSidebar playground/governance-noir/collapsed-rail/collapsed-rail-controlled + charts pie-chart-active-slice + contextmenu controlled-grid × 4 themes × 3 widths = **72 runs: axe 0, overflow 0, story errors 0**. Playground now renders.
  - `rail.cjs`: keyboard in the collapsed rail. Tab to "Chat", then Enter or Space, on collapsed-rail + collapsed-rail-controlled × 4 themes × 3 widths × 2 keys = **48/48**. Each run gave: rail expanded, focus on the Chat `button.app-sidebar__parent`, `:focus-visible` with a 2px outline equal to `--color-focus-ring`, `aria-expanded=true`, `aria-controls` resolving, axe 0, overflow 0. Before activation every run had `aria-expanded=false` and no `aria-controls`.
  - `wiz.cjs`: wizard advanced to step 3 at 375px in 5 themes. Overflow 0. Step labels ≥6.48:1. Marker digits are covered in Notes.
  - `pie.cjs`: Tab to a pie slice in 4 themes × 375/1440. `:focus-visible` gives `solid 2px <token>` with offset 2px, and the colour equals `--color-focus-ring` (#0066cc, #60a5fa, #6b5900, #ffd400).
  - `outline.cjs`: outline Buttons. Results are under Slice O.

---

## Slice A — FeedbackStates stories (component-author)

## Accessibility: PASS
- [PASS] A4 Contrast. Opacity no longer dims text. The Stale cue is a text Badge plus a secondary-token delta plus a "(last known)" suffix (`src/stories/molecules/FeedbackStates.realworld.stories.tsx:399`, `:402-407`). axe color-contrast is clean in 5 themes × 3 widths. Closes Sprint 8 fix item (2.67:1).
- [PASS] A4/1.4.1 Wizard progress. Upcoming steps use the `color="secondary"` label (6.48:1 light, 6.71 dark, 9.59 infinia-light, 11.4 infinia-dark) and add an outlined marker as a non-colour cue. Completed steps add ✓ and sr-only text (`:457-490`).
- [PASS] A10 Semantics. `<ol aria-label="Progress">` with `aria-current="step"` on the current `li`. Markers are `aria-hidden`.
- [PASS] A8. The OfflineBanner live region is unchanged. Only a spacer wrapper was added (`:136`, `:370`). `OfflineBannerProps` is unchanged, and tsc 0 confirms no `style` prop is passed.

## Security: PASS
- [PASS] B1/B4/B5/B7. Grep is clean. Mock data only. `FeedbackStateVariants.stories.tsx:231` now passes `forcedError.message` (a string) to `details`, so it no longer renders an `Error` object.

## Responsiveness: PASS
- [PASS] C1. The wizard row wraps (`:460`). Overflow is 0 at 375/768/1440 in every theme tested. Closes Sprint 8's +44px.
- [PASS] C6. Dark, infinia-dark and green render cleanly.

Accepted design change: the wizard connector bars were removed. Step state is still fully conveyed, so this is not a defect.

---

## Slice B — AppSidebar (component-author)

## Accessibility: PASS
- [PASS] A1 Keyboard. Enter and Space on a rail parent expand the rail and open the submenu (`src/components/molecules/AppSidebar/index.tsx:350-364`, wired at `:513`). Tests at `AppSidebar.test.tsx:360` cover it, and the browser run passed 48/48.
- [PASS] 2.4.3 Focus order. Focus is restored to the re-mounted parent (`index.tsx:370-381`). In the narrow drawer, the drawer skips its autofocus (`:300`, `:380`). Test at `:471`.
- [PASS] 4.1.2. `aria-expanded` and `aria-controls` are set only while the submenu is rendered (`:467`, `:506-507`). The Sprint 8 fix is intact.
- [PASS] A3. The focus ring is the token, verified in 4 themes.
- [PASS] **Brief (b): a declined request does not steal focus.** The request is dropped on the first commit that is still collapsed (`index.tsx:374`). The test at `AppSidebar.test.tsx:442` moves focus to the toggle and then expands via a prop, and focus stays on the toggle. Disabled parents are a no-op (test, `index.tsx:352`).

## Security: PASS
- [PASS] B1/B5. The `data-item-id` lookup compares dataset values and builds no selector, so ids need no escaping. No HTML sinks.

## Responsiveness: PASS
- [PASS] C1/C2. The +44px at 375px came from the story decorator's `marginLeft: 320` and is now fixed (`AppSidebar.stories.tsx:111-130`). Overflow is 0 for 4 stories × 4 themes × 3 widths, including after the rail expands at 375. Playground no longer crashes (`:145`, `docs.source.type="code"`).

## Back-compat (brief b): PASS
- The behaviour change is documented in the component JSDoc (`index.tsx:56-66`), the prop JSDoc (`AppSidebar.types.ts:128-137`), `docs/internal/SIDEBAR_NAVIGATION_SYSTEM.md:16` ("since 1.0.0"), and two stories (`CollapsedRail`, `CollapsedRailControlled` at `:255`). No prop was added, removed or renamed.
- **Downstream note (ConsolAINew, read-only check):** `frontend/src/components/Layout.tsx:186-194` has an app-side workaround that does the same thing (on a rail parent click it calls `setSidebarCollapsed(false)` and reads the id from `aria-controls`). The library now does this natively. The workaround is harmless: in the rail `aria-controls` is absent, so its id branch is skipped, and the duplicate `setSidebarCollapsed(false)` does nothing. Remove it during the 1.0.0 upgrade. After the upgrade, confirm in Chrome that focus stays on the group after Enter, because that app's store (`useAppStore`) must apply the change in the same commit.

---

## Slice C — PieChart, ContextMenu story, useRipple, RO comment (component-author)

## Accessibility: PASS
- [PASS] A3. The slice focus ring is now `2px solid var(--color-focus-ring)` (`src/components/charts/PieChart.css:10-13`), with a forced-colors `Highlight` rule (`:15-19`), imported at `PieChart.tsx:9`. Verified as the token colour in 4 themes. Test at `ChartsExtended.test.tsx:404`.
- [PASS] A10 / APG. With `onActiveIndexChange` alone, slices are focusable named `role="img"`, not buttons that do nothing (`PieChart.tsx:238`, `:341`). The svg stays `group` (`:319`). Tests at `:360` and `:381` (axe plus generic checks clean). With `onSliceClick`, slices are buttons and Enter/Space activate them (test `:391`). The reasoning is sound: selection follows focus, so a button role would promise an action that does not exist.
- [PASS] ContextMenu grid. role=row wrappers, axe 0 in 12 runs.

## Security: PASS
- [PASS] B1/B4. No sinks. `readFileSync` in tests reads only fixed sibling paths. `useRipple.tsx:25` is a typing-only change, and timers are still cleared via `timersRef` (`:9`).

## Responsiveness: PASS
- [PASS] C1. `ContextMenu.stories.tsx:109` uses `minmax(0, 120px)`. Overflow is 0 at 375/768/1440 × 4 themes, and desktop cells stay 120px.

## Back-compat (brief c): PASS
- The role change is limited to pies with `onActiveIndexChange` and no `onSliceClick`: `button` → `img`, same accessible name, still a Tab stop. It is documented in JSDoc (`PieChart.tsx:81-86`). There are no in-repo consumers of that combination, and there are none in ConsolAINew (grep returned 0 hits). It needs a release-note line (R1).
- The RO stub comment (`src/a11y/stories.a11y.test.tsx:43-49`) is accurate. Keeping the stub is harmless.

---

## Slice O — orchestrator: `--button-outline-rest-bg` (tokens.css) + feedback actions

## Accessibility: PASS
- [PASS] A4. Green theme, resting outlinePrimary in tinted shells: "Try again" / "Retry" / "Retry in 60s" now measure **5.02:1** (#15803d on #ffffff), and 4.81:1 in green-mist (all-variants, error-danger, error-warning, full-panel @768). This closes slice A's open question. Dark and infinia-dark resting buttons inside feedback actions measure ≥9.96:1.
- [PASS] Regression test. `FeedbackStates.test.tsx:185-203` passes. Reviewer mutation check (node, applying the test's own assertions to mutated `tokens.css` text): reverting the first `!important` rest rule to `transparent` → fails; reverting the 4th rest rule (base outline-secondary) → fails; current → passes.
  - Optional, P3: the test filters state rules out, so a mutation that makes a `:hover` rule read the hook would still pass. The browser check below covers that case today.

## Security: PASS
- [PASS] B5. CSS custom property only. No inline styles or JS.

## Responsiveness: PASS
- [PASS] C6. Values are token-based (`var(--color-fill-surface)`), so they follow every theme. Layout is unchanged.

## Back-compat (brief a): PASS — identical outside feedback actions
- Static check. The hook is defined only at `src/components/molecules/FeedbackStates/FeedbackStates.css:245-248` (grep across src/docs/.storybook). It is read only by the 4 resting rules (`src/design-system/tokens.css:1648`, `:1656`, `:1816`, `:1839`) with fallback `transparent`. The hover (`:1821`, `:1844`), active (`:1826`, `:1849`) and disabled (`:1831`, `:1854`) rules are untouched and still set their own backgrounds with `!important`. There is no `@property` registration, so outside `.ds-feedback-actions` / `.ds-offline-banner__actions` the computed value is exactly `transparent`, as before.
- Browser check. Button stories outline-primary, outline-secondary, variants, disabled and sizes × **all 10 themes** (light, blue, dark, green, mist, custom, blue-mist, green-mist, infinia-light, infinia-dark): **50/50 outline buttons have resting `background-color: rgba(0, 0, 0, 0)`** and an empty hook value. Disabled outline buttons are transparent. Hover backgrounds equal the theme hover tokens (e.g. light #f5f5f5, dark rgba(59,130,246,.12)).
- Intentional visual change inside feedback actions, in all themes: the resting outline button now has a `--color-fill-surface` fill instead of showing the shell tint through. This is visible on the danger/warning-tinted ErrorState, FeedbackState and OfflineBanner rows. Add a release-note line (R1).

---

## Notes (pre-existing, not Sprint 9 regressions)
- **N1, pre-existing WCAG 1.4.3, see R4.** Dark theme outlineSecondary **hover is 1.35:1** (#d1d5db text on #f5f5f5). Active is about the same (#e8e8e8). The dark block overrides `--button-outline-secondary-border/text` (`src/design-system/tokens.css:786-787`) but not `--button-outline-secondary-hover-bg/active-bg`, so the light #f5f5f5/#e8e8e8 values (`:562-563`) leak into dark. This is the same at HEAD (git show HEAD confirms the token lines). Seen on Button `outline-secondary` (dark) and inside OfflineBanner/metrics "Retry"/"Reconnect".
- **N2, pre-existing, marginal.** Green theme outlinePrimary **hover 4.47:1** (#15803d on #e8f5ec), and green-mist 4.30:1. The cause is the hover tokens.
- **N3, pre-existing, Infinia user-locked.** In infinia-light the wizard's current-step marker digit is white on #ffd400 (1.43:1). The marker is aria-hidden and decorative, and the step is conveyed by the bold label plus `aria-current`. HEAD used the same tokens. Same family as the known Infinia yellow escalation.
- **N4, P3 hardening, optional.** A controlled AppSidebar whose app applies `onCollapsedChange(false)` *asynchronously* (a later tick) gets no focus restore, because the request is dropped at `index.tsx:374`. The parent button re-mounts, so focus falls to `<body>`. This only happens for async apps, and it never steals focus. It could be documented in the JSDoc.

## Ranked fix list
Sprint 9 scope: **no blocking fixes.**
1. [P1-pre-existing → user decision, component-author] Dark theme: add `--button-outline-secondary-hover-bg` / `-active-bg` overrides in the dark block next to `src/design-system/tokens.css:786-787` (e.g. `var(--color-theme-surface-hover)`-style dark values, measured ≥4.5:1 against #d1d5db). Today hover is 1.35:1. This is release condition R4.
2. [P3, component-author] Green / green-mist outlinePrimary hover 4.47 / 4.30:1. Darken the green hover tint, or the green outline text token for the hover state (green theme block around `src/design-system/tokens.css:954-957`).
3. [P3, component-author] Optional: extend `FeedbackStates.test.tsx:185-203` to assert that hover/active/disabled rules do not reference `--button-outline-rest-bg`.
4. [P3, component-author] Optional: one JSDoc sentence on async controlled apps (N4), `src/components/molecules/AppSidebar/index.tsx:56-66`.
5. [P3, component-author, user-locked] Infinia-light on-yellow marker text (N3), `src/stories/molecules/FeedbackStates.realworld.stories.tsx:474-477`. A dark on-primary token would apply there.

## 1.0.0 release gate: CONDITIONAL PASS
Sprint 9 code is release-ready. Before `npm pack` / tag:
- **R1 (orchestrator):** add 1.0.0 release notes (RELEASES in `src/portal/data.ts`, currently 0.0.18 at `:10`/`:219`):
  - (a) AppSidebar collapsed-rail parent expands the rail and opens its submenu, and controlled apps receive `onCollapsedChange(false)` + `onExpandedChange`.
  - (b) PieChart slices are `role=button` only with `onSliceClick`. With `onActiveIndexChange` alone they are focusable `role=img`.
  - (c) Outline buttons inside FeedbackState / ErrorState / EmptyState / OfflineBanner action rows now rest on `--color-fill-surface`.
  - (d) The carried-over Sprint 8 lines: InputSearch default id is unique per instance; OfflineBanner slim root is `<div role="status">`.
- **R2 (orchestrator):** after `npm run build`, verify that the new side-effect CSS ships:
  - `dist/styles/components/charts/PieChart.css` exists;
  - the PieChart ESM chunk has its `import "./styles/…/PieChart.css"`;
  - `dist/index.css` / `dist/charts.css` contain `.ds-chart-pie-slice:focus-visible`.

  `scripts/inject-component-css.mjs` is metafile-driven and ChartTooltip.css proves the path, but this file is new.
- **R3 (orchestrator):** package.json is already `0.0.19` with no 0.0.19 RELEASES entry and no tgz in the bump plan. Reconcile so 1.0.0 is the next published version, and update the ConsolAINew `file:` specs to the 1.0.0 tarball, not 0.0.19 as the queued note says. During the upgrade, remove the now-redundant workaround at ConsolAINew `frontend/src/components/Layout.tsx:186-194` and confirm focus retention in Chrome.
- **R4 (user decision):** decide on N1, the dark outlineSecondary hover at 1.35:1. It is pre-existing and not a Sprint 9 regression, but it is a WCAG 1.4.3 failure on a core component in a shipped theme. Recommended: fix it before 1.0.0 (token-only, fix list #1, then re-check the 10-theme outline sweep). Alternative: ship with a documented known issue.
