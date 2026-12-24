import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Button from "../../atoms/Button";
import { AttachmentCard } from "../AttachmentCard";
import { ChatMessage } from "./index";

const CopyIcon = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M9 9h10v10H9zM5 15V5h10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);
const RetryIcon = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M19 12a7 7 0 1 1-2-5l2 2M19 4v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const actions = (
  <>
    <Button variant="ghost" size="sm" icon={CopyIcon} ariaLabel="Copy" />
    <Button variant="ghost" size="sm" icon={RetryIcon} ariaLabel="Try again" />
  </>
);
const ANSWER =
  "Sales grew 12% in the third quarter. The north region led with 18%, while the west stayed flat after two delayed launches.";

const meta: Meta<typeof ChatMessage> = {
  title: "Design System/Molecules/ChatMessage",
  component: ChatMessage,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One entry of a conversation. `user` is a bubble at the end of the row (70% at most), `assistant` plain " +
          "full-width text. `text` is the body, `children` the cards under it, `actions` the buttons: on hover and " +
          "focus for older messages, always for `latest` and on touch. While `streaming`, screen readers hear one " +
          "\"started\" and one \"finished\" message, never the tokens; do not wrap the thread in another live region.",
      },
    },
  },
  argTypes: {
    from: { control: "inline-radio", options: ["user", "assistant"] },
    text: { control: "text" },
    latest: { control: "boolean" },
    streaming: { control: "boolean" },
    authorLabel: { control: "text" },
    streamingLabel: { control: "text" },
    completeLabel: { control: "text" },
    actionsLabel: { control: "text" },
    actions: { control: false },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof ChatMessage>;

export const Playground: Story = {
  args: { from: "assistant", text: ANSWER, latest: true, streaming: false, actions },
};

export const User: Story = { args: { from: "user", text: "How did sales do last quarter?\nPlease compare regions." } };

export const Assistant: Story = { args: { from: "assistant", text: ANSWER } };

export const WithCards: Story = {
  render: () => (
    <div className="sb-page sb-stack">
      <ChatMessage from="user" text="Summarise this file">
        <AttachmentCard name="Q3 sales by region.xlsx" kind="spreadsheet" meta="Spreadsheet, 24 KB" />
      </ChatMessage>
      <ChatMessage from="assistant" latest text="Here is the summary." actions={actions}>
        <AttachmentCard name="Summary.docx" kind="document" meta="Document, 18 KB" href="#summary" />
      </ChatMessage>
    </div>
  ),
};

/** Older messages show their actions on hover and focus, the latest one always. */
export const Conversation: Story = {
  render: () => (
    <div className="sb-page sb-stack">
      <ChatMessage from="user" text="How did sales do last quarter?" actions={actions} />
      <ChatMessage from="assistant" text={ANSWER} actions={actions} />
      <ChatMessage from="user" text="Why was the west flat?" actions={actions} />
      <ChatMessage
        from="assistant"
        latest
        actions={actions}
        text={
          <ul>
            <li>Two launches moved to October.</li>
            <li>One large account renewed early, in June.</li>
          </ul>
        }
      />
    </div>
  ),
};

export const Waiting: Story = { args: { from: "assistant", streaming: true, latest: true } };

export const Streaming: Story = {
  render: function Render() {
    const words = ANSWER.split(" ");
    const [count, setCount] = React.useState(0);
    const running = count < words.length;
    React.useEffect(() => {
      if (!running) return undefined;
      const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 1200 : 120);
      return () => clearTimeout(t);
    }, [count, running]);
    return (
      <div className="sb-page sb-stack">
        <ChatMessage from="assistant" latest streaming={running} text={words.slice(0, count).join(" ")} />
        <Button variant="outlineSecondary" size="md" disabled={running} onClick={() => setCount(0)}>
          Replay
        </Button>
      </div>
    );
  },
};

export const LongUnbrokenText: Story = {
  args: { from: "user", text: "https://example.com/reports/" + "segment".repeat(40) },
};
