# Handoff: component-author -> compliance-reviewer (row 21b: RunSteps, Presence)

- **Task:** Generic progress and presence components: `RunSteps`, and `PresenceCursor`, `SectionLock`, `ChangeMarker`.
- **Status:** ready for review; not exported yet (barrel, token, gallery and docs wiring belong to 21c)

## Objective
Review `src/components/molecules/RunSteps/` and `src/components/molecules/Presence/` against brief 20 (slice 21b) and checklist A/B/C.

## Output format
- Section "21b" in `_fleet/VERDICT-gap-closure.md`: PASS / FAIL per dimension, each defect with `file:line` or a command and its output.

## Sources and tools
- Brief: `_fleet/handoffs/20-orchestrator-gap-closure-brief.md`. Gap ids A4 and A5 in `docs/design-system/ATLAS_GAPS.md`.
- `npx vitest run src/components/molecules/RunSteps src/components/molecules/Presence`
- Stories on the user's Storybook (port 6006, do not stop it): `design-system-molecules-runsteps--*`, `design-system-molecules-presence--*`, with `&globals=theme:<name>`.

## Boundaries
- Not in 21b: `src/index.tsx`, `tokens.css`, `src/portal/*`, docs, existing components.
- No build, version bump, pack or commit.

## Context digest
- **Results:** own tests 37/37 (RunSteps 24, Presence 13); `npx tsc --noEmit -p tsconfig.json` exit 0. Full suite 3362/3364. Both failures are in `src/portal/components/dashboardData.test.ts`: the new stories of 21a and 21b are not in the gallery, and `portal-stats.json` counts 44 component folders instead of 49. 21c clears both.
- **The count means finished steps.** "Working on it · 2 of 4" = 2 done, not "on step 2". This stays correct when steps run in parallel. `labels.progress` can change it.
- **Run status is derived** from the steps, with a `status` override. `label` is a plain string because it is announced; rich content goes in `detail`.
- **Announcements:** status changes only, never on mount, one message per 3 s (`announceInterval`), changes in between merged. The percent bar is `aria-hidden` and the number is text, because some screen readers beep on each progressbar update.
- **Auto-collapse** (opt-in) runs only when the run ends as `done`. A failed run stays open, and so does a list holding focus. The approval slot stays visible when collapsed.
- **Cursor name colour is pure CSS:** black or white is chosen from the colour's luminance (`Presence.css:76`), so `var()` colours follow the theme. The worst case is 4.58:1. Browsers without relative colours get the inverse surface instead (9.37:1 or better).
- **Cursors are `aria-hidden` by default** and never live. `SectionLock` is static unless `live="polite"`. It informs only; the app must make the section read-only.
- **After "Mark reviewed"** the button is gone, so focus moves to the block and a polite message is announced.

### For 21c: barrel lines (`src/index.tsx`)
```ts
export { default as RunSteps } from "./components/molecules/RunSteps";
export { PresenceCursor, SectionLock, ChangeMarker } from "./components/molecules/Presence";
export type { RunStepsProps, RunStep, RunStepStatus, RunStepsLabels, RunStepsProgress } from "./components/molecules/RunSteps";
export type { PresenceCursorProps, PresenceCursorSide, PresenceCursorAlign, SectionLockProps, SectionLockLabels, ChangeMarkerProps, ChangeMarkerLabels } from "./components/molecules/Presence";
```

### For 21c: token request
| Token | Default, all themes | Atlas light | Atlas dark | Used at |
|---|---|---|---|---|
| `--color-bg-changed` | `var(--color-fill-muted)` | `#EFEDE9` (Figma, gap A8) | `#2A2522` (proposal; equals its `--color-fill-muted`) | `Presence.css`, `.ds-change-marker` |

- On `#EFEDE9`: primary text 16.57, caption 5.12, gutter 6.41. Do not put tertiary text on it (4.43).
- `--color-avatar-1..8` (already in 21c) can be passed as `PresenceCursor color`. No other token is needed.
- Also needed: gallery entries and previews, regenerated `portal-stats.json`, inventory docs.

### Self-check
- **A1 keyboard:** native buttons, `RunSteps/index.tsx:125`; Tab, Enter and Space verified in Chrome.
- **A2 targets:** 44px on touch, measured in Chrome: `RunSteps.css:192`, `Presence.css:204`. With a mouse the summary is 32px, and the review button is a `sm` Button (28px in the Atlas themes). Both are above the 24px of WCAG 2.5.8 and below the checklist's 44px, as in `Alert`.
- **A3 focus:** `RunSteps.css:53`, `Presence.css:176`; ring 4.22:1 or better.
- **A4 contrast,** lowest of 12 themes on both surface and page: pending 4.55, done 5.30, failed 5.41, running 13.34, marker caption 4.71, gutter 5.08, default caret 4.76, cursor names 4.69 over 9 test colours. Each state has its own icon shape and a hidden status word.
- **A4, please judge:** the change shading alone is faint (1.05:1 in atlas-light until the token lands, then 1.14). The gutter bar and caption carry the meaning.
- **A9 motion:** `RunSteps.css:198`, `Presence.css:210`; reduced motion checked in Chrome for the cursor. The spinner is the existing `Spinner`.
- **A10:** live regions `RunSteps/index.tsx:173`, `Presence/index.tsx:207`; decorative icons `aria-hidden`. axe: 0 violations in jsdom, and 0 over 96 Chrome runs (4 stories x 12 themes x 2 backgrounds).
- **B security:** text nodes only, no HTML injection, no URL props, no new dependency. `color` is set as a CSS custom property through React `style`.
- **C responsive:** no page overflow at 375 / 768 / 1440 for 9 stories in classic, dark, infinia-light, atlas-light, atlas-dark. Forced colours checked by screenshot.
- **Not tested:** real screen readers (VoiceOver, NVDA), Safari, Firefox, right-to-left layout. `ATLAS_GAPS.md` gives no measurements for A4 / A5, so spacing and sizes are my choices from existing tokens.

## Failed approaches
- `--color-selected-indicator` for the gutter was 1.31:1 in infinia-light, and `--color-theme-primary` for the caret 1.43:1 there (yellow). Both now use `--color-state-selected-text`.
- A separator span holding its own spaces inside `aria-hidden` made the accessible name "Working on it2 of 4". The spaces now sit outside it.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/components/molecules/RunSteps/` | component, announcer hook, CSS, stories, tests | final |
| `src/components/molecules/Presence/` | three components, CSS, stories, tests | final |

## Acceptance criteria
- Every 21b requirement in brief 20 is confirmed or has a cited defect.
- After 21c wiring, the full suite passes and the four components import from the barrel.

## Open questions
- Designer: confirm that "2 of 4" should count finished steps, and confirm the dark changed-text value.
