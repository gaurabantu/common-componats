"use client";

import React from "react";
import {
  CHAT_MESSAGE_ANNOUNCE_CLEAR_MS,
  CHAT_MESSAGE_ANNOUNCE_DELAY_MS,
  CHAT_MESSAGE_AUTHOR_LABELS,
  CHAT_MESSAGE_DEFAULTS,
} from "./ChatMessage.config";
import type { ChatMessageProps } from "./ChatMessage.types";
import "./ChatMessage.css";

function cls(...parts: (string | false | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

function isEmptyNode(node: React.ReactNode): boolean {
  return node == null || typeof node === "boolean" || node === "";
}

/** Says "started" and "finished" once each. Mounted only for messages that have streamed. */
function StreamStatus({ streaming, startText, endText }: { streaming: boolean; startText: string; endText: string }) {
  const [message, setMessage] = React.useState("");
  React.useEffect(() => {
    const announce = setTimeout(() => setMessage(streaming ? startText : endText), CHAT_MESSAGE_ANNOUNCE_DELAY_MS);
    const clear = streaming ? undefined : setTimeout(() => setMessage(""), CHAT_MESSAGE_ANNOUNCE_CLEAR_MS);
    return () => {
      clearTimeout(announce);
      if (clear !== undefined) clearTimeout(clear);
    };
  }, [streaming, startText, endText]);
  return (
    <span role="status" className="sr-only">
      {message}
    </span>
  );
}

/**
 * ChatMessage: one entry of a conversation. `from="user"` draws a bubble at the end of the row,
 * `from="assistant"` plain full-width text. Cards go in `children`, buttons in `actions`.
 */
const ChatMessageImpl = React.forwardRef<HTMLElement, ChatMessageProps>(function ChatMessage(
  {
    from,
    text,
    children,
    actions,
    latest = CHAT_MESSAGE_DEFAULTS.latest,
    streaming = CHAT_MESSAGE_DEFAULTS.streaming,
    authorLabel = CHAT_MESSAGE_AUTHOR_LABELS[from],
    streamingLabel = CHAT_MESSAGE_DEFAULTS.streamingLabel,
    completeLabel = CHAT_MESSAGE_DEFAULTS.completeLabel,
    actionsLabel = CHAT_MESSAGE_DEFAULTS.actionsLabel,
    className,
    ...rest
  },
  ref,
) {
  const authorId = React.useId();
  const [hasStreamed, setHasStreamed] = React.useState(streaming);
  if (streaming && !hasStreamed) setHasStreamed(true);

  const hasText = !isEmptyNode(text);
  const waiting = streaming && !hasText;
  const named = rest["aria-label"] != null || rest["aria-labelledby"] != null;

  return (
    <article
      aria-labelledby={named ? undefined : authorId}
      {...rest}
      ref={ref}
      className={cls("ds-chat-message", className)}
      data-from={from}
      data-latest={latest ? "true" : undefined}
      data-streaming={streaming ? "true" : undefined}
    >
      <span id={authorId} className="sr-only">
        {authorLabel}
      </span>
      {hasText ? (
        <div
          className="ds-chat-message__body"
          data-plain-text={typeof text === "string" ? "true" : undefined}
          aria-busy={streaming || undefined}
        >
          {text}
        </div>
      ) : null}
      {waiting ? (
        // The status below says the same to screen readers.
        <div className="ds-chat-message__waiting" aria-hidden="true">
          {streamingLabel}
        </div>
      ) : null}
      {isEmptyNode(children) ? null : <div className="ds-chat-message__cards">{children}</div>}
      {isEmptyNode(actions) ? null : (
        <div role="group" aria-label={actionsLabel} className="ds-chat-message__actions">
          {actions}
        </div>
      )}
      {hasStreamed ? (
        <StreamStatus streaming={streaming} startText={streamingLabel} endText={completeLabel} />
      ) : null}
    </article>
  );
});
ChatMessageImpl.displayName = "ChatMessage";

export const ChatMessage = React.memo(ChatMessageImpl);
ChatMessage.displayName = "ChatMessage";

export default ChatMessage;

export type { ChatMessageProps, ChatMessageFrom } from "./ChatMessage.types";
