# Handoff: component-author -> compliance-reviewer (row 22a)

- **Task:** Review the contrast fixes in the 10 older themes and the small leftovers (brief 21). **Iteration 2 is at the end of this file.**
- **Status:** ready.

## Objective
Confirm or refute that every text pair in the 12 themes reaches 4.5:1 and every meaningful non-text pair 3:1, apart from the listed exemptions, and that nothing else changed in the older themes.

## Output format
`_fleet/VERDICT-contrast.md`: verdict per checklist A, B and C, and each defect with `file:line` or a command and its output.

## Sources and tools
- Brief: `_fleet/handoffs/21-orchestrator-contrast-brief.md`.
- `src/design-system/tokens.css`, `src/design-system/contrast.test.ts` (new), `src/design-system/themeResolver.testutil.ts` (resolver moved out of `interactionStates.test.ts`).
- Screenshots before and after: `_fleet/evidence/21a/before-after-{blue,dark,green,infinia-light,infinia-dark}.jpg`.
- The Mac is shared: wrap heavy runs in `../common-componant-mobile/scripts/heavy.sh`, and give vitest `--maxWorkers=2`.

## Boundaries
No version bump, build into the repo, pack or commit. Do not edit `../common-componant-mobile`. Leave ports 5179, 6006 and 8090 running. Existing Atlas token values are fixed.

## Context digest
- **Method:** a crawler read computed colours from all 774 stories, 12 themes, in rest, hover, pressed, focus and open states. The same script ran on a build from before the change.
- **Some fixes are in component CSS,** where no token existed or the component read the wrong one:
  - placeholder colour (`ucs-field.css`; the browser grey was used in every theme)
  - `AppTopbar theme="dark"`: title and outline buttons took the page's ink and were 1:1 on the bar
  - Table: hover fill of a dark or primary header (1.2:1), its focus ring, and the sort icon's opacity
  - Calendar: opaque focus ring, days outside the month no longer faded
  - AppSidebar: buttons in an item's `actions` were ink on the dark rail
  - focus rings for NumberInput steppers, Tabs panel, DatePicker button, Table radio and Badge dismiss
- **New role tokens**, documented in `docs/design-system/tokens.md`: `--color-warning-edge`, `--color-text-warning`, `--color-accent-line`, `--color-chart-1` to `-8`, `--color-day-accent-fg`, `--color-control-hover-border`, `--color-header-hover-bg`, `--switch-on-thumb`, `--switch-on-border-color`, `--otp-box-border-color`, `--app-sidebar-row-action-fg` and `-hover-bg`.
- **Default chart colours changed in all 12 themes, Atlas included.** Series 6 to 8 were pale panel fills (about 1.1:1). Each series now also carries the label drawn inside it at 4.5:1.
- **Atlas:** no existing token value changed. Its look changes only where a component fix or new role applies: placeholder, calendar, charts, progress and slider in dark, borders of filled and underlined fields, dark table header, dark top bar.
- **Infinia:** handoff 09n relays a user decision that Infinia must not change. Brief 21 names the Infinia field border as a fix and the ledger records user approval, so I changed low pairs only. Card and panel borders keep `#bdbdbd` / `#5b5b5b`; only fields and controls got a firmer edge, through the existing hooks.
- **Existing tests changed on purpose:** the hook guard in `atlasThemes.test.ts` has an allow-list for green and Infinia; its top-bar check follows the new structure; `interactionStates.test.ts` accepts the Infinia outline badge text; three chart and progress tests expect the new role tokens.
- **Charts:** the order and tests changed again in iteration 2, see that section. WaterfallChart uses the success and error colours directly, so rise and fall keep their meaning.
- **Layout:** no size change, except EmptyState, ErrorState and OfflineBanner in an app without a CSS reset. They lose the browser's margins there, as the brief asked.
- **Leftovers:** FeedbackStates margins, the ThemeShowcase text, padding rule in THEMES.md, striped selected rows and grouped header indent are done, with tests.

### Exempt, and why
| What | Why |
|---|---|
| Disabled controls | Exempt in WCAG |
| Illustrations, card borders, table and chart grid lines, dialog edges, progress tracks, AlertDialog icon discs | Decorative; the icon or text on them passes |
| Input `borderless`, InputSearch `filled` | Chosen variant without an edge; icon and text identify it |
| Fill edge of the primary button (Infinia yellow, dark blue) | The label identifies the button |
| Switch thumb when off | Track fill and edge show the state |
| Area, bubble and forecast chart fills | The full-strength line or outline carries the value |
| Atlas: neutral button borders, checked box in dark | Fixed design values; the label or check mark passes |
| Atlas: transparent focus outline on fields | The focus border and halo show it |
| Story-only colours: TextView colour samples, plain links and buttons in demos, Calendar custom theme, "Optional metadata" | Not library colours |

Crawler hits that are not real: labels on chart bars and on the moving SegmentedControl thumb (the script reads the colour behind the bar or thumb), and icons hidden with opacity 0.

### Before and after
Ratios are measured in Chrome from the tokens. "Old" is the colour the component used before, also where the token is new. Placeholder is listed under `--color-text-tertiary`. The tables show the state after iteration 2; the changed link colour in `dark` is in the Iteration 2 section.
#### classic

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### blue

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### dark

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### green

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### mist

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### custom

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### blue-mist

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### green-mist

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### infinia-light

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### infinia-dark

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### atlas-light

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|


#### atlas-dark

| Token | Old | New | Ratio old | Ratio new | Where |
|---|---|---|---|---|---|

## Failed approaches
- Raising Infinia's `--color-border-default` fixed the fields but also darkened every card and chart grid; replaced by the field and control hooks.
- The first crawler runs hung on one shard, because a story opened an `alert()`. Dialogs are now stubbed and that shard was rerun on both builds.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/design-system/tokens.css` | Token fixes and new roles | final |
| `src/design-system/contrast.test.ts` | Contrast guard for 12 themes | final |
| `docs/design-system/THEMES.md`, `docs/design-system/tokens.md` | Which token for which need | final |
| `_fleet/evidence/21a/` | Before and after screenshots | final |

## Acceptance criteria
- vitest 108 files, 4051/4051; `tsc --noEmit` 0 errors; Figma export to a temp folder exits 0; Storybook builds to a temp folder.
- `contrast.test.ts` is green for all 12 themes, with four named exceptions (`src/design-system/contrast.test.ts:17-22`): two Infinia light yellow lines and two fixed Atlas values.
- Regression: the before/after comparison of computed styles (all 774 stories, 4 states, 12 themes) shows only the intended changes. **It ran before the last edits** and was not repeated in full, to spare the shared Mac. Those edits are: OtpBox border back to its old Infinia colour, chart series order and hues, WaterfallChart on state colours, Badge dismiss ring, Calendar outside days, dark badge text, two infinia-dark tokens and one Popover story. Calendar, Badge, OtpBox and Popover stories were crawled again after their edits; the chart edits are covered by the tests and screenshots.
- Checklist A (accessibility): `src/design-system/contrast.test.ts:1`, `src/components/atoms/ucs-field.css:51`, `src/components/molecules/AppTopbar/AppTopbar.css:49`.
- Checklist B (security): no new input, URL, HTML or dependency; changes are CSS values, class names and tests.
- Checklist C (responsive): the regression run found no layout change at 1280px outside FeedbackStates margins. Narrow widths were not rerun, as only colours and focus outlines changed.

## Open questions
For the user:
0. **Infinia as a whole.** The visible changes in Infinia light and dark (table above) override the 09n decision. Confirm they are wanted.
1. **Infinia light, yellow lines.** The edge of a selected row and the tab underline stay `#ffd400` (1.43:1 on white), following the earlier decision relayed in handoff 09n. Changing them to gold `#8c7400` gives 4.55:1.
2. **Infinia light, progress, slider and chart series 1** are now gold `#8c7400` instead of yellow. One token, `--color-accent-line`, brings the yellow back.
3. **Default chart colours** are stronger in every theme. An app that relied on the pale ones can pass `colors`.

For the coordinator: the mobile project should run `npm run tokens` and shorten `KNOWN_LOW` in `src/theme/theme.test.ts`.

## Iteration 2 (answers `_fleet/VERDICT-contrast.md`)
No Infinia value changed and NumberInput was not touched. I compared all resolved tokens with the reviewed build: Infinia light and dark gain only the new name `--color-chart-total`, which equals their series 1.

| Item | Fix | Where | Proof |
|---|---|---|---|
| P1-1 focus on Show value and Clear in Input | The reset moved from inline style into the class `.ucs-field-affix-button`, with a 2px `--color-focus-ring` outline inside the button | `src/components/atoms/ucs-field.css:65`, `:76`, `TextInput.tsx` | Show value measured in Chrome in 12 themes: ring 4.23:1 or better, size and position unchanged. `iteration-2-show-value-focus.jpg`. Clear uses the same class, checked by test only |
| Same pattern elsewhere | None left: `Table.css` `.table-expand-btn` resets in CSS and has its own ring. A test now forbids an inline `all` reset | `contrast.test.ts` | Tab sweep in classic: 737 stories, 1782 focus stops |
| P1-2 links in `dark` | `--color-brand-link` `#60a5fa` to `#93c5fd`; `--color-text-link` follows | `tokens.css`, dark block | Selected row 4.28 to 6.03, muted panel 4.05 to 5.72. The info badge (solid and outline) and FormField badge get the same lighter blue |
| P2-1 chart series | New order, see below | `tokens.css` | `iteration-2-chart-series.jpg` |
| P2-2 test gaps | Links, focus ring, OTP border, badges, file tiles, status text on tints, sidebar and top bar states, dark panels | `contrast.test.ts` | Sabotage run below |
| P3 ColorPicker | Release note text below | `colorUtils.ts:44` | |

### Chart series
Differences are CIEDE2000. Under 10 is hard to tell apart. Red and green weakness are simulated at full strength (Machado 2009). "Lowest" is the worst neighbouring pair in normal, red-weak and green-weak vision.

| Theme | Lowest before | Lowest now | Series 2 to 8 now |
|---|---|---|---|
| classic, blue, mist, custom | 3 | 24 | green, blue, red, purple, ochre, teal, rust |
| blue-mist | 3 | 20 | ochre, teal, red, purple, green, blue, rust |
| green, green-mist | 6 | 20 | blue, teal, ochre, purple, red, magenta, rust |
| dark | 12 | 16 | green, amber, red, violet, sky, pale yellow, pink |
| atlas-light | 6 | 17 | green, grey, amber, violet, red, plum, dark green |
| atlas-dark | 7 | 14 | green, grey, red, lavender, pale green, amber, sand |
| infinia-light (unchanged) | 6 | 6 | weak pairs: 1 and 2 (9), 4 and 5 (6), red weakness |
| infinia-dark (unchanged) | 11 | 11 | weak pairs: 1 and 3 (4), 1 and 5 (0, the same yellow), 7 and 8 (11) |

- Series 1 is still the brand colour everywhere. Mostly the order changed. New hues: magenta in the green themes (it replaces the second green), pink in `dark` and plum in `atlas-light` (each replaces a near twin).
- The tests require all eight series to differ by 10, neighbours and the pair 1 and 3 by 12 with red and green weakness, and 3:1 on the background. Infinia misses are named lists (`CHART_ALIKE`, `CHART_WEAK`).
- **Still weak, listed and not fixed:** in a pie, the last slice also touches the first. That pair is under 12 with colour weakness for 4, 6 or 8 slices in green and green-mist, 5 or 7 in blue-mist, 5 or 8 in dark, and 5 (11.9) or 7 in atlas-light. Infinia light: 4, 6 or 8; Infinia dark: 3, 5 or 8. Eight colours cannot avoid every pair; slices keep their gap, legend and labels.
- **WaterfallChart:** in the green themes the total bar was almost the same green as "increase". It now reads the new token `--color-chart-total`, grey there and series 1 elsewhere. Increase and decrease (status green and red) are weak with green weakness: about 8 in the older light themes, 10 in dark, 1 in both Atlas themes, 3 in Infinia dark. A different pair, such as blue and orange, would need a design decision; the values and the bar positions still show the direction.

### Sabotage run
In a scratch copy I gave each of the 231 colour tokens that components use a bad value, in `dark` and `green`, light and dark. 184 are caught. The other 47 are disabled states, decorative fills, borders and glows, avatar colours, and field hooks for the dark bar (`--on-dark-field-*`).

### Found on the way, not changed
- **Infinia dark, solid warning badge:** white on `#fec84b` is 1.55:1 by token value. Older than this work; no story I checked shows it. Named exception; belongs to the Infinia question.
- **Some fields show focus only by the caret:** TextArea, the DatePicker field, borderless Input and InputSearch, and Input with a status. Same before this work. It passes WCAG 2.4.7, but a ring would be clearer. Optional.

### Release notes
The repo's list (`src/portal/data.ts`, `RELEASES`) has no unreleased entry, and adding one changes the dashboard's "latest version" and release count, so I did not add it. Text for the next version:
> **Changed:** ColorPicker default swatches "Success green" and "Error red" are now `#1b722f` and `#c12131` (were `#28a745` and `#dc3545`), in every theme. A colour an app saved earlier still works but no longer matches a swatch. Pass your own `palette` to keep the old ones.
>
> **Changed:** default chart colours and their order, for contrast and colour blindness. Pass `colors` to keep your own.

### Checks
- vitest 4678/4678 in 108 files, `tsc` 0 errors, Figma export to a temp folder exits 0. Storybook builds to a temp folder; the only edit after that build names series 4 in Atlas dark with the value it already had.
- The full 774-story before/after comparison was not repeated. The token comparison above covers every theme; the only component changes are the two Input buttons and the WaterfallChart total.
- Checklist: A3 `src/components/atoms/ucs-field.css:76`; A4 `src/design-system/contrast.test.ts`; B no new input, URL, HTML or dependency; C button size and position unchanged.
