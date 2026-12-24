# Handoff: orchestrator -> component-author (row 22a)

- **Task:** Fix low contrast in the 10 older themes (user approved 2026-12-23, as a separate web update), plus small leftovers.
- **Status:** ready

## Objective
Every text pair in the 12 themes reaches 4.5:1 (3:1 for large text) and every meaningful non-text pair 3:1 (field borders, focus, icons that carry meaning, selection), in rest, hover, active and selected states. Disabled and purely decorative parts are exempt; list what you exempt and why.

## How
- Measure first: all components and states in all 12 themes, from computed colours in the browser. Known examples: success button text 3.13; `secondary` button 2.55 in green and green-mist, down to 1.85 in one state; infinia field border 1.88. The mobile project keeps a list too (read only): `../common-componant-mobile/src/theme/theme.test.ts`.
- Change tokens, not components, wherever possible. Smallest change that passes: keep the hue, change lightness only. Do not change layout, sizes or brand logos. Atlas values stay as they are.
- If a brand's primary colour itself would have to change, prefer changing the text or border on it; if there is no other way, stop on that one and report it for the user.
- Add a contrast test over all themes so it cannot regress.

## Leftovers to include
- EmptyState and the other FeedbackStates: title and description must not depend on the app's CSS reset for margins.
- ThemeShowcase text for Atlas still says "borderless fields".
- The three optional P3 fixes in the last iterations of `_fleet/VERDICT-atlas-light.md` / `VERDICT-gap-closure.md` (padding rule in THEMES.md, striped selected rows, grouped header indent).

## Output format
- `_fleet/handoffs/21a-component-author-to-compliance-reviewer.md` with a before/after table per theme (token, old, new, ratio old, ratio new, where it shows), screenshots before/after in `_fleet/evidence/21a/`.

## Boundaries
- No version bump, build into the repo, pack, commit or new dependency. Export script only with `--out` in a temp folder. Leave ports 5179, 6006 and 8090 running. Do not edit `../common-componant-mobile`.

## Acceptance criteria
- Contrast test green for all 12 themes; full vitest and tsc green; nothing except the intended colours changes in the 10 older themes (compare stories against HEAD).
