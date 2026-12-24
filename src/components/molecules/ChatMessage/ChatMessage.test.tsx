import React from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { readFileSync } from "fs";
import { join } from "path";
import { ChatMessage } from "./index";

const css = readFileSync(join(process.cwd(), "src/components/molecules/ChatMessage/ChatMessage.css"), "utf8");
const copy = <button type="button">Copy</button>;

describe("ChatMessage: rendering", () => {
  it.each([
    ["user", "You"],
    ["assistant", "Assistant"],
  ] as const)("from=%s is an article named %s", (from, name) => {
    render(<ChatMessage from={from} text="Hello" />);
    const article = screen.getByRole("article", { name });
    expect(article).toHaveAttribute("data-from", from);
    expect(article).toHaveTextContent("Hello");
  });

  it("authorLabel and aria-label override the name", () => {
    const { rerender } = render(<ChatMessage from="user" authorLabel="Asha" text="Hi" />);
    screen.getByRole("article", { name: "Asha" });
    rerender(<ChatMessage from="user" aria-label="Asha, 10:42" text="Hi" />);
    screen.getByRole("article", { name: "Asha, 10:42" });
  });

  it("keeps line breaks for strings only and never parses HTML", () => {
    const { container, rerender } = render(<ChatMessage from="user" text={"a\n<b>b</b>"} />);
    const body = () => container.querySelector(".ds-chat-message__body")!;
    expect(body()).toHaveAttribute("data-plain-text", "true");
    expect(body().textContent).toBe("a\n<b>b</b>");
    expect(container.querySelector("b")).toBeNull();
    rerender(<ChatMessage from="assistant" text={<p>rich</p>} />);
    expect(body()).not.toHaveAttribute("data-plain-text");
  });

  it("puts cards outside the body and omits empty parts", () => {
    const { container } = render(<ChatMessage from="user"><div>card</div></ChatMessage>);
    expect(container.querySelector(".ds-chat-message__body")).toBeNull();
    expect(container.querySelector(".ds-chat-message__cards")).toHaveTextContent("card");
    expect(screen.queryByRole("group")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("forwards ref, className and attributes", () => {
    const ref = React.createRef<HTMLElement>();
    render(<ChatMessage ref={ref} from="user" text="x" className="mine" id="m1" />);
    expect(ref.current).toHaveClass("ds-chat-message", "mine");
    expect(ref.current).toHaveAttribute("id", "m1");
  });
});

describe("ChatMessage: actions", () => {
  it("stay in the accessibility tree and the tab order on older messages", async () => {
    render(<ChatMessage from="assistant" text="x" actions={copy} />);
    expect(screen.getByRole("group", { name: "Message actions" })).toContainElement(screen.getByRole("button"));
    await userEvent.setup().tab();
    expect(screen.getByRole("button", { name: "Copy" })).toHaveFocus();
  });

  it("latest is exposed to the stylesheet, which hides only by opacity and never on touch", () => {
    render(<ChatMessage from="assistant" text="x" actions={copy} latest />);
    expect(screen.getByRole("article")).toHaveAttribute("data-latest", "true");
    expect(css).toMatch(/hover: hover\) and \(pointer: fine\)[\s\S]*:not\(\[data-latest="true"\], :hover, :focus-within\)[^}]*opacity: 0/);
    expect(css).toMatch(/any-pointer: coarse[\s\S]*opacity: 1/);
    expect(css).not.toMatch(/visibility: hidden|display: none/);
  });
});

describe("ChatMessage: streaming", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());
  const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

  it("announces start and end once each, never the tokens", () => {
    const { rerender, container } = render(<ChatMessage from="assistant" streaming />);
    const status = screen.getByRole("status");
    const heard: string[] = [];
    const observer = () => {
      const t = status.textContent ?? "";
      if (t && heard[heard.length - 1] !== t) heard.push(t);
    };
    expect(status).toHaveTextContent("");
    wait(150);
    observer();
    for (const text of ["The", "The answer", "The answer is 42"]) {
      rerender(<ChatMessage from="assistant" streaming text={text} />);
      wait(150);
      observer();
      const body = container.querySelector(".ds-chat-message__body")!;
      expect(body).toHaveAttribute("aria-busy", "true");
      expect(body.closest("[aria-live], [role=status], [role=log]")).toBeNull();
    }
    rerender(<ChatMessage from="assistant" text="The answer is 42" />);
    wait(150);
    observer();
    expect(heard).toEqual(["Writing a reply", "Reply finished"]);
    expect(container.querySelector("[aria-busy]")).toBeNull();
    wait(5000);
    expect(status).toHaveTextContent("");
  });

  it("shows the label until text arrives", () => {
    const { container, rerender } = render(<ChatMessage from="assistant" streaming streamingLabel="Thinking" />);
    const waiting = () => container.querySelector(".ds-chat-message__waiting");
    expect(waiting()).toHaveTextContent("Thinking");
    expect(waiting()).toHaveAttribute("aria-hidden", "true");
    rerender(<ChatMessage from="assistant" streaming streamingLabel="Thinking" text="A" />);
    expect(waiting()).toBeNull();
  });

  it("announces when an existing message starts streaming later", () => {
    const { rerender } = render(<ChatMessage from="assistant" text="old" />);
    rerender(<ChatMessage from="assistant" text="" streaming />);
    wait(150);
    expect(screen.getByRole("status")).toHaveTextContent("Writing a reply");
  });
});

it("ChatMessage has no axe violations", async () => {
  const { container } = render(
    <>
      <ChatMessage from="user" text="Hi" actions={copy} />
      <ChatMessage from="assistant" streaming />
      <ChatMessage from="assistant" text="Hello" actions={copy} latest><div>card</div></ChatMessage>
    </>,
  );
  const { violations } = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  expect(violations.map((v) => v.id)).toEqual([]);
});
