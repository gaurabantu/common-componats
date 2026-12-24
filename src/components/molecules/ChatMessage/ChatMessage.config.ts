import type { ChatMessageFrom } from "./ChatMessage.types";

export const CHAT_MESSAGE_DEFAULTS = {
  latest: false,
  streaming: false,
  streamingLabel: "Writing a reply",
  completeLabel: "Reply finished",
  actionsLabel: "Message actions",
} as const;

export const CHAT_MESSAGE_AUTHOR_LABELS: Record<ChatMessageFrom, string> = {
  user: "You",
  assistant: "Assistant",
};

/** A live region must be in the page before its text changes, or screen readers skip it. */
export const CHAT_MESSAGE_ANNOUNCE_DELAY_MS = 100;
/** The finished message is then cleared so it does not stay behind when reading the thread. */
export const CHAT_MESSAGE_ANNOUNCE_CLEAR_MS = 5000;
