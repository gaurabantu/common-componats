# Handoff: component-author -> compliance-reviewer (row 21a)

- **Task:** Review three new generic components: `ChatComposer`, `ChatMessage`, `AttachmentCard`.
- **Status:** ready. Barrel lines and tokens are listed below for the orchestrator; neither is applied yet.

## Objective
Check the three components against `_fleet/QUALITY_CHECKLIST.md` A, B and C and brief 20 (slice 21a), and return a PASS or FAIL per section with evidence.

## Output format
The verdict format in `_fleet/QUALITY_CHECKLIST.md`, with `file:line` or a reproducible command for every failure.

## Sources and tools
- Source, stories and tests: `src/components/molecules/{ChatComposer,ChatMessage,AttachmentCard}/`.
- `npx vitest run src/components/molecules/{ChatComposer,ChatMessage,AttachmentCard}`
- Storybook on 6006 (the user's, do not stop): `design-system-molecules-{chatcomposer,chatmessage,attachmentcard}--*`.
- CDP helper to copy: `_fleet/evidence/09m/scripts/cdp.cjs`.

## Boundaries
- Only the three directories and this file belong to 21a. `src/index.tsx`, `tokens.css` and existing components were not edited.
- `LEDGER.md` was not edited either (the task limited edits to those paths). Row 21a needs: component-author, ready for review, this file.
- Not in scope: 21b, 21c, field visibility (C1), an icon set (A9).

## Context digest
- **Composer send:** `onSend(value)` gets the untrimmed text. The composer then clears itself, or calls `onValueChange("")` when controlled. `clearOnSend={false}` keeps the text.
- **Send / Stop is one element**, using `aria-disabled` when there is nothing to send, so focus survives each switch. Test it with `aria-disabled`, not `:disabled`. The `disabled` prop does use native `disabled`.
- **While `running`:** typing works and Enter does nothing. Escape calls `onStopRequest` only if that prop is given, and ignores keys bubbling from portalled menus.
- **Refs:** `ChatComposer` ref is the `<textarea>`; the other two are the root element.
- **Focus after removing an attachment** goes to the text field, handled by the composer. Outside a composer the consumer must place focus.
- **Streaming:** the body is `aria-busy` and never live. A separate `role="status"` says one start and one end message, and exists only for messages that have streamed. The end text defaults to "Reply finished"; pass `completeLabel` for a stopped reply. Consumers must not wrap the thread in `role="log"` or `aria-live`.
- **`text` and `children`:** `text` is the body (in the bubble for `user`), `children` are cards outside it.
- **Hidden actions and remove buttons** use opacity only, so they stay in the tab order.
- **`AttachmentCard`:** an image with `src` is always a preview (`layout` ignored) and falls back to a file card if loading fails. Unsafe `href` values are dropped.
- **Additions beyond the brief:** `sendDisabled`, `clearOnSend`, `keyboardHint`, `extension`, `icon`, `alt`.

### Barrel lines for `src/index.tsx`
```ts
export { ChatComposer } from "./components/molecules/ChatComposer";
export { ChatMessage } from "./components/molecules/ChatMessage";
export { AttachmentCard } from "./components/molecules/AttachmentCard";
export type { ChatComposerProps, ChatComposerTextareaProps } from "./components/molecules/ChatComposer/ChatComposer.types";
export type { ChatMessageProps, ChatMessageFrom } from "./components/molecules/ChatMessage/ChatMessage.types";
export type {
  AttachmentCardProps,
  AttachmentKind,
  AttachmentLayout,
  AttachmentImageSize,
} from "./components/molecules/AttachmentCard/AttachmentCard.types";
```

### Token requests for `tokens.css`
| Token | Default, all themes | Atlas light | Atlas dark | Fallback in use now |
|---|---|---|---|---|
| `--color-bg-raised` | `var(--color-bg-surface)` | `#ffffff` | `#1c1714` | `--color-bg-surface` |
| `--chat-composer-border-width` | `1px` | `0.5px` | `0.5px` | `1px` |
| `--chat-composer-border-color` | `var(--color-border-default)` | `#e5e4e3` | `#504c49` | `--color-border-default` |
| `--chat-composer-shadow` | `var(--shadow-sm)` | `0 2px 8px #f0efed` | `0 2px 8px rgba(0, 0, 0, 0.4)` | `--shadow-sm` |
| `--color-file-spreadsheet` | `#008656` | same | same | `--color-success-strong` |
| `--color-file-pdf` | `#a3302a` | same | same | `--color-danger-strong` |
| `--color-file-document` | `#2a58a3` | same | same | `--color-info-strong` |
| `--color-file-presentation` | `#a35e2a` | same | same | `--color-warning-strong` |
| `--color-file-html` | `#227d9d` | same | same | `--color-info-strong` |
| `--color-file-image` (my proposal) | `#6b4fa3` | same | same | `--color-text-secondary` |
| `--color-file-other` (my proposal) | `#5e5e5e` | same | same | `--color-text-secondary` |
| `--color-file-fg` (tile label) | `#ffffff` | same | same | `--color-bg-surface` |

- **Add all `--color-file-*` tokens together, including `--color-file-fg`.** With the tiles alone, dark themes would put a dark label on a dark tile.
- Atlas dark `--color-bg-raised`: `#1c1714` keeps the `#2a2522` attachment cards visible inside the composer. `#2a2522` also passed the checks, but there the cards show only by their border. No Figma value exists.

### Self-check
**A. Accessibility**
- A1 keyboard: `ChatComposer/index.tsx:129-147`; tab order, Enter, Shift+Enter, IME, held Enter and Escape are tested.
- A2 / C5 touch: 44px measured on emulated touch for composer controls, message actions and the remove hit area (`ChatComposer.css:111`, `ChatMessage.css:85`, `AttachmentCard.css:214`). With a mouse the remove button is 24px, and Send and slot buttons follow the `Button` size, below the 44px house rule.
- A3 focus: `ChatComposer.css:64-80`, `AttachmentCard.css:50`; the remove button uses the `Button` ring.
- A4 contrast, calculated from token values:

| Pair | Classic | Dark | Infinia light | Atlas light | Atlas dark |
|---|---|---|---|---|---|
| Bubble text | 16.6 | 9.37 | 15.41 | 16.86 | 14.75 |
| Placeholder on composer | 6.48 | 6.71 | 9.59 | 5.99 (on white) | 6.11 (on `#2a2522`) |
| Attachment meta | 5.95 | 4.71 | 8.79 | 5.53 | 6.11 |
| Focus ring on page | 4.22 | 6.98 | 6.88 | 7.3 | 7.64 |
| Composer border on page | **2.62** | 4.08 | **1.88** | **1.24** (requested) | **2.28** (requested) |

White tile label: spreadsheet 4.62, pdf 6.97, document 6.95, presentation 5.01, html 4.68, image 6.42, other 6.48.
- A5 / A10 names: `ChatComposer/index.tsx:186-195`, `ChatMessage/index.tsx:66-98`, `AttachmentCard/index.tsx:59,150`.
- A9 motion: no motion on typing or sending. Only opacity and border colour fade, off under reduced motion (`ChatMessage.css:100`, `AttachmentCard.css:232`).

**B. Security:** no raw HTML, `eval` or new dependency. `href` goes through `isSafeHref` (`AttachmentCard/index.tsx:110`), tested with `javascript:`, a tab-obfuscated variant, `data:` and `vbscript:`. `_blank` adds `rel="noopener noreferrer"`. Stories use invented data.

**C. Responsiveness:** no page overflow at 375, 768 or 1440 in the five themes. Cards have `max-width: 100%`, long words wrap, forced-colors borders are present.

### Results
- vitest: 76 of 76 in the three files (ChatComposer 29, ChatMessage 12, AttachmentCard 35), axe included. The full suite was not run.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. The config excludes test files.
- Headless Chrome, 15 stories x 5 themes (classic, dark, infinia-light, atlas-light, atlas-dark) x 3 widths: 225 checks with today's fallbacks and 225 with the requested tokens injected (Atlas dark raised as `#2a2522`). No axe violations, colour contrast included, and no overflow.
- Measured in atlas-light: composer r24 p24, grows 22 to 88px at 4 lines and stops at 200px; bubble `#f0efed` r16 max 70%; row `#f6f6f4`, 1px `#e5e4e3`, r12 p12 gap 8, tile 40 r8; compact 165 wide; images 66, 120, 200 square.

### Not checked
- Real screen readers, a real IME (events are simulated), Safari, Firefox, forced-colors rendering, the other 7 themes, and the production build.

## Failed approaches
- `aspect-ratio` for image previews: a flex strip stretched them to the tallest neighbour (66 x 200). Now an explicit height.
- Native `disabled` on Send was avoided: clearing the text or ending a run would drop keyboard focus.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/components/molecules/ChatComposer/` | types, config, index, css, stories, test | final |
| `src/components/molecules/ChatMessage/` | same | final |
| `src/components/molecules/AttachmentCard/` | same | final |

Check scripts and screenshots stayed in the session scratchpad, because edits under `_fleet/evidence/` were outside this task's paths.

## Acceptance criteria
- 76 tests and tsc reproduce.
- Checklist A, B and C each have a verdict; the composer border row is either accepted under C1 or returned.
- After the barrel and tokens are wired, the stories still pass axe in light and dark themes.

## Open questions
- Composer border is below 3:1 on the page in classic, infinia-light and both Atlas themes. It uses the same border token as other fields; the Atlas light value is the Figma one. This belongs with gap C1 (designer).
- Confirm the two proposed file colours (image, other) and the Atlas dark raised value.
