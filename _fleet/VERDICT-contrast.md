# VERDICT: Contrast fixes in the older themes (ledger row 22r, iteration 1/3)

**Reviewer:** compliance-reviewer · **Date:** 2026-12-23 · **Scope:** row 22a, brief 21, handoff 21a.
**Current result: PASS (iteration 2, at the end of this file).** The rest of this section is iteration 1.
**Iteration 1: FAIL.** Accessibility FAIL (2 P1, 1 P2), Security PASS, Responsiveness PASS.
The claimed fixes are real and nothing unexpected changed. Two low spots were missed, one chart colour pair is new and too alike, and the guard test has gaps. Infinia changes are listed separately and do not count against the work.

## Checks run
| Check | Result |
|---|---|
| `npx vitest run --maxWorkers=2` | 4051/4051 in 108 files, exit 0; tsc exit 0 |
| Before / after at rest | All 774 stories, 12 themes, 1280px, computed styles. This covers every late edit: no source file is newer than the "after" build |
| Text contrast at rest | axe on the same 774 stories and 12 themes |
| Text contrast in hover and pressed, focus outline | 364 atom and molecule stories, 12 themes, up to 60 controls per story |
| Placeholders | 1608 measured in 12 themes, all 4.5:1 or better |
| Theme isolation | Every theme nested in every other, all tokens: 67,276 comparisons, 0 differences (token model of the test helper, not the browser) |
| Does the guard test catch mistakes? | 12 bad values put into a scratch copy of `tokens.css`, `src/design-system` tests run for each |

"Before" and "after" are the producer's Storybook builds (12:45, before the first edit, and 14:06). The comparison and scripts are mine.

## Accessibility: FAIL
- [FAIL] A3 Focus, **P1-1**: the "Show value" button in Input has no visible focus in any theme. `src/components/atoms/TextInput/TextInput.tsx:918` sets `all: "unset"` inline, which removes the outline. Tabbing to it in Chrome gives `outline: none`, `box-shadow: none`, and the field border returns to its rest colour. The Clear button at `:893` has the same code. Older than this work, but the brief asks for focus in all components.
- [FAIL] A4 Contrast, **P1-2**: in `dark`, a List title with `href` in a selected row is `#60a5fa` on the selected fill = **4.28:1** (13px, weight 600), `src/components/molecules/List/List.css:152`. The same link colour on a muted panel is 4.05:1 by token value (`--color-text-link`, `--color-brand-link`, used by Hyperlink and Breadcrumb). The producer fixed exactly this for link buttons (`#93c5fd`), not for links. Older than this work; no story shows it.
- [FAIL] A4 / 1.4.1, **P2-1, new in this work**: in `green` and `green-mist`, chart series 1 `#15803d` and series 6 `#1b722f` are almost the same green (colour difference about 6; under 10 is hard to tell apart). In a pie of six slices they touch. `dark` series 2 and 7 are also close (about 12). The test compares only the first four series (`contrast.test.ts`, "the first four chart series are different colours").
- [PASS] A4, everything else: no text below 4.5:1 in library components at rest, hover or pressed. Remaining axe hits are colours or plain links written in stories.
- [PASS] Focus outlines on library controls: none below 3:1. Atlas Select and Combobox use a transparent outline; border and halo show focus.
- [PASS] C6: no colour change leaks between nested themes.

## `contrast.test.ts`
- **It works for what it lists.** Undoing the success, field border, secondary button, chart 6, switch thumb, dark bar or outline badge fix makes it, or its neighbours, fail.
- **[P2-2] It misses pairs components use.** These bad values left all 1297 design-system tests green:
  - `--button-primary-focus-ring` `#eeeeee`: focus of Button, Switch, Slider, Table and search. The test checks only `--color-focus-ring`.
  - `--color-text-link` `#cccccc`: List links. This gap hid P1-2.
  - `--otp-box-border-color` `#eeeeee`: the OtpBox border in Infinia.
  - The first and last have good values today; only the guard is missing.
- **Named exceptions: all four justified.** Infinia light selection edge and tab line follow the relayed user decision and have a second cue. The Atlas light outline button is identified by its label, and the Atlas dark checked box by its check mark.
- **Exemptions in the handoff: accepted.**

## Security: PASS
- [PASS] B1 to B7: CSS values, class names, tests. No dependency, URL or HTML handling.

## Responsiveness: PASS
- [PASS] C1 to C7: no size change except the requested removal of browser margins in FeedbackStates, which also shows in the DataTable "no results" state. Narrow widths were not run again, as only colours changed.

## Atlas light and dark
No existing Atlas token was changed. What looks different, all from shared component fixes:
- Chart series 5 to 8. In dark also series 1, progress and slider.
- Dark top bar: title and outline buttons are now white.
- Filled and underlined fields and Calendar selects: firmer border; darker placeholder in light, lighter in dark.
- Calendar days outside the month are no longer faded; table sort icons are at full strength.

I found nothing unwanted here.

## Infinia: every visible change (user decision, not a failure)
Line numbers are in `src/design-system/tokens.css`. "Undo" = put the old value back, plus a named exception in `contrast.test.ts` where a pair falls below its limit.

| Where | Infinia light | Infinia dark | Undo (light / dark) |
|---|---|---|---|
| Field borders | `#bdbdbd` to `#8a8a8a` | `#5b5b5b` to `#757575` | `:1385` / `:1671` |
| Checkbox and radio border | same | same | `:1386` / `:1672` |
| Switch border, off | same | same | `:1387` / `:1673` |
| Checked checkbox and radio border | yellow to gold `#8c7400` | - | `:1601` |
| Switch on: knob, edge | white knob to black, new gold edge | - | `:1489`, `:1488` |
| Secondary button border: rest, hover, pressed | `#bdbdbd`, `#9e9e9e`, `#9e9e9e` to `#8a8a8a`, `#757575`, `#757575` | `#5b5b5b`, `#737373`, `#737373` to `#757575`, `#8a8a8a`, `#8a8a8a` | `:1443-1447` / `:1737-1742` |
| Neutral outline button border | `#bdbdbd` to `#808080` | `#5b5b5b` to `#808080` | `:1457` / `:1756` |
| Success button | `#039855` to `#03874c` | same | `:1463` / `:1762` |
| Warning button, pressed | `#b54708` to `#d35309` | - | `:1472` |
| Success and error colour (text, icons, badges, avatar dots) | `#039855` to `#038148`, `#d92d20` to `#d22c1f` | - | `:1416`, `:1420` |
| Warning edge, warning text | `#f79009` to `#d97e07`, `#ae6506` | - | `:1418`, `:1419` |
| Progress, slider, chart series 1 | **yellow to gold `#8c7400`** | - | `:1407` |
| Brand icon in IconBox | yellow to gold | - | `:1406` |
| Outline badge text | yellow to `#6b5900` | - | `:1552` |
| Calendar: selected day text, arrow hover and selected year | white to black, yellow to `#6b5900` | - | `:1583`, `:1584` |
| Chart series 2 to 8 | new, stronger set; 3 is now grey (2 and 4 follow success and error) | 6 to 8 only | `:1408-1412` / `:1695-1697` |
| Placeholder | `#757575` to `#6b6b6b` | `#757575` to `#8f8f8f` | set `--field-placeholder-fg: #757575` in each block |
| Dark top bar | title and outline buttons black to white; firmer search border; yellow focus ring | title and buttons black to white; firmer search border | `:1573`, `:1396` / `:1863`; the search border and buttons are in `AppTopbar.css` |
| Light top bar search border | `#e5e5e5` to `#8a8a8a` | `#363636` to `#757575` | `AppTopbar.css`, `--app-topbar-search-border` |
| Calendar days outside the month, sort icons | no longer faded | same | `Calendar.css:254`, `Table.css`; shared by all themes, so undoing only Infinia needs a new hook |
| Default ColorPicker swatches | see note below | see note below | `colorUtils.ts`, all themes |

- **Undoing all of it** is a token edit for most rows; the last three rows and part of the dark top bar need CSS or code.
- **My advice if the user wants some yellow back:** the visible brand change is progress, slider and chart 1 (`:1407`, one line). Undoing the black-on-black top bar title, the white-on-yellow selected day, or the white switch knob would bring back text or marks at 1.0 to 1.4:1.
- **Already there before, Infinia dark:** chart series 1 and 5 are both `#ffd400`, so in WaterfallChart "Total" and "Subtotal" look the same. Include it in the same question; the fix is one token (`:1694`).

## Ranked fix list
1. **P1-1** [component-author] Give the Show and Clear buttons in `TextInput.tsx:893` and `:918` a visible `:focus-visible` outline with `--color-focus-ring`. The inline `all: "unset"` must go, because no stylesheet rule can win over it. Add a test.
2. **P1-2** [component-author] In `dark`, lighten `--color-text-link` and `--color-brand-link` (`#93c5fd` passes for link buttons), and check info badges that use the same token.
3. **P2-1** [component-author] Change series 6 in green and green-mist, and preferably series 7 in dark. Extend the "different colours" test to all eight series, with Infinia dark 1 and 5 as a named exception until the user decides.
4. **P2-2** [component-author] Add to `contrast.test.ts`: `--color-text-link` and `--color-brand-link` on surfaces, rows and the muted fill; `--button-primary-focus-ring` on surfaces; `--otp-box-border-color` on the surface where it is set.
5. **P3** [component-author] Say in the handoff and release notes that the default ColorPicker swatches changed in every theme (`#28a745` to `#1b722f`, `#dc3545` to `#c12131`, `colorUtils.ts:44`). They are values an app stores, so a saved old colour no longer matches a swatch.
6. **User** Decide on the Infinia table above.

## Not verified
- Hover, pressed and focus were checked for contrast after the change, not compared with before. The producer's own four-state comparison ran before the last edits.
- Contrast of chart labels drawn on bars: checked by token values only.
- Open menus, dialogs and popovers outside the story root.
- Safari, Firefox, screen readers, real devices.

---

# Iteration 2: PASS

All five findings from iteration 1 are closed. No new P0, P1 or P2.

## Accessibility: PASS
- [PASS] A3 Focus on both Input buttons (P1-1). Reached with the real Tab key in all 12 themes: Show value (2 stories) and Clear (Input and InputSearch). The outline is 2px, sits inside the field and is not clipped. Lowest contrast is 4.63:1 (atlas-dark) for both buttons.
- [PASS] A4 Dark links (P1-2). Measured in Chrome: 6.03:1 in a selected List row, 5.72:1 on the muted fill. Links still underline on hover, so hover is still visible.
- [PASS] A4 Charts, 12 themes: series 1 is unchanged and equals the accent line; every series is at least 3:1 on the surface; labels inside are at least 4.5:1.
- [PASS] 1.4.1 Different chart colours (P2-1). My own calculation (CIEDE2000, with Vienot 1999 for colour weakness, a different method from the producer's): outside Infinia, no pair of the eight is below 10, and no neighbouring pair is below 14 with red or green weakness.
- [PASS] `--color-chart-total` resolves correctly in the browser in all 12 themes. It is grey in green and green-mist, and series 1 elsewhere. At least 4.55:1 on the surface, and clearly different from increase and decrease for normal sight everywhere.
- [PASS] Guard test (P2-2). Nine deliberate faults (focus ring, links, OTP border, series, total) were all caught.

## Security: PASS
- [PASS] B1-B7 Only CSS, colour values, one class name and tests changed. No new dependency.

## Responsiveness: PASS
- [PASS] C1-C7 247 affected stories compared with the build from iteration 1, 12 themes at 1280px: no size or position change caused by this work. Three PageHeader title widths differed, each in one theme only, and the theme varied from story to story. That is measuring noise; no PageHeader file changed.

## Infinia
No existing value changed. Both themes gain only the new `--color-chart-total` (`#8c7400` light, `#ffd400` dark), the same colour the Total bar had before.

## The "waiting for the user" list: agreed, none is a reason to fail
- **Infinia.** Agreed. Add one item to the question: in Infinia dark, the solid warning badge has white text on `#fec84b`, 1.55:1. It is older than this work, but it is unreadable and fails WCAG, so it should not stay as an exception for long. Chart 1 and 5 (Total and Subtotal) are also still the same yellow.
- **Pie, last slice next to the first.** Agreed. It depends on the number of slices, so no single order fixes it. PieChart also draws a 2px line between slices by default. Weak cases outside Infinia: dark 5 and 8 slices; green and green-mist 4, 6 and 8; blue-mist 5 and 7; atlas-light 7.
- **WaterfallChart increase and decrease.** Agreed, because colour is not the only cue: connector lines show the direction and the tooltip names the kind. It is still weak. With green weakness the difference is about 1 in both Atlas themes, 3 in Infinia dark and 8 to 10 elsewhere, and data labels are off by default. Showing a plus or minus label by default would solve it without changing any colour.

- **Also weak, not on the list:** Total and Subtotal in dark (4 to 6) and blue-mist (5 to 9) with red or green weakness. Each bar has its own name on the axis, so this is a note, not a defect.

## Fix list
1. **P3** [component-author] Put the ColorPicker and chart text from the handoff into the release notes at the next version. It is written but not yet in `src/portal/data.ts`.
2. **P3, optional** [component-author] The comment at `tokens.css:938` says 6.16 and 5.8; the measured values are 6.03 and 5.72.
3. **P3, optional** [component-author] TextArea, DatePicker and Input with a status show focus only by the text cursor (reported by the producer; I did not test it). WCAG 2.4.7 accepts a text cursor, so this passes; a border change would be clearer.
4. **User** Decide on Infinia, and on the plus and minus labels in WaterfallChart.

## Evidence
- vitest 4678/4678 in 108 files, tsc 0 errors, on the current source.
- Nested themes: 67,397 comparisons, 0 differences.
- axe text contrast in the 247 stories: one hit, a bare link written in the Card "with cover" story, not library code.
- Browser checks used the producer's Storybook build. `tokens.css` was edited after that build; token checks and tests ran on the current file.

## Not verified
- Safari, Firefox, screen readers, real devices.
- The 527 stories outside the affected group were not compared again.
- Forced-colours mode for the new button outline.
