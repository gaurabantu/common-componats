import type { ReactNode, RefObject } from "react";

/** Edge the panel slides in from. */
export type DrawerSide = "right" | "left" | "top" | "bottom";

/** Panel extent — width for `left`/`right`, height for `top`/`bottom`. Values live in `Drawer.config.ts`. */
export type DrawerSize = "sm" | "md" | "lg" | "xl" | "full";

export interface DrawerProps {
  /** Controlled open state. */
  open: boolean;
  /** Called with `false` when the drawer asks to close (close button, backdrop click, Escape). */
  onOpenChange: (open: boolean) => void;
  /** Edge the panel is attached to. @default "right" */
  side?: DrawerSide;
  /** Panel width (left/right) or height (top/bottom). At ≤ 480px left/right drawers are always full width. @default "md" */
  size?: DrawerSize;
  /**
   * Panel width instead of the `size` preset (`left` / `right` only): a number is px (`360`), a string any
   * CSS length. Never wider than the viewport, and full width at ≤ 480px like the presets.
   */
  width?: number | string;
  /** Heading rendered as the dialog's accessible name (`aria-labelledby`). Rendered as text, never parsed as HTML. */
  title: ReactNode;
  /** Supporting content under the title (block `<div>`, so rich content is fine), wired to `aria-describedby`. */
  description?: ReactNode;
  /** Extra controls rendered in the header, before the close (X) button (e.g. Export, Refresh). */
  headerActions?: ReactNode;
  /**
   * Guard run before any user-initiated close (Escape, backdrop click, close button). Return `false`
   * (or a promise resolving to `false`) to keep the drawer open — e.g. an unsaved-changes check.
   * Repeat close requests are ignored while a returned promise is pending. Not called when the
   * parent sets `open={false}` itself.
   */
  onBeforeClose?: () => boolean | Promise<boolean>;
  /**
   * `false` makes the body a fixed, non-scrolling flex column (`overflow: hidden`) so a child owns the
   * scroll (e.g. a table with a sticky header). @default true
   */
  bodyScroll?: boolean;
  /** Extra class on the body element. */
  bodyClassName?: string;
  /** Scrollable body content. The header and footer stay fixed while this scrolls. */
  children?: ReactNode;
  /** Sticky footer area (actions). */
  footer?: ReactNode;
  /** Show the close (X) button in the header. @default true */
  showCloseButton?: boolean;
  /** Accessible name for the close button. @default "Close" */
  closeLabel?: string;
  /** Close when the backdrop is clicked (modal only). @default true */
  closeOnBackdropClick?: boolean;
  /** Close when Escape is pressed. @default true */
  closeOnEscape?: boolean;
  /**
   * Modal drawer: backdrop, body scroll lock, focus trap, `aria-modal`.
   * `false` renders a side panel with none of those that can still be closed with Escape. @default true
   */
  modal?: boolean;
  /** Element focused when the drawer opens. Defaults to the first focusable element, then the panel itself. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Return focus to the element that was focused before opening, once the drawer closes. @default true */
  returnFocus?: boolean;
  /** Extra class on the panel (consumer escape hatch). */
  className?: string;
  /** DOM id for the panel. Title / description ids derive from it. Auto-generated when omitted. */
  id?: string;

  // ── Bottom-sheet behaviour (`side="bottom"` only; ignored on other sides) ──────────────────────
  /**
   * Show a drag handle at the top of a bottom sheet. With `snapPoints` it is a button
   * ("Resize sheet": click / ArrowUp / ArrowDown / Home / End move between snap points); without, it is a
   * pointer-only grip for swipe-to-dismiss (the close button / Escape stay the keyboard alternative).
   * @default false (`BottomSheet` defaults it to `true`)
   */
  handle?: boolean;
  /** Accessible name of the handle button. @default "Resize sheet" */
  handleLabel?: string;
  /**
   * Swipe the handle down to dismiss (pointer events; distance threshold + flick velocity). Goes through
   * `onBeforeClose` like any user close. @default the value of `handle`
   */
  swipeToDismiss?: boolean;
  /**
   * Sheet heights the user can snap between, smallest first — any CSS length (`"40%"`, `"90%"`, `"20rem"`,
   * `"320px"`, `"50vh"`; `%` is of the viewport height). Replaces `size` for a bottom sheet.
   */
  snapPoints?: string[];
  /** Index into `snapPoints` used each time the sheet opens (uncontrolled). @default 0 */
  defaultSnap?: number;
  /** Controlled snap index. Pair with `onSnapChange`. */
  snap?: number;
  /** Fires with the new snap index (and its CSS length) after a drag, click or key press on the handle. */
  onSnapChange?: (index: number, snapPoint: string) => void;
}

/** `Sheet` is an alias of `Drawer` with the same props. */
export type SheetProps = DrawerProps;

/** `BottomSheet` = `Drawer` with `side="bottom"` and `handle` on by default. */
export type BottomSheetProps = Omit<DrawerProps, "side">;
