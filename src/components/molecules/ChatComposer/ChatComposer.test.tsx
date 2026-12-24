import React from "react";
import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { createPortal } from "react-dom";
import { ChatComposer } from "./index";
import type { ChatComposerProps } from "./ChatComposer.types";

function setup(props: Partial<ChatComposerProps> = {}) {
  const onSend = vi.fn();
  const utils = render(<ChatComposer onSend={onSend} {...props} />);
  return { ...utils, onSend, user: userEvent.setup(), field: () => screen.getByRole("textbox") as HTMLTextAreaElement };
}
const button = (name: string) => screen.getByRole("button", { name });

describe("ChatComposer: rendering", () => {
  it("renders a named multi-line field, the keyboard hint and a blocked Send button", () => {
    const { field } = setup();
    expect(field().tagName).toBe("TEXTAREA");
    expect(field()).toHaveAccessibleName("Message");
    expect(field()).toHaveAccessibleDescription(/Enter to send/);
    expect(button("Send")).toHaveAttribute("aria-disabled", "true");
    expect(button("Send")).toHaveAttribute("type", "button");
  });

  it("renders the slots: attachments before the field, actions after it", () => {
    const { field } = setup({
      attachments: <span>file</span>,
      leadingActions: <button type="button">Attach</button>,
      trailingActions: <button type="button">Model</button>,
    });
    const after = Node.DOCUMENT_POSITION_FOLLOWING;
    expect(screen.getByRole("group", { name: "Attachments" }).compareDocumentPosition(field()) & after).toBeTruthy();
    expect(field().compareDocumentPosition(button("Attach")) & after).toBeTruthy();
    expect(button("Attach").compareDocumentPosition(button("Model")) & after).toBeTruthy();
    expect(button("Model").compareDocumentPosition(button("Send")) & after).toBeTruthy();
  });

  it("uses the label props", () => {
    const { rerender } = render(<ChatComposer label="Nachricht" sendLabel="Senden" stopLabel="Stopp" keyboardHint="" />);
    expect(screen.getByRole("textbox", { name: "Nachricht" })).not.toHaveAttribute("aria-describedby");
    button("Senden");
    rerender(<ChatComposer label="Nachricht" sendLabel="Senden" stopLabel="Stopp" keyboardHint="" running />);
    button("Stopp");
  });

  it("forwards the ref to the textarea and other attributes to the root", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<ChatComposer ref={ref} data-testid="root" className="mine" textareaProps={{ id: "msg", maxLength: 10 }} />);
    expect(ref.current).toBe(screen.getByRole("textbox"));
    expect(ref.current).toHaveAttribute("id", "msg");
    expect(ref.current).toHaveAttribute("maxlength", "10");
    expect(screen.getByTestId("root")).toHaveClass("ds-chat-composer", "mine");
  });

  it("fits its height to the content, up to maxHeight", () => {
    const spy = vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(84);
    try {
      const { field } = setup({ maxHeight: 160 });
      fireEvent.change(field(), { target: { value: "a\nb\nc" } });
      expect(field().style.height).toBe("84px");
      expect(field().style.maxHeight).toBe("160px");
    } finally {
      spy.mockRestore();
    }
  });
});

describe("ChatComposer: sending", () => {
  it("Enter sends the text and clears the field", async () => {
    const { user, field, onSend } = setup();
    await user.type(field(), "Hello{Enter}");
    expect(onSend).toHaveBeenCalledTimes(1);
    expect(onSend).toHaveBeenCalledWith("Hello");
    expect(field()).toHaveValue("");
  });

  it("Shift+Enter adds a line", async () => {
    const { user, field, onSend } = setup();
    await user.type(field(), "a{Shift>}{Enter}{/Shift}b");
    expect(field()).toHaveValue("a\nb");
    expect(onSend).not.toHaveBeenCalled();
  });

  it.each([{ isComposing: true }, { keyCode: 229 }])("Enter during IME composition does not send (%o)", (init) => {
    const { field, onSend } = setup({ defaultValue: "にほん" });
    const event = createEvent.keyDown(field(), { key: "Enter", ...init });
    fireEvent(field(), event);
    expect(onSend).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it("a held Enter does not send again", () => {
    const { field, onSend } = setup({ hasAttachments: true });
    fireEvent.keyDown(field(), { key: "Enter" });
    fireEvent.keyDown(field(), { key: "Enter", repeat: true });
    expect(onSend).toHaveBeenCalledTimes(1);
  });

  it("does nothing for empty or whitespace text", async () => {
    const { user, field, onSend } = setup();
    await user.type(field(), "  {Enter}");
    await user.click(button("Send"));
    expect(onSend).not.toHaveBeenCalled();
    expect(field()).toHaveValue("  ");
  });

  it("the Send button sends and returns focus to the field", async () => {
    const { user, field, onSend } = setup({ defaultValue: "Hi" });
    expect(button("Send")).not.toHaveAttribute("aria-disabled");
    await user.click(button("Send"));
    expect(onSend).toHaveBeenCalledWith("Hi");
    expect(field()).toHaveFocus();
  });

  it("hasAttachments allows an empty message; sendDisabled blocks it", async () => {
    const { user, field, onSend, rerender } = setup({ hasAttachments: true });
    await user.type(field(), "{Enter}");
    expect(onSend).toHaveBeenCalledWith("");
    rerender(<ChatComposer onSend={onSend} hasAttachments sendDisabled />);
    await user.type(field(), "x{Enter}");
    await user.click(button("Send"));
    expect(onSend).toHaveBeenCalledTimes(1);
  });

  it("controlled: reports changes and never edits the value itself", async () => {
    const onValueChange = vi.fn();
    const { user, field } = setup({ value: "Hi", onValueChange });
    await user.type(field(), "!");
    expect(onValueChange).toHaveBeenLastCalledWith("Hi!");
    expect(field()).toHaveValue("Hi");
    await user.type(field(), "{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(field()).toHaveValue("Hi");
  });

  it("clearOnSend={false} keeps the text", async () => {
    const { user, field } = setup({ clearOnSend: false });
    await user.type(field(), "Hi{Enter}");
    expect(field()).toHaveValue("Hi");
  });

  it("textareaProps.onKeyDown can take over Enter", async () => {
    const { user, field, onSend } = setup({ textareaProps: { onKeyDown: (e) => e.preventDefault() }, defaultValue: "@an" });
    await user.type(field(), "{Enter}");
    expect(onSend).not.toHaveBeenCalled();
  });

  it("disabled blocks typing and sending", () => {
    const { field } = setup({ disabled: true, defaultValue: "Hi" });
    expect(field()).toBeDisabled();
    expect(button("Send")).toBeDisabled();
  });
});

describe("ChatComposer: running", () => {
  it("Send becomes Stop on the same element, so focus stays", async () => {
    const onStop = vi.fn();
    const { user, rerender, onSend } = setup({ defaultValue: "draft" });
    const send = button("Send");
    send.focus();
    rerender(<ChatComposer onSend={onSend} onStop={onStop} running />);
    expect(button("Stop")).toBe(send);
    expect(send).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Send" })).toBeNull();
    await user.keyboard("{Enter}");
    expect(onStop).toHaveBeenCalledTimes(1);
    rerender(<ChatComposer onSend={onSend} onStop={onStop} />);
    expect(send).toHaveFocus();
  });

  it("allows typing but Enter does not send", async () => {
    const { user, field, onSend } = setup({ running: true });
    await user.type(field(), "next{Enter}");
    expect(field()).toHaveValue("next");
    expect(onSend).not.toHaveBeenCalled();
  });

  it("Escape requests a stop only while running", async () => {
    const onStopRequest = vi.fn();
    const { user, field, rerender } = setup({ onStopRequest });
    await user.type(field(), "{Escape}");
    expect(onStopRequest).not.toHaveBeenCalled();
    rerender(<ChatComposer onStopRequest={onStopRequest} running />);
    await user.type(field(), "{Escape}");
    expect(onStopRequest).toHaveBeenCalledTimes(1);
  });

  it("without onStopRequest, Escape is left to the page", () => {
    const { field } = setup({ running: true });
    const event = createEvent.keyDown(field(), { key: "Escape" });
    fireEvent(field(), event);
    expect(event.defaultPrevented).toBe(false);
  });

  it("ignores Escape from a portalled menu", () => {
    const onStopRequest = vi.fn();
    setup({ running: true, onStopRequest, leadingActions: createPortal(<button type="button">Item</button>, document.body) });
    fireEvent.keyDown(button("Item"), { key: "Escape" });
    expect(onStopRequest).not.toHaveBeenCalled();
  });
});

describe("ChatComposer: focus and a11y", () => {
  it("moves focus to the field when the focused attachment is removed", async () => {
    function Host() {
      const [on, setOn] = React.useState(true);
      return (
        <ChatComposer
          attachments={on ? <button type="button" onClick={() => setOn(false)}>Remove</button> : null}
        />
      );
    }
    render(<Host />);
    await userEvent.setup().click(button("Remove"));
    expect(screen.queryByRole("button", { name: "Remove" })).toBeNull();
    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("a click on the empty surface focuses the field, a click on a slot control does not", async () => {
    const { user, field, container } = setup({ leadingActions: <button type="button">Attach</button> });
    await user.click(button("Attach"));
    expect(field()).not.toHaveFocus();
    await user.click(container.querySelector(".ds-chat-composer__controls")!);
    expect(field()).toHaveFocus();
  });

  it("Tab order: attachments, field, leading, trailing, Send", async () => {
    const { user, field } = setup({
      defaultValue: "x",
      attachments: <button type="button">File</button>,
      leadingActions: <button type="button">Attach</button>,
      trailingActions: <button type="button">Model</button>,
    });
    for (const el of [button("File"), field(), button("Attach"), button("Model"), button("Send")]) {
      await user.tab();
      expect(el).toHaveFocus();
    }
  });

  it.each([{}, { running: true }, { disabled: true }, { attachments: <span>file</span>, hasAttachments: true }])(
    "has no axe violations (%o)",
    async (props) => {
      const { container } = setup(props);
      const { violations } = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
      expect(violations.map((v) => v.id)).toEqual([]);
    },
  );
});
