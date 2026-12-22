# Handoff: component-author -> compliance-reviewer (Atlas props slice A, ledger row 19a)

- **Task:** Review InputSearch's new opt-in `fieldVariant` and `fieldRounded` props (Atlas gap #1: filled, borderless, rounded search field) for accessibility, security, responsiveness and backward compatibility.
- **Status:** ready

## Objective
Verify that `fieldVariant` / `fieldRounded` on InputSearch (`src/components/atoms/TextInputSearch/`) leave the default rendering unchanged, and that the filled variant meets WCAG 2.2 AA (1.4.3 placeholder, 1.4.11 / 2.4.7 focus, forced-colors) in every theme. Record the verdict in `_fleet/VERDICT-atlas-props.md` (one review pass shared with rows 18 and 19b-d).

## Output format
Add a section to `_fleet/VERDICT-atlas-props.md` for slice A. Give A11y / Security / Responsiveness PASS or FAIL. Each finding needs file:line or a command with its output, plus a severity (P1-P3).

## Sources and tools
- Changed files (only these):
  - `src/components/atoms/TextInputSearch/index.tsx`: types at :24-35; props + JSDoc at :98-114; defaults at :159-160; shell/rail corner at :220-223 and :235-236; root modifier classes + `data-field-variant` at :298-307; `variant` / `rounded` / `borderColorClass` passed to TextInput at :335-337.
  - `src/components/atoms/TextInputSearch/TextInputSearch.css`: :66-100 (filled rules, focus, invalid, placeholder, forced-colors).
  - `src/components/atoms/TextInputSearch/TextInputSearch.stories.tsx`: argTypes :14-25; new stories `FieldVariants` :203 and `FilledRounded` :234.
  - `src/components/atoms/TextInputSearch/TextInputSearch.test.tsx`: new describe block at :68 (10 tests, including axe at :154).
- Commands:
  - `npx vitest run src/components/atoms/TextInputSearch src/components/atoms/TextInput` (30/30)
  - `npx vitest run` (98 files, 2904/2904 at handoff)
  - `npx tsc --noEmit -p tsconfig.json` (0 errors before and after)
- Contrast: I measured these with headless Chrome against `tokens.css`, resolving each `var()` with getComputedStyle. The script is at `/private/tmp/claude-501/s/121840613138/scratchpad/contrast/page.html`; open it with `--allow-file-access-from-files`. Results are below.

## Boundaries
- Slice A only. Rows 18 (Button / ButtonGroup / SplitButton) and 19b-d are reviewed separately, in the same verdict file.
- `src/components/atoms/TextInput/` was NOT changed. The filled look uses TextInput's existing `borderColorClass` prop as a class hook on the field shell.
- `src/index.tsx` was NOT changed. The orchestrator wires the type exports (see Open questions).
- The `"xl"` (12px) radius step belongs to slice C and is not part of this slice.
- Stop after the verdict. Do not edit component source.

## Context digest
- **Naming decision.** I used `fieldVariant` and `fieldRounded`, not `variant` and `rounded`. The action button already takes `searchActionButtonProps.variant` and `.rounded`, and the brief asked for a name that avoids that clash. I named both props `field*` so they read as a pair.
- **Defaults.** `fieldVariant="outlined"` and `fieldRounded="3"` match the values that used to be hardcoded (old index.tsx ~:295-296). Tests at test.tsx:72-80 and :116-121 assert the old shell radius, background and integrated-rail corner.
- **InputSearch `filled` is not the same as Input `filled`.** Input's filled is the page background plus a 1.5px border. InputSearch's filled uses `--color-fill-muted` with a transparent border at rest, because that is the Atlas design. The CSS overrides TextInput's inline shell styles, so it needs `!important`. This is documented in the JSDoc (index.tsx:24-29, :100-107) and in the CSS comment.
- **Focus on filled.** On `:focus-within`, the 1.5px border changes to `--button-primary-focus-ring` and a 1px inset ring of the same colour is added. When `errorMessage` is set, the `ds-input-search--invalid` class keeps the border in the error colour.
- **Placeholder colour.** I set the placeholder to `--color-text-secondary`, not `--color-text-tertiary`. Tertiary on the dark fill is only 4.06:1 (#9ca3af on #374151).
- **Underlined variant.** `fieldVariant="underlined"` forces `"0"` for both the shell and the rail corner (index.tsx:222), because TextInput already forces the underlined shell to radius 0.
- **Detached action button.** When `trailingRail="default"`, the action button keeps its own `searchActionButtonProps.rounded` (default "3"). It does not follow `fieldRounded`.
- **Icon colour.** The grey search icon in the design is already possible with `leftIconColor="var(--color-text-secondary)"`, so I added no new prop for it. The `FilledRounded` story shows it.

### Contrast, filled variant (Chrome-resolved, ratio vs `--color-fill-muted`)
| theme | fill | placeholder (text-secondary) | text-primary | focus ring | error border |
|---|---|---|---|---|---|
| classic / blue / custom | #f5f5f5 | 5.95 | 17.83 | 5.11 | 4.15 |
| green | #f5f5f5 | 5.95 | 17.83 | 17.83 | 4.15 |
| dark | #374151 | 4.71 | 9.37 | 4.05 | 3.73 |
| mist | #e0e0e0 | 4.91 | 14.72 | 4.22 | 3.43 |
| blue-mist | #e0e0e0 | 4.91 | 14.72 | 4.32 | 3.43 |
| green-mist | #e0e0e0 | 4.91 | 14.72 | 4.06 | 3.43 |
| infinia-light | #f5f5f5 | 8.79 | 17.32 | 6.31 | 4.43 |
| infinia-dark | #202020 | 10.56 | 16.29 | 11.38 | 8.39 |

The fill against the surrounding surface or page is 1.08-1.72:1. That is how the requested design looks (no border at rest). The field is identified by its placeholder and its icon, which pass. Please judge whether this is acceptable under 1.4.11. It is the same trade-off as any borderless filled field.

### Self-check (QUALITY_CHECKLIST A / B / C)
- **A1 keyboard.** The native input is unchanged, and Enter-to-search works on filled (test.tsx:133-148).
- **A3 focus visible.** CSS :74-79 uses the focus-ring token; the contrast table gives at least 4.05:1.
- **A4 contrast.** See the table: placeholder at least 4.71:1, text at least 9.37:1 (CSS :85-90).
- **A name / role.** The `role="search"` landmark, `<label htmlFor>` and `aria-invalid` are unchanged (index.tsx:313-316, :353). axe reports 0 violations for filled + pill + action (test.tsx:149-156). The story-wide a11y harness also picks up the new stories, and the full run is green.
- **A forced-colors.** CSS :92-100 uses CanvasText for the border and Highlight on focus.
- **A target size.** Heights are unchanged (sm 32px, md 40px), so this slice introduces no regression.
- **B1-B7.** No `dangerouslySetInnerHTML`, `eval`, `new Function` or inline handlers (grep found none). No overlay changes.
- **C responsiveness.** No fixed widths were added. The width rules are the existing `ds-input-search--full` ones. Dark mode is covered in the table. The only motion is TextInput's existing 150ms colour/box-shadow transition (pre-existing, not movement).
- **Legacy names.** I grepped the new code for AppShell, Avatar, Tooltip and `variant="outlined"`/`"filled"` (Card) and found none. The `"filled"` and `"outlined"` here are Input field variants, which are canonical.

## Failed approaches
- I first used `--color-text-tertiary` for the placeholder. It fails in dark (4.06:1), so I switched to `--color-text-secondary`.
- Passing `variant="filled"` straight to TextInput does not give the Atlas look, because Input's filled adds a page background and a border. That is why the search-scoped CSS override exists.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/atoms/TextInputSearch/index.tsx | props, types, wiring | final |
| src/components/atoms/TextInputSearch/TextInputSearch.css | filled variant rules | final |
| src/components/atoms/TextInputSearch/TextInputSearch.stories.tsx | argTypes + FieldVariants + FilledRounded | final |
| src/components/atoms/TextInputSearch/TextInputSearch.test.tsx | 10 new tests (18 total) | final |

## Acceptance criteria
- With no new props, the shell has radius `var(--radius-base, 4px)` and background `--color-bg-surface`, and the root carries `data-field-variant="outlined"`.
- Filled meets 1.4.3 for the placeholder and 1.4.11 / 2.4.7 for focus in all 10 themes. Verify in a browser at 375, 768 and 1440 in at least light, dark, mist and infinia-dark.
- Slice tests and the full vitest run are green. tsc shows no new errors.

## Open questions
- **Orchestrator barrel wiring.** In `src/index.tsx`, replace the existing InputSearch type block (~:312-316) with:
  ```ts
  export type {
    TextInputSearchProps as InputSearchProps,
    SearchButtonDisplay,
    SearchActionButtonProps,
    SearchFieldVariant,
    SearchFieldRounded,
  } from "./components/atoms/TextInputSearch";
  ```
- **Not done by me.** I did not open the stories in a real browser; Storybook was not run because other slices are mid-edit. The CSS overrides inline styles with `!important`. That is standard cascade, but please confirm it visually in Storybook ("Design System/Atoms/InputSearch", stories FieldVariants and FilledRounded).
- **P3, optional.** With `fieldRounded="pill"`, the prefix icon keeps the standard 7px inset (sm), so it sits close to the curve. A wider inset for pill shells is a possible follow-up.
- **Slice C.** Wire `"xl"` into `SearchFieldRounded`. It derives from TextInput's `rounded` union, so adding `"xl"` there, plus `roundedToCssCorner`, is enough.
- **Spec gap.** The brief's design height is 36px. The sm and md tiers are 32px and 40px, and I added no 36px tier. The consumer has already settled on a size.
