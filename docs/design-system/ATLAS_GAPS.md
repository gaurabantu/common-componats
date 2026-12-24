# Atlas gap report: Figma vs library

Checked 2026-12-22 against the Figma file "BS test" (Atlas Design System, Light v0.1), the library source, and `testingAtlas` running in Chrome. The Atlas themes are still in compliance review, so section C may change.

**Status, 2026-12-22, awaiting compliance review (row 21r), not released:** closed in the library: A1 to A8, B4, B5, B6 (`width`, `SidePanel`), B10 to B15, C1 to C4, and E2 (`native/` files). The avatar set (A7), the image and other file colours, and the dark raised and changed values were confirmed on 2026-12-23.

**Selected items, decided 2026-12-23:** a grey fill alone is too faint (about 1.2:1 light, 1.5:1 dark). In both Atlas themes a selected List row now also shows a check mark at its end (`#414CA5` light, `#AFBAFF` dark),, a selected Table row without a checkbox the same check mark at the start of its first column, and a selected Card a 1px blue border (`#414CA5` light, `#919CF5` dark). **To do in Figma:** add the check mark to the selected List row (at the end) and to the selected Table row (at the start of the first column, 16px mark plus 16px gap, the space kept on every row and in the header), and the border to the selected Card. Table rows with a checkbox need no second mark. Until then the file and the library differ.

Open: everything else.

**Priority:** High = blocks a screen or causes wrong builds · Medium = visible mismatch or rework · Low = polish.

## A. In Figma, missing from the library

| # | Gap | Problem it causes | Fix | Owner | Priority |
|---|---|---|---|---|---|
| A1 | **Composer** (empty, with attachment; Send becomes Stop) | No chat screen can be built from the library; each developer makes their own | New component | Developer | High |
| A2 | **Chat message** (person bubble, Atlas plain reply, reply actions) | Same | New component | Developer | High |
| A3 | **Attachment card** (5 file types x 2 layouts) and image attachment (3 sizes) | Same, plus file colours typed by hand | New component and `file-*` colour tokens | Developer | High |
| A4 | **Running status** (done, running, coming up, failed) | Long tasks shown differently on each screen. `Stepper` and `Timeline` exist but are not this design | New component | Developer | High |
| A5 | **Presence and co-editing** (cursor, Atlas lock, change marker) | Shared editing has no standard look | New component, after A1 to A4 | Developer | Medium |
| A6 | **White raised surface** `#FFFFFF` (`bg/raised`) used by the composer | Not in the Atlas theme, so it gets hard-coded and breaks in dark | Add a token; choose its dark value | Both | High |
| A7 | **Avatar colours**: 4 initials colours, hard-coded in Figma | People get random colours; no dark versions | Define an `avatar/1-8` set in Figma, then add tokens | Designer first | Medium |
| A8 | **Changed-text shading** `#EFEDE9`, hard-coded in Figma | No dark version | Name it `bg/changed`, then add a token | Designer first | Low |
| A9 | **Icons**: Figma uses Phosphor; the library ships no icon set | Developers pick other icons, so shapes and weights differ | **Decided 2026-12-22:** no icon package in the library; each app passes its own icons to the `icon` props | App developer | High |

## B. In both, but different

| # | Component | Figma | Library | Problem it causes | Fix | Priority |
|---|---|---|---|---|---|---|
| B1 | Button default size | 36px | 44px | A plain `<Button>` is too tall | Use `size="md"` | High |
| B2 | Search default size | 44px | 28px | Search does not line up with other fields | Use `size="md"` | High |
| B3 | Switch default size | 20px | 22px | Slight mismatch | Use `size="sm"` | Low |
| B4 | Form modal width | 720px | 400, 480, 560, 800 or 1140 | No size matches | Add a 720 size | High |
| B5 | Confirm modal width | 440px | 400 or 480 | No size matches | Add a 440 size, or accept 480 | Medium |
| B6 | Side panel | 360px; content shrinks beside it | 320 or 400px; opens over the page | Panel covers content that should stay visible | Add 360 and a docked mode | High |
| B7 | Toast position | Bottom centre, one at a time | Bottom right, up to 3 | Toasts appear in the wrong place | Set `position="bottom-center"` and `max={1}` | Medium |
| B8 | Tooltip delay | About 500ms | 300ms | Tooltips feel too eager | Set `delay={500}` | Low |
| B9 | Avatar | Rounded square, 20 / 24 / 28 / 32px | Circle, 40px | Wrong shape by default | Set `shape="rounded"` and `size` | Medium |
| B10 | Icon tile | 40px on cards, 48px on form modals | 28, 36, 44 or 56px | Neither size exists | Add 40 and 48 | Medium |
| B11 | Tab hover | Text darkens, no fill | Grey fill `#F0EFED` | Hover differs from the design | Remove the fill in Atlas | Medium |
| B12 | Sidebar projects | Chevron on the left | Chevron on the right | Does not match the page design | Add a position option | Medium |
| B13 | Sidebar rows | "..." menu on hover | Not available | Rename, pin and delete have no place | Add row actions | High |
| B14 | Empty project in the sidebar | Allowed | Needs a fake child item | Users see "No chats yet" as an item | Allow empty groups | Low |
| B15 | "No skills added yet" box | Dashed outline | No dashed option | App needs its own CSS | Add an outlined empty state | Low |

## C. Contrast and visibility

| # | Gap | Problem it causes | Fix | Priority |
|---|---|---|---|---|
| C1 | Fields have no border and are 1.06:1 against the page | People with low vision may not see where to type; an audit may flag it | **Decided 2026-12-22:** thin border, `#8F8C88` light and `#7B756E` dark | High |
| C2 | "Try" (soft) button has the same colour as a hovered row | The button shape disappears on hover | One step darker on hovered rows | Medium |
| C3 | Dark badges match hovered and striped table rows | The tag shape disappears | One step lighter there | Medium |
| C4 | A selected row turns lighter when hovered | It can look unselected | Draw "selected + hover" in Figma; keep `#E5E4E3` and show the check mark | Medium |
| C5 | Small button is 28px, menu item 38px | Harder to tap on phones; above the 24px legal minimum, below our 44px rule | Use larger sizes on touch screens | Medium |
| C6 | Tertiary text `#7B756E` is 4.43:1 in Figma | Fails AA; the library already uses `#726C66` | Update Figma to `#726C66` | Medium |

## D. Unclear or missing in the Figma file

| # | Gap | Problem it causes | Fix | Priority |
|---|---|---|---|---|
| D1 | No variables or styles in the file, although the notes say there are | Designers copy hex codes; a change must be made by hand everywhere | Work in the original file if it has them, or import the tokens | High |
| D2 | No dark design | Dark exists only in code, so nobody can check it against a design | Add a Dark mode using the approved palette | High |
| D3 | `surface` means fields in Figma but cards in the library | Developers apply the wrong colour | Use the library names in Figma | High |
| D4 | Disabled text: notes say `#A7A4A1`, components use `#8F8C88` | Two different greys get built | Correct the notes | Low |
| D5 | Medium button text: notes say 14px, drawn at 13px | Same | Correct the notes | Low |
| D6 | Checkbox outline: notes say `#8F8C88`, drawn `#C0BDBA` | The drawn colour is too faint (1.8:1) | Correct the drawing | Medium |
| D7 | Not designed: info colour, modal backdrop, success and warning buttons | The library uses our choices, not the designer's | Confirm or replace them | Medium |
| D8 | Not in this file: table, date picker, file upload, pagination, stepper, charts | They follow Atlas colours but have no design to check against | Design the ones you need | Medium |
| D9 | Mobile layouts: none in this file | Developers guess small-screen behaviour | Add phone versions of key screens | High |
| D10 | Atlas has no mark of its own; "Edited by Atlas" uses the user's avatar | Looks as if the user made Atlas's edit | Design the mark | Medium |

## E. Handover and release

| # | Gap | Problem it causes | Fix | Priority |
|---|---|---|---|---|
| E1 | The Figma file is on the Free plan | Shared libraries, light/dark modes and Dev Mode are listed only on paid plans | Move to Professional or higher | High |
| E2 | Exported tokens use units Figma's own import does not accept (`rem`, `ms`) | Tokens may be skipped on import | Closed: import the `native/` files (weights are numbers, both modes hold the same names; `native/report.json` lists what is left out) | Medium |
| E3 | Storybook runs only on one computer | The team cannot see the components | Host it | High |
| E4 | `testingAtlas` has an unreviewed preview, still numbered 1.0.1 | Two different builds share one version number | Release a new version after review | High |
| E5 | Apps that limit their themes will not show Atlas | The theme seems to be missing | Add `atlas-light` and `atlas-dark` to `allowed` | Medium |

## Suggested order

1. **Before anyone builds screens:** D1, D3, A9, E1, and tell developers the sizes in B1 and B2.
2. **Before release:** C1 to C4, B4, B6, B11, E4.
3. **For chat screens:** A6, then A1 to A4.
4. **For team rollout:** E3, D2, D9, B13.
5. **Later:** everything else.
