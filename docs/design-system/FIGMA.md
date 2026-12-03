# Using the design system in Figma

The tokens in `src/design-system/tokens.css` — colours, spacing, radii, type sizes, shadows, motion,
z-index, sidebar sizes — are exported for Figma on every build, for the **Infinia light** and
**Infinia dark** themes. Designers then use the same names as the code (`color/theme-primary`,
`space/2`, `radius/card`, …), so a design and its implementation can't drift apart.

## What the build produces

`npm run build` (or `npm run tokens:figma` on its own) writes `dist/figma/`:

| File | Use it for |
|---|---|
| `tokens.json` | **Tokens Studio for Figma.** Three token sets — `global` (same in both themes), `infinia-light`, `infinia-dark` — and two themes, *Infinia Light* and *Infinia Dark*. |
| `infinia-light.tokens.json` / `infinia-dark.tokens.json` | **W3C design-token format, one file per mode.** For Figma's own variables import, other Figma plugins, or Style Dictionary. |
| `report.json` | What was exported, how many tokens per set, and every token that was skipped and why. |

The files are in the library repo (`dist/figma/`) and in every app that installs the package
(`node_modules/ui-common-components/dist/figma/`).

### How the values are produced

The script (`scripts/export-figma-tokens.mjs`) applies the rules of `tokens.css` exactly as the
browser does for `<html data-theme="infinia-light">` and `<html data-theme="infinia-dark">`:

- `var(--x)` references stay **aliases** in Figma (`{color.theme-primary}`), so changing a base colour
  updates everything that points at it.
- `color-mix(...)` colours (row hover, dividers, soft warning…) are **calculated** to the colour the
  browser draws.
- Group = first word of the token: `--color-bg-surface` → `color / bg-surface`,
  `--app-sidebar-compact-font-size` → `app-sidebar / compact-font-size`.

**Skipped on purpose** (listed in `report.json`): tokens a theme sets to `initial` (components then
use their own fallback), the `--border-*` shorthands such as `1px solid` (use `border/width-*`
instead) and the button gradient (Figma variables cannot hold gradients).

When the export was added (after 0.0.18) it was checked against Chrome: all 650 values (both modes) equal what the
browser computes.

## Steps — first-time setup in Figma

### Step 1 · Get the file

Take `dist/figma/tokens.json` from the library repo, or from an app:
`node_modules/ui-common-components/dist/figma/tokens.json`.

### Step 2 · Install Tokens Studio

In Figma: **Plugins → Find more plugins → "Tokens Studio for Figma"** → **Run**.

### Step 3 · Use the W3C format

In the plugin: **Settings → Token Format → W3C DTCG** (`$value` / `$type`). The file uses this format.

### Step 4 · Load the tokens

**Tools → Load from file / folder** → choose `tokens.json`. You now see the sets `global`,
`infinia-light` and `infinia-dark`.

### Step 5 · Check the themes

Open the **Themes** menu: *Infinia Light* (global + infinia-light) and *Infinia Dark*
(global + infinia-dark) are already defined by the file.

### Step 6 · Create Figma variables

**Styles & Variables → Export to Figma → Variables**, select both themes, **Export**. Tokens Studio
creates a collection whose **modes are Infinia Light and Infinia Dark**; aliases stay linked.

> Themes / multi-mode export are a Tokens Studio **Pro** feature. On the free plan, export the
> `global` and `infinia-light` sets (one mode), or use Step 6b.

### Step 6b · Without Tokens Studio Pro

Use the per-mode files instead: import `infinia-light.tokens.json` as the first mode and
`infinia-dark.tokens.json` as the second, with Figma's own variables import (Variables panel →
collection menu → **Import**, where your Figma plan offers it) or a W3C-token import plugin.

### Step 7 · Design with the variables

- Fills and strokes: `color/*` (for example `color/theme-primary` for the yellow primary fill, with
  `color/theme-text` on it; `color/text-link` for links).
- Auto-layout gaps and padding: `space/*`, `layout-gap/*`.
- Corner radius: `radius/*`; text sizes: `text/*-size`; shadows: `shadow/*`.
- Switch a frame between light and dark by changing the collection **mode** on the frame.

Rule of thumb: if a value is not a variable, it should not be in the design — the same rule the code
follows (no hard-coded colours or sizes).

## Steps — after each library release

1. Upgrade the library (or pull the repo) and take the new `dist/figma/tokens.json`.
2. Tokens Studio → **Tools → Load from file** → the new file (replace).
3. **Export to Figma → Variables** again. Existing variables are updated in place, so designs that use
   them pick up the new values.
4. Check `report.json` → `skipped` if a token you expected is missing.

## Next steps (optional, by plan)

| Want | Tool | Needs |
|---|---|---|
| Dev Mode shows the real React code (`<Button variant="primary">`) for a Figma component | Figma **Code Connect** (`@figma/code-connect`), one mapping file per component | Figma Organization or Enterprise |
| Variables updated from CI on every release, no manual import | Figma **Variables REST API** (POST `/v1/files/:key/variables`) driven by `dist/figma/*.tokens.json` | Figma Enterprise |
| Figma components generated from Storybook | story.to.design plugin | Paid plugin |

## For library maintainers

- Never edit `dist/figma/*` by hand — change `tokens.css` and rebuild.
- A new token group whose name has two words (like `app-sidebar`) must be added to `MULTI` in the
  script, or it is grouped by its first word.
- New theme? Add it to `THEMES` in the script and to `$themes` / `tokenSetOrder`.
