import type { HTMLAttributes, ReactNode } from "react";

/** Row density — `sm` 8px · `md` 16px (default) · `lg` 24px vertical rhythm */
export type ListSize = "sm" | "md" | "lg";

/** Mark on the selected row: `check` = check mark at the trailing edge · `none` = fill (and edge bar) only. */
export type ListSelectionIndicator = "none" | "check";

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  children: ReactNode;
  /** Hairline (`--color-border-subtle`) between rows. @default true */
  divided?: boolean;
  /** Outer structural border + radius (stand-alone list). @default false */
  bordered?: boolean;
  /**
   * Rows get a hover background (`--color-interactive-row-hover`) and a `--radius-lg`
   * corner regardless of `bordered`, plus `--space-1` inline padding when the list is
   * not bordered so the fill does not hug the text. `selected` keeps its
   * `aria-current` + inset indicator, so hover is never the only cue. Use for
   * borderless, undivided navigation-style lists (pair with `divided={false}`).
   * @default false
   */
  hoverable?: boolean;
  /** Row density. @default "md" */
  size?: ListSize;
  /**
   * Mark on `selected` rows. Omit it to follow the theme: both Atlas themes show the check, the others
   * keep the edge bar only. The check is decorative; the state is announced through `aria-current`.
   */
  selectionIndicator?: ListSelectionIndicator;
  /** Ordered list semantics (`<ol>`) for sequential steps. @default false */
  ordered?: boolean;
}

export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "title"> {
  /** Leading visual — usually `<IconBox>`, `<Avtar>`, or a step number. */
  leading?: ReactNode;
  /** Primary label. */
  title: ReactNode;
  /** When set, the title renders as a link (`<a href>`). Unsafe schemes (`javascript:`, `data:`) render plain text. */
  href?: string;
  /** Anchor target for `href` — `_blank` automatically adds `rel="noopener noreferrer"`. */
  target?: string;
  /** Inline element(s) after the title — status `<Badge>`, version, tag. */
  badge?: ReactNode;
  /** Secondary line under the title. */
  description?: ReactNode;
  /** Muted right-side metadata shown before `action` (size, date, owner). */
  meta?: ReactNode;
  /** Trailing control(s) — usually an outlined `<Button size="sm">`. */
  action?: ReactNode;
  /**
   * Highlight as the current item (`aria-current="true"`). In a list where one row can be selected, pass
   * `true` / `false` on every row: the space for the check mark is then kept, and selecting never moves content.
   */
  selected?: boolean;
  /** Dim the row; links lose their href. */
  disabled?: boolean;
}
