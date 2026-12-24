import type { HTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import type { IconSource } from "../../atoms/Icon";

/** Native `<textarea>` attributes the composer does not manage itself (`onPaste`, `onKeyDown`, `maxLength`, `id`, …). */
export type ChatComposerTextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "value" | "defaultValue" | "onChange" | "rows" | "placeholder" | "disabled" | "children"
>;

export interface ChatComposerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "defaultValue"> {
  /** Controlled text. */
  value?: string;
  /** Initial text when uncontrolled. @default "" */
  defaultValue?: string;
  /** Fired on every edit, and with `""` when the composer clears itself after a send. */
  onValueChange?: (value: string) => void;
  /**
   * Enter or the Send button, with the text exactly as typed (not trimmed). Never fires while
   * `running`, `disabled` or `sendDisabled`, nor when there is neither text nor an attachment.
   */
  onSend?: (value: string) => void;
  /** Empty the text after `onSend`. Set `false` to keep it until the request succeeds. @default true */
  clearOnSend?: boolean;
  /** A reply is being produced: Send becomes Stop. Typing stays possible, Enter does nothing. @default false */
  running?: boolean;
  /** Stop button. */
  onStop?: () => void;
  /** Escape pressed inside the composer while `running`. Omit to leave Escape to the page. */
  onStopRequest?: () => void;
  /** Allows sending without text (the consumer owns the attachment list). @default false */
  hasAttachments?: boolean;
  /** Blocks sending but not typing, e.g. while a file uploads. @default false */
  sendDisabled?: boolean;
  /** Disables the text field and the Send / Stop button. @default false */
  disabled?: boolean;
  /** Slot above the text, e.g. `AttachmentCard`s. If the focused item is removed, focus moves to the text field. */
  attachments?: ReactNode;
  /** Slot at the start of the control row (attach, tools). */
  leadingActions?: ReactNode;
  /** Slot at the end of the control row, before Send (model picker, voice). */
  trailingActions?: ReactNode;
  /** Rows shown when empty. @default 1 */
  minRows?: number;
  /** The text field grows to this height, then scrolls (number = px). @default "12.5rem" */
  maxHeight?: number | string;
  /** @default "Write a message" */
  placeholder?: string;
  /** Accessible name of the text field. @default "Message" */
  label?: string;
  /** Accessible name of the Send button. @default "Send" */
  sendLabel?: string;
  /** Accessible name of the Stop button. @default "Stop" */
  stopLabel?: string;
  /** Accessible name of the attachments group. @default "Attachments" */
  attachmentsLabel?: string;
  /** Read to screen readers as the field's description; `""` removes it. @default "Press Enter to send, Shift and Enter for a new line" */
  keyboardHint?: string;
  /** Replaces the arrow glyph. */
  sendIcon?: IconSource;
  /** Replaces the square glyph. */
  stopIcon?: IconSource;
  /** Extra attributes for the `<textarea>`. `preventDefault()` in its `onKeyDown` skips the built-in keys (e.g. an open mention list). */
  textareaProps?: ChatComposerTextareaProps;
}
