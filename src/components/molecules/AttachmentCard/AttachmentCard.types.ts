import type { HTMLAttributes, MouseEvent, ReactNode } from "react";

/** File family: sets the tile colour and the default extension label. */
export type AttachmentKind =
  | "spreadsheet"
  | "pdf"
  | "document"
  | "presentation"
  | "html"
  | "image"
  | "other";

/** `row` = tile beside name and meta; `compact` = narrow card with a two-line name and an extension badge. */
export type AttachmentLayout = "row" | "compact";

/** Edge of an image preview: `sm` 66px, `md` 120px, `lg` 200px. */
export type AttachmentImageSize = "sm" | "md" | "lg";

export interface AttachmentCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onClick"> {
  /** File name. Shortened visually when long; the full name stays in the tooltip and for screen readers. */
  name: string;
  /** @default "other" */
  kind?: AttachmentKind;
  /** Ignored for an image with `src`, which is drawn as a preview. @default "row" */
  layout?: AttachmentLayout;
  /** Secondary line, e.g. "Spreadsheet, 24 KB". */
  meta?: ReactNode;
  /** Tile or badge label. @default the extension of `name` (up to 4 characters), else a label for `kind` */
  extension?: string;
  /** Replaces the extension label in the `row` tile (decorative). */
  icon?: ReactNode;
  /** Preview for `kind="image"`. If it is missing or fails to load, the card falls back to `layout`. */
  src?: string;
  /** Text alternative of the preview. @default `name` */
  alt?: string;
  /** Edge of the image preview. @default "md" */
  size?: AttachmentImageSize;
  /** Opens the file from a link. Only http(s), mailto, tel, relative and `#` URLs are used; any other is ignored. */
  href?: string;
  /** Link target; `_blank` adds `rel="noopener noreferrer"`. */
  target?: string;
  /** Activates the card (a button, or the link when `href` is set). Never fires from the remove button. */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Shows a remove button: on hover and keyboard focus, always on touch screens. */
  onRemove?: () => void;
  /** Accessible name of the remove button. @default "Remove {name}" */
  removeLabel?: string;
}
