# Handoff: component-author -> compliance-reviewer (Atlas props slice C, ledger row 19c)

- **Task:** Review `--radius-xl` plus the `rounded="6" | "xl"` (12px) step (Atlas #2), the new Button `variant="soft"` (Atlas #4), its use in ButtonGroup and SplitButton, and the `--text-display-*` tokens. Check accessibility, security, responsiveness and backward compatibility.
- **Status:** ready

## Objective
Check that the slice C tokens and props leave default rendering unchanged. Check that `variant="soft"` meets WCAG 2.2 AA (1.4.3 text, 2.4.7 / 1.4.11 focus, forced-colors) in all 10 themes, and that `"xl"` reaches Button, ButtonGroup, SplitButton, Input and InputSearch. Record the verdict in the slice C section of `_fleet/VERDICT-atlas-props.md`.

## Output format
Add a "Slice C" section to `_fleet/VERDICT-atlas-props.md`. Give Accessibility, Security, Responsiveness and Back-compat each a PASS or FAIL. Each finding needs `file:line` or a command with its output, plus a severity (P1-P3). Label style-only notes as optional.

## Sources and tools
- **Tokens:** `src/design-system/tokens.css`
  - `:90` `--radius-xl: 12px` (`--radius-card` is still 10px at `:88`)
  - `:100-105` `--text-display-size / -line-height / -weight`
  - `:566-577` `--button-soft-*`, in the second base block, which covers `:root`, `[data-theme]`, `.dark` and `.theme-*`
  - `:1459-1462` infinia-dark override of `--button-soft-bg`
  - `:1682-1689` rest `!important` rule, same pattern as secondary
  - `:1859-1880` the rest, hover, active and disabled rules
  - `:2256` `.btn-rounded-6` and `.btn-rounded-xl`
- **Button:** `src/components/atoms/Button/`
  - `Button.types.ts:15-16` new exported `ButtonRounded` union
  - `Button.types.ts:30-36` `"soft"` with JSDoc
  - `Button.types.ts:97-103` `rounded` JSDoc
  - `Button.config.ts:9,23,42` `soft` -> `btn-soft`
  - `index.tsx:50` `VALID_VARIANTS` gets `"soft"`. Without it, `data-variant` would fall back to `primary`.
- **ButtonGroup:** `ButtonGroup.css:44` (segment radius for 6/xl) and `:97-113` (`soft` added to the solid-divider list). `ButtonGroup.types.ts` JSDoc only. `ButtonGroupRounded` comes from `ButtonProps["rounded"]`, so it picks up 6/xl automatically.
- **SplitButton:** `SplitButton.config.ts:35` (`SPLIT_BUTTON_VARIANTS` gets `soft`). `SplitButton.types.ts` JSDoc only. `SplitButtonVariant` is `Exclude<ButtonVariant, …>`, so `soft` is allowed automatically.
- **TextInput:** `TextInput.types.ts:91-97` (union plus JSDoc) and `TextInput.utils.ts:19` (`roundedToCssCorner` maps 6/xl to `var(--radius-xl, 12px)`). InputSearch `SearchFieldRounded` comes from this union, so `fieldRounded="xl"` works. JSDoc is at `TextInputSearch/index.tsx:33`.
- **Stories:**
  - Button: `Soft` :449, `SoftVsGhostAndOutline` :458 (ghost, soft and outline side by side, plus disabled and loading), `RoundedScale` :493, and a soft swatch in `Variants` and `Disabled`. The argTypes options include soft, 6 and xl.
  - ButtonGroup: `Soft` :279, and xl in `Rounded`.
  - SplitButton: `SoftRoundedXl` :130, and xl in `Rounded`.
  - InputSearch: `FilledRounded` now uses `fieldRounded="xl"` for the first field, and the argTypes include 6 and xl.
- **Tests:**
  - `Button.test.tsx:310-367`: soft render, keyboard, disabled/loading, icon-only name, axe, 6/xl, defaults unchanged.
  - `Button.test.tsx:369-`: a tokens.css contract test that parses the CSS text.
  - `ButtonGroup.test.tsx:349-`: soft and xl cascade to a Menu-nested segment, plus CSS assertions for the divider and the radius.
  - `SplitButton.test.tsx`: `soft` added to the variant `it.each`, plus an xl test.
  - `TextInput.test.tsx:108-`: 6/xl and unchanged steps.
  - `TextInputSearch.test.tsx`: `fieldRounded="xl"` on the shell and on the integrated rail corners.
- **Commands:**
  - `npx vitest run src/components/atoms/Button src/components/molecules/ButtonGroup src/components/molecules/SplitButton src/components/atoms/TextInput src/components/atoms/TextInputSearch src/components/molecules/PageHeader` gives 162/162 (baseline 143/143).
  - `npx vitest run` gives 98 files, 2964/2964.
  - `npx tsc --noEmit -p tsconfig.json` gives 0 errors before and 0 after.
- **Contrast measurement:** `/private/tmp/claude-501/s/121840613138/scratchpad/contrast-soft/page.html` (tokens) and `group.html` (ButtonGroup seam and radius). Run them with headless Chrome using `--allow-file-access-from-files --dump-dom`. They render each value through a 1x1 canvas, so `color-mix()` resolves to real sRGB. The `tokens.css` copy there has the Google Fonts `@import` removed. Re-copy it if tokens change.

## Boundaries
- Slice C only. Rows 18 and 19a/b/d have their own sections in the same verdict file.
- `src/index.tsx` was not edited. The orchestrator wires it (see Open questions).
- Not changed, and out of scope: DatePicker, Select, Checkbox and RadioGroup `rounded` unions (they keep 0-5/pill); Modal and AlertDialog `confirmButtonVariant` / `cancelButtonVariant` unions (they don't offer soft); `PageHeader.css:55` comment (now stale).
- No version bump, build, pack or commit. Stop after the verdict.

## Context digest
- **Two names for 12px.** `"6"` continues the numeric scale (5 = 8px). `"xl"` matches the token name `--radius-xl`. They are aliases and emit different classes (`btn-rounded-6`, `btn-rounded-xl`) that share one CSS rule. A new exported type, `ButtonRounded`, holds the union.
- **Soft tokens are defined once, in the base block, and resolve per theme.** The values are `--button-soft-bg: var(--color-fill-muted)` and `--button-soft-text: var(--color-text-primary)`. Hover and active mix the text colour into the fill at 8% and 14% (`color-mix`, which the repo already uses for `--button-group-divider`). This darkens the fill on light themes and lightens it on dark themes, with no per-theme hex values. The base block also matches nested `[data-theme]` and `.dark`, so every theme resolves the values from its own fill and text. The only override is infinia-dark, where the fill is `--color-mist-60` (#2c2c2c), because its `--color-fill-muted` (#202020) is almost the same as the #191919 surface.
- **Border.** The border colour equals the fill in every state, so no border is visible, but the 1.5px box stays the same as the other filled variants. Heights are unchanged. In forced-colors mode the system draws the border.
- **Soft in ButtonGroup and SplitButton counts as solid.** Its border matches its fill, so the -1.5px overlap hides the seam. That is why `soft` gets the `--button-group-divider` `::before` line (currentColor at 35%). The divider is decorative and has 2.24-3.07:1 against the fill.
- **Display tokens.** `--text-display-size: 1.75rem` did not collide with anything (grep shows no `--text-display*` in src, docs or .storybook). I added `-line-height: 1.3` and `-weight: 500` because h1 and h2 pair size, weight and line-height. No component reads the two new pair tokens: PageHeader `lg` uses the h1 line height and its own `titleWeight`, so nothing renders differently. PageHeader `titleSize="lg"` now resolves to the token, at the same 28px it had as a fallback.
- **Defaults are unchanged.** Button still defaults to `primary` and `btn-rounded-md` (test "default variant / radius are unchanged"). TextInput still defaults to `"3"` (test "existing rounded steps are unchanged").

### Soft variant contrast (Chrome, tokens.css resolved per theme)
| theme | rest bg | text | text/rest | text/hover | text/active | hover / active bg | fill vs surface | fill vs page | focus ring vs page | ring vs surface | disabled text/bg (exempt) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| classic / blue / custom | #f5f5f5 | #0d0d0d | 17.83 | 15.00 | 13.24 | #e2e2e2 / #d5d5d5 | 1.09 | 1.21 | 4.22 | 5.57 | 1.92 |
| green | #f5f5f5 | #0d0d0d | 17.83 | 15.00 | 13.24 | #e2e2e2 / #d5d5d5 | 1.09 | 1.21 | 14.72 | 19.44 | 1.92 |
| dark | #374151 | #f3f4f6 | 9.37 | 7.51 | 6.33 | #464f5e / #515a68 | 1.42 | 1.72 | 6.98 | 5.77 | 2.13 |
| mist | #e0e0e0 | #0d0d0d | 14.72 | 12.48 | 10.91 | #cfcfcf / #c2c2c2 | 1.26 | 1.13 | 4.75 | 5.33 | 1.59 |
| blue-mist | #e0e0e0 | #0d0d0d | 14.72 | 12.48 | 10.91 | #cfcfcf / #c2c2c2 | 1.26 | 1.13 | 4.87 | 5.46 | 1.59 |
| green-mist | #e0e0e0 | #0d0d0d | 14.72 | 12.48 | 10.91 | #cfcfcf / #c2c2c2 | 1.26 | 1.13 | 4.58 | 5.13 | 1.59 |
| infinia-light | #f5f5f5 | #111111 | 17.32 | 14.71 | 12.87 | #e3e3e3 / #d5d5d5 | 1.09 | 1.09 | 6.88 | 6.88 | 2.31 |
| infinia-dark | #2c2c2c | #ffffff | 13.97 | 10.86 | 8.86 | #3d3d3d / #4a4a4a | 1.26 | 1.35 | 13.19 | 12.28 | 2.95 |

The focus ring is the existing Button outline (2px, offset 2px), drawn on the page or surface and not on the fill. The lowest value is 4.22:1, so it passes 1.4.11 and 2.4.7. In Chrome, the real `.btn-base.btn-soft` computed rest bg and text match the tokens in all 10 themes (`true` column in the script output). In Chrome, `btn-rounded-xl` and `btn-rounded-6` both compute to 12px. In the ButtonGroup check (classic, dark, mist and infinia-dark), the outer radii are 12px and the inner radii 0, and the divider is 1px at text colour / 0.35.

The fill against the surface is 1.09-1.72:1. The design asks for a borderless fill, like ghost. The text label identifies the button, and WCAG 1.4.11 does not require a button to have a visible boundary. Please judge whether this is acceptable.

### Self-check (QUALITY_CHECKLIST A / B / C)
- **A1 keyboard:** native `<button>`, unchanged. Test `Button.test.tsx` "soft: click and keyboard activate" covers Enter and Space, and also checks that disabled and loading block activation.
- **A3 focus:** `tokens.css:1770-1773` (`--button-primary-focus-ring`, which uses `--color-border-focus` / `--color-focus-ring`). Forced-colors Highlight is at `:1631`. Ratios are in the table.
- **A4 contrast:** text on rest, hover and active is at least 6.33:1 in every theme (table). Disabled is exempt.
- **A forced-colors:** the soft border is a real 1.5px border (`tokens.css:1861-1865`), so the system border colour gives a boundary. The ButtonGroup divider uses ButtonText (`ButtonGroup.css` forced-colors block).
- **A target size:** heights are unchanged (Button tiers). This slice adds no regression.
- **A10 names / axe:** axe reports 0 violations on soft rest, disabled, and icon-only + xl (`Button.test.tsx` "soft has no axe violations"). The icon-only name test passes. The story-wide a11y harness also ran the 5 new stories, and the full run is green.
- **B1-B7:** no `dangerouslySetInnerHTML`, `eval`, `new Function` or inline handler strings in any touched file. No overlay changes. The `href` sanitisation is untouched.
- **C responsiveness:** no widths were added. The only hard-coded px values are `var()` fallbacks (`12px`), which follow the existing pattern. Dark and mist are in the table. Motion: soft uses the existing `btn-base` colour transition, which only changes colour and does not move anything.
- **Legacy names:** none of AppShell, Avatar, Tooltip, TextInput or Card `variant="outlined"`/`"filled"` appear in the new code. TextInput is only touched inside its own component dir.

## Failed approaches
- My first selector-scope test used `lastIndexOf("{")` on the raw CSS. A comment between the selector and the declaration broke it. The test now strips comments and matches whole rules, as `src/design-system/darkThemeFills.test.ts` does.
- `getComputedStyle` returns `color(srgb …)` for `color-mix`, so the older 16a contrast script's `rgb()` regex cannot parse it. The new script paints each colour into a canvas and reads the pixel back.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/design-system/tokens.css | radius-xl, display tokens, soft tokens and rules, rounded-6/xl | final |
| src/components/atoms/Button/{Button.types.ts,Button.config.ts,index.tsx,Button.stories.tsx,Button.test.tsx} | soft variant, `ButtonRounded`, stories, tests | final |
| src/components/molecules/ButtonGroup/{ButtonGroup.css,ButtonGroup.types.ts,ButtonGroup.stories.tsx,ButtonGroup.test.tsx} | xl segment radius, soft divider, story, tests | final |
| src/components/molecules/SplitButton/{SplitButton.config.ts,SplitButton.types.ts,SplitButton.stories.tsx,SplitButton.test.tsx} | soft in variants, xl, story, tests | final |
| src/components/atoms/TextInput/{TextInput.types.ts,TextInput.utils.ts,TextInput.test.tsx} | 6/xl in union and resolver | final |
| src/components/atoms/TextInputSearch/{index.tsx,TextInputSearch.stories.tsx,TextInputSearch.test.tsx} | xl doc, story, test | final |

## Acceptance criteria
- With no new props, Button renders `btn-primary btn-rounded-md`, Input and InputSearch keep `var(--radius-base, 4px)`, and the ButtonGroup outer radius is still `--radius-md`.
- `variant="soft"` text is at least 4.5:1 on rest, hover and active, and the focus ring is at least 3:1 against the adjacent colour, in all 10 themes. Verify in Storybook (`Atoms/Button/Soft Vs Ghost And Outline`, `Molecules/ButtonGroup/Soft`, `Molecules/SplitButton/Soft Rounded Xl`, `Atoms/InputSearch/Filled Rounded`) at 375, 768 and 1440 in at least light, dark, mist and infinia-dark.
- The slice vitest run passes 162/162, the full run passes 2964/2964, and tsc reports 0 errors.

## Open questions
- **Orchestrator: barrel wiring for `src/index.tsx`.** Replace line 195 with:
  ```ts
  export type { ButtonProps, ButtonRounded } from "./components/atoms/Button/Button.types";
  ```
  Optional: also export the variant union for consumers, `export type { ButtonVariant } from "./components/atoms/Button/Button.config";`. It is not exported today, so check that nothing else already exports the name `ButtonVariant`.
- **Docs (out of slice).** Add `soft` and `rounded="xl"` to the AGENTS.md "Button — intent → props" table. The `PageHeader.css:55` comment ("until tokens.css defines --text-display-size") is now stale.
- **Possible follow-up (P3).** Allow `soft` in Modal and AlertDialog `cancelButtonVariant`, and allow `"6"`/`"xl"` in Select and DatePicker `rounded`, so form controls next to an xl InputSearch can match.
- **Full-suite count before this slice.** The count was not captured after 19d landed. The full count rose by 19 slice tests plus the a11y-harness entries for the 5 new stories, which puts the earlier count at about 2940.
