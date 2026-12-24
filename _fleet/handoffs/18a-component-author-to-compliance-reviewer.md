# Handoff: component-author -> compliance-reviewer (row 20a, atlas-light)

- **Task:** Built-in `atlas-light` theme: full look (colour, type, radius, sizes, shadow, focus, motion).
- **Status:** ready

## Objective
Review `atlas-light` and the component hooks behind it against briefs 18 (including its addendum), checklist A/B/C, and the rule that the 10 older themes render unchanged.

## Output format
- `_fleet/VERDICT-atlas-light.md`, one verdict covering 18a and 19a: PASS / FAIL per dimension, each defect with `file:line` or a command and its output.

## Sources and tools
- `src/design-system/tokens.css`: hooks 546, Atlas shared block 1768-1926, light 1927, dark 2230, press / halo 2691-2703.
- `src/components/atoms/ucs-field.css` (new, shared field states), `src/design-system/atlasThemes.test.ts` (new).
- Evidence scripts run with a copy of `_fleet/evidence/09m/scripts/cdp.cjs`; they expect static Storybook builds of HEAD on port 6111 and of the working tree on 6112. Do not write to `dist/` and do not stop the user's Storybook on 6006.
- Briefs: `_fleet/handoffs/18-orchestrator-atlas-light-theme-brief.md`, `_fleet/handoffs/19-orchestrator-atlas-dark-theme-brief.md`.

## Boundaries
- No build, version bump, dist change, pack, publish or commit.
- Do not reopen the decisions in briefs 18 and 19, or the approved dark palette.
- Pre-existing library behaviour that is identical in the 10 older themes is out of scope.
- Stop after 3 review iterations and escalate.

## Context digest
- **Mechanism:** about 100 theme hooks are `initial` in the classic base block, so `var(--hook, <old value>)` in each component falls back to its old look and nothing leaks into nested themes. Only the Atlas themes set them. Explicit props win over hooks.
- **Results:** `npx vitest run` 3209/3209 in 99 files; `npx tsc --noEmit -p tsconfig.json` exit 0. Covers 18a and 19a together.
- **Older themes unchanged, tokens:** 0 changed values over 121 root and nested contexts, at 1280 and 375 px; 0 nested leaks (`token-diff.txt`).
- **Older themes unchanged, rendering:** computed styles before and after for all 717 stories x 10 themes x rest / hover / active / focus. Remaining differences: stories that list themes (now 12), and sub-pixel or 0.9999-type values in charts captured mid-animation. States were forced on the first 40 interactive elements per story and 700 elements were compared per story.
- **Addendum:** List row radius 12, hover `#F0EFED`, selected `#E5E4E3`, no bar; nav icon `#504C49` in every state; tab label ink, underline `#414CA5`. Table rows lost the bar too, and the showcase specimen follows.
- **Sizes:** Button `md` is the Figma 36px; `lg` (library default) is 44px, equal to fields.
- **Registry:** `pair` is set both ways as brief 19 asks, so brief 18 decision 7 (toggle hides) no longer applies. The toggle was clicked in a browser: light, dark, light.
- **Existing tests edited:** theme lists; three `TextInputSearch` assertions that compared the exact inline style string (now `var(--field-..., <old value>)`). The AppSidebar Playground story no longer passes `widthExpanded: 320`, so the theme width shows.

### Deviations from Figma
| Item | Figma | Shipped | Reason |
|---|---|---|---|
| Tertiary text | `#7B756E` | `#726C66` | 4.43:1 fails; now 5.04 / 4.79 / 4.51 on Mist20 / 40 / 60 |
| Checkbox, radio outline | Grey20 | Grey60 | 1.8:1; now 3.26:1 (brief decision 3) |
| Button, link, checkbox focus | 1.5px stroke + halo | 2px outline + halo | never weaker than today (decision 4) |
| Success, warning button; info; backdrop | not drawn | step 800 fills; brand; ink 50% | palette choices (decision 6) |
| Placeholder | not specified | `#656360` | 4.5:1 or better on field fills |
| Outline-secondary border | not drawn | Grey60 | 3:1 boundary |
| Default sizes | Button 36, Search 44, Switch 20 high | Button 44 (`lg`), InputSearch 28 (`sm`), Switch 22 (`md`) | default size props are unchanged for all themes; use `md`, `md`, `sm` |

### Self-check
- **A (accessibility):** contrast pairs are asserted in `src/design-system/atlasThemes.test.ts` (4.5:1 text, 3:1 non-text) and `src/design-system/interactionStates.test.ts`. Focus outline kept, halo added `src/design-system/tokens.css:2703`; reduced motion stops the press scale `tokens.css:2693`; forced-colors keeps a field outline (`--field-focus-outline: 2px solid transparent`).
- **Update (row 21c):** fields now have a 1px border (`#8F8C88`, 3.09:1 or better), and the halo and press rules fall back to `revert-layer`. See `20c-component-author-to-compliance-reviewer.md`.
- **A, please judge:** selected cards, rows, nav items and the segmented chip are also separated by low-contrast fills. Labels, text weight and `aria-*` carry the state, but 1.4.11 is arguable. `sm` buttons (28px) and menu items (38px) are below the checklist's 44px, as in Figma; both exceed the 24px of WCAG 2.5.8.
- **B (security):** CSS, tokens and style strings only; no HTML injection, no new dependency. The existing Google Fonts import now also requests Space Grotesk 500.
- **C (responsive):** Showcase, DataTable and Modal at 375 / 768 / 1440 have no horizontal page overflow; Atlas button insets are repeated for the 640px media rule in `tokens.css`.

## Failed approaches
- Inline label size and disabled opacity in `TextInput` with token fallbacks changed the older themes where Tailwind is not compiled (Storybook). Replaced by `revert-layer` fallbacks, `src/components/atoms/TextInput/TextInput.tsx:774-797`.
- Field state rules inside `tokens.css` broke the portal's token count (private variables counted), so they live in `ucs-field.css`.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/design-system/tokens.css` | hooks + Atlas blocks | final |
| `src/components/atoms/ucs-field.css` | shared field states | final |
| `src/design-system/atlasThemes.test.ts` | values, parity, contrast, hook guards | final |
| `scripts/export-figma-tokens.mjs` | Atlas sets; `--out <dir>` option; existing Infinia entries identical, 20 new shared tokens | final |
| `docs/design-system/{tokens,THEMES,FIGMA}.md` | docs | final |
| `_fleet/evidence/18a/` | `computed-atlas-light.txt`, `token-diff.txt`, screenshots, scripts | final |

## Acceptance criteria
- Values in `_fleet/evidence/18a/computed-atlas-light.txt` match brief 18, except the table above.
- vitest and tsc reproduce; older themes unchanged.
- Verdict states a position on the low-contrast fills and target sizes.

## Open questions
- Hovering a selected List row shows the lighter hover fill (existing rule order; Figma does not show this state).
- Modal exit animates 150ms, but unmount still waits the 300ms `animationDuration` default.
- The Storybook on 6006 needs a restart to pick up the manager changes (`.storybook/manager-head.html`, `manager-palettes.ts`, `theme-bridge.ts`).
- Consumers' existing `initTheme({ allowed })` lists do not include Atlas until they add it.
