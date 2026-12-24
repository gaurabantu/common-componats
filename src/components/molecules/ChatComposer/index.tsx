"use client";

import React from "react";
import Button from "../../atoms/Button";
import { CHAT_COMPOSER_DEFAULTS } from "./ChatComposer.config";
import type { ChatComposerProps } from "./ChatComposer.types";
import "./ChatComposer.css";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function cls(...parts: (string | false | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

const SEND_ICON = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const STOP_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
  </svg>
);

/** Enter that confirms an IME candidate, not a message (Safari reports it only as keyCode 229). */
function isComposing(e: React.KeyboardEvent): boolean {
  return e.nativeEvent.isComposing || e.keyCode === 229;
}

/**
 * ChatComposer: a message field that grows with its text, with slots for attachments and actions
 * and one button that is Send, or Stop while `running`. Enter sends, Shift+Enter adds a line.
 * `ref` reaches the `<textarea>`; `className` and other attributes go to the root.
 */
const ChatComposerImpl = React.forwardRef<HTMLTextAreaElement, ChatComposerProps>(function ChatComposer(
  {
    value: valueProp,
    defaultValue = CHAT_COMPOSER_DEFAULTS.defaultValue,
    onValueChange,
    onSend,
    clearOnSend = CHAT_COMPOSER_DEFAULTS.clearOnSend,
    running = CHAT_COMPOSER_DEFAULTS.running,
    onStop,
    onStopRequest,
    hasAttachments = CHAT_COMPOSER_DEFAULTS.hasAttachments,
    sendDisabled = CHAT_COMPOSER_DEFAULTS.sendDisabled,
    disabled = CHAT_COMPOSER_DEFAULTS.disabled,
    attachments,
    leadingActions,
    trailingActions,
    minRows = CHAT_COMPOSER_DEFAULTS.minRows,
    maxHeight = CHAT_COMPOSER_DEFAULTS.maxHeight,
    placeholder = CHAT_COMPOSER_DEFAULTS.placeholder,
    label = CHAT_COMPOSER_DEFAULTS.label,
    sendLabel = CHAT_COMPOSER_DEFAULTS.sendLabel,
    stopLabel = CHAT_COMPOSER_DEFAULTS.stopLabel,
    attachmentsLabel = CHAT_COMPOSER_DEFAULTS.attachmentsLabel,
    keyboardHint = CHAT_COMPOSER_DEFAULTS.keyboardHint,
    sendIcon = SEND_ICON,
    stopIcon = STOP_ICON,
    textareaProps,
    className,
    onKeyDown,
    onMouseDown,
    ...rest
  },
  ref,
) {
  const [innerValue, setInnerValue] = React.useState(defaultValue);
  const value = valueProp ?? innerValue;
  const setValue = (next: string) => {
    if (valueProp === undefined) setInnerValue(next);
    onValueChange?.(next);
  };

  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const setTextareaRef = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      textareaRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = node;
    },
    [ref],
  );
  const hintId = React.useId();

  const fitHeight = React.useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    // 0 while hidden (display: none); the resize observer fits it once it is shown.
    if (el.scrollHeight > 0) el.style.height = `${el.scrollHeight}px`;
  }, []);

  useIsomorphicLayoutEffect(fitHeight, [fitHeight, value, minRows, placeholder]);

  // A new width re-wraps the text.
  React.useEffect(() => {
    const el = textareaRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    let width = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      fitHeight();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [fitHeight]);

  // Removing the focused attachment would drop focus to <body>; continue in the text field instead.
  const focusedAttachment = React.useRef<Element | null>(null);
  useIsomorphicLayoutEffect(() => {
    const el = focusedAttachment.current;
    if (!el || el.isConnected) return;
    focusedAttachment.current = null;
    if (document.activeElement === document.body) textareaRef.current?.focus();
  });

  const canSend = !disabled && !sendDisabled && !running && (value.trim() !== "" || hasAttachments);

  const send = () => {
    if (!canSend) return;
    onSend?.(value);
    if (clearOnSend && value !== "") setValue("");
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    textareaProps?.onKeyDown?.(e);
    if (e.defaultPrevented || e.key !== "Enter" || e.shiftKey || e.altKey || isComposing(e)) return;
    e.preventDefault();
    if (!e.repeat) send();
  };

  const handleRootKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.key !== "Escape" || !running || !onStopRequest || e.defaultPrevented || isComposing(e)) return;
    // React also bubbles keys from portals: Escape in a menu opened from a slot belongs to that menu.
    if (!e.currentTarget.contains(e.target as Node)) return;
    e.preventDefault();
    e.stopPropagation();
    onStopRequest();
  };

  const handleRootMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseDown?.(e);
    if (e.defaultPrevented || disabled || e.button !== 0) return;
    const target = e.target as HTMLElement;
    // Only the empty parts of the surface act as the field.
    if (target !== e.currentTarget && !target.hasAttribute("data-composer-surface")) return;
    e.preventDefault();
    textareaRef.current?.focus();
  };

  const describedBy =
    cls(textareaProps?.["aria-describedby"], keyboardHint !== "" && hintId) || undefined;

  return (
    <div
      {...rest}
      className={cls("ds-chat-composer", className)}
      data-running={running ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      onKeyDown={handleRootKeyDown}
      onMouseDown={handleRootMouseDown}
    >
      {attachments ? (
        <div
          role="group"
          aria-label={attachmentsLabel}
          className="ds-chat-composer__attachments"
          data-composer-surface=""
          onFocus={(e) => {
            focusedAttachment.current = e.target;
          }}
          onBlur={() => {
            focusedAttachment.current = null;
          }}
        >
          {attachments}
        </div>
      ) : null}
      <textarea
        aria-label={textareaProps?.["aria-labelledby"] ? undefined : label}
        {...textareaProps}
        ref={setTextareaRef}
        className={cls("ds-chat-composer__input", textareaProps?.className)}
        style={{ ...textareaProps?.style, maxHeight }}
        rows={minRows}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        aria-describedby={describedBy}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleTextareaKeyDown}
      />
      {keyboardHint !== "" ? (
        <span id={hintId} className="sr-only">
          {keyboardHint}
        </span>
      ) : null}
      <div className="ds-chat-composer__controls" data-composer-surface="">
        <div className="ds-chat-composer__leading" data-composer-surface="">
          {leadingActions}
        </div>
        <div className="ds-chat-composer__trailing" data-composer-surface="">
          {trailingActions}
          {/* One element for both roles, and aria-disabled instead of disabled, so focus is never dropped. */}
          <Button
            type="button"
            variant="primary"
            size="md"
            ripple={false}
            className="ds-chat-composer__send"
            icon={running ? stopIcon : sendIcon}
            ariaLabel={running ? stopLabel : sendLabel}
            disabled={disabled}
            aria-disabled={!disabled && !running && !canSend ? true : undefined}
            onClick={() => {
              if (running) {
                onStop?.();
              } else if (canSend) {
                send();
                textareaRef.current?.focus();
              }
            }}
          />
        </div>
      </div>
    </div>
  );
});
ChatComposerImpl.displayName = "ChatComposer";

export const ChatComposer = React.memo(ChatComposerImpl);
ChatComposer.displayName = "ChatComposer";

export default ChatComposer;

export type { ChatComposerProps, ChatComposerTextareaProps } from "./ChatComposer.types";
