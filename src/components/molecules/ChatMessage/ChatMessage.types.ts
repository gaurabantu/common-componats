import type { HTMLAttributes, ReactNode } from "react";

/** `user` = bubble at the end of the row; `assistant` = plain full-width text. */
export type ChatMessageFrom = "user" | "assistant";

export interface ChatMessageProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Who wrote the message. */
  from: ChatMessageFrom;
  /** Message body: inside the bubble for `user`. Strings keep their line breaks; pass nodes for rendered Markdown. */
  text?: ReactNode;
  /** Cards under the body, outside the bubble (attachments, results, approvals). */
  children?: ReactNode;
  /**
   * Actions under the message (copy, retry). Older messages show them on hover and keyboard focus,
   * the `latest` message always; touch screens show them on every message.
   */
  actions?: ReactNode;
  /** Newest message of the thread: its actions are always visible. @default false */
  latest?: boolean;
  /**
   * Text is still arriving. The body is `aria-busy` and never a live region, so tokens are not read
   * out; a separate polite status says `streamingLabel` once and `completeLabel` when it ends.
   * Keep the message outside other `aria-live` / `role="log"` containers. @default false
   */
  streaming?: boolean;
  /** Visually hidden author, also the accessible name of the message. @default "You" / "Assistant" */
  authorLabel?: string;
  /** Announced when streaming starts, and shown until the first text arrives. @default "Writing a reply" */
  streamingLabel?: string;
  /** Announced when streaming ends (say "Reply stopped" after a stop). `""` announces nothing. @default "Reply finished" */
  completeLabel?: string;
  /** Accessible name of the actions group. @default "Message actions" */
  actionsLabel?: string;
}
