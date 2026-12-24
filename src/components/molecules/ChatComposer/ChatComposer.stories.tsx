import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Button from "../../atoms/Button";
import { AttachmentCard } from "../AttachmentCard";
import { ChatMessage } from "../ChatMessage";
import { ChatComposer } from "./index";

const PlusIcon = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const attach = <Button variant="ghost" size="md" icon={PlusIcon} ariaLabel="Add files" />;
const model = (
  <Button variant="ghost" size="md">
    Balanced
  </Button>
);

const meta: Meta<typeof ChatComposer> = {
  title: "Design System/Molecules/ChatComposer",
  component: ChatComposer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Message field that grows with its text. Enter sends, Shift+Enter adds a line, Enter that confirms an " +
          "input-method candidate does neither. Slots: `attachments` above the text, `leadingActions` and " +
          "`trailingActions` in the control row. While `running`, Send becomes Stop and `onStopRequest` receives Escape.",
      },
    },
  },
  argTypes: {
    value: { control: "text" },
    defaultValue: { control: "text" },
    placeholder: { control: "text" },
    running: { control: "boolean" },
    hasAttachments: { control: "boolean" },
    sendDisabled: { control: "boolean" },
    disabled: { control: "boolean" },
    clearOnSend: { control: "boolean" },
    minRows: { control: { type: "number", min: 1, max: 8 } },
    maxHeight: { control: "text" },
    label: { control: "text" },
    sendLabel: { control: "text" },
    stopLabel: { control: "text" },
    attachmentsLabel: { control: "text" },
    keyboardHint: { control: "text" },
    onSend: { action: "send" },
    onValueChange: { action: "valueChange" },
    onStop: { action: "stop" },
    onStopRequest: { action: "stopRequest" },
    attachments: { control: false },
    leadingActions: { control: false },
    trailingActions: { control: false },
    sendIcon: { control: false },
    stopIcon: { control: false },
    textareaProps: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof ChatComposer>;

export const Playground: Story = {
  args: { placeholder: "Ask a question", leadingActions: attach, trailingActions: model },
};

export const WithText: Story = {
  args: { defaultValue: "Compare the last two quarters", leadingActions: attach, trailingActions: model },
};

export const Running: Story = { args: { running: true, leadingActions: attach, trailingActions: model } };

export const Disabled: Story = { args: { disabled: true, defaultValue: "You can no longer reply here" } };

/** Grows to `maxHeight`, then scrolls. */
export const LongText: Story = {
  args: {
    leadingActions: attach,
    defaultValue: Array.from({ length: 14 }, (_, i) => `Line ${i + 1} of a long message`).join("\n"),
  },
};

export const WithAttachments: Story = {
  render: function Render() {
    const [files, setFiles] = React.useState(["Q3 sales by region.xlsx", "Q2 sales by region.xlsx"]);
    return (
      <ChatComposer
        leadingActions={attach}
        trailingActions={model}
        hasAttachments={files.length > 0}
        attachments={
          files.length > 0
            ? files.map((name) => (
                <AttachmentCard
                  key={name}
                  name={name}
                  kind="spreadsheet"
                  meta="Spreadsheet, 24 KB"
                  onRemove={() => setFiles((list) => list.filter((f) => f !== name))}
                />
              ))
            : undefined
        }
      />
    );
  },
};

/** Send a message, then stop the reply with the button or Escape. */
export const InAConversation: Story = {
  render: function Render() {
    const [thread, setThread] = React.useState<{ id: number; from: "user" | "assistant"; text: string }[]>([]);
    const [running, setRunning] = React.useState(false);
    const nextId = React.useRef(0);
    React.useEffect(() => {
      if (!running) return undefined;
      const t = setTimeout(() => {
        setThread((list) => list.map((m, i) => (i === list.length - 1 ? { ...m, text: "Here is a sample reply." } : m)));
        setRunning(false);
      }, 4000);
      return () => clearTimeout(t);
    }, [running]);
    const stop = () => {
      setThread((list) => list.map((m, i) => (i === list.length - 1 ? { ...m, text: "Stopped." } : m)));
      setRunning(false);
    };
    return (
      <div className="sb-page sb-stack">
        {thread.map((m, i) => (
          <ChatMessage
            key={m.id}
            from={m.from}
            text={m.text}
            latest={i === thread.length - 1}
            streaming={running && i === thread.length - 1}
          />
        ))}
        <ChatComposer
          leadingActions={attach}
          running={running}
          onStop={stop}
          onStopRequest={stop}
          onSend={(text) => {
            const id = nextId.current;
            nextId.current += 2;
            setThread((list) => [...list, { id, from: "user", text }, { id: id + 1, from: "assistant", text: "" }]);
            setRunning(true);
          }}
        />
      </div>
    );
  },
};
