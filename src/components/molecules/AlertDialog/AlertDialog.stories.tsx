import type { Meta, StoryObj } from "@storybook/react";
import AlertDialog from "./index";
import { useState } from "react";
import Button from "../../atoms/Button";
import { ConfirmDialogHost, alertDialog, confirmDialog } from "./confirm";

const meta: Meta<typeof AlertDialog> = {
  title: "Design System/Molecules/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    variant: { control: "select", options: ["info", "success", "warning", "error"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    confirmButtonVariant: {
      control: "select",
      options: ["primary", "link", "ghost", "outlinePrimary", "outlineSecondary", "danger"],
    },
    iconAnimated: { control: "boolean" },
    destructive: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof AlertDialog>;

export const Playground: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Information",
    description: "This is an informational message. You can use it to share updates or tips.",
    variant: "info",
    confirmText: "Got it",
    showCancel: false,
  },
};

const WithTrigger = (args: any) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open Alert
      </Button>
      <AlertDialog {...args} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export const Info: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Information",
    description: "This is an informational message. You can use it to share updates or tips.",
    variant: "info",
    confirmText: "Got it",
    showCancel: false,
  },
};

export const Success: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Success!",
    description: "Your changes have been saved successfully.",
    variant: "success",
    confirmText: "OK",
  },
};

export const Warning: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Warning",
    description: "This action may have unintended consequences.",
    variant: "warning",
    confirmText: "OK",
  },
};

export const Error: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Failed",
    description: "Something went wrong. Please try again or contact support.",
    variant: "error",
    confirmText: "OK",
  },
};

export const Destructive: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Delete item?",
    description: "This action cannot be undone. This will permanently delete the item.",
    variant: "error",
    destructive: true,
    confirmText: "Delete",
    showCancel: true,
    cancelText: "Cancel",
  },
};

export const WithoutAnimation: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Static icon",
    description: "Icon animation is disabled.",
    variant: "success",
    iconAnimated: false,
    confirmText: "OK",
  },
};

export const OkButtonNoBackground: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Success!",
    description: "OK button with no background, colored text only.",
    variant: "success",
    confirmText: "OK",
    confirmButtonVariant: "link",
    confirmButtonColor: "var(--color-state-success)",
  },
};

export const OkButtonCustomStyle: Story = {
  render: (args) => <WithTrigger {...args} />,
  args: {
    title: "Custom styled",
    description: "OK button with transparent background and custom color.",
    variant: "info",
    confirmText: "Got it",
    confirmButtonVariant: "ghost",
    confirmButtonColor: "var(--color-state-info)",
    confirmButtonBackground: "transparent",
  },
};

/**
 * Promise API: mount `<ConfirmDialogHost />` once near the app root, then
 * `if (!(await confirmDialog({ title: "Delete this item?", destructive: true }))) return;`
 * anywhere. Resolves `true` on confirm, `false` on cancel / Escape / backdrop.
 */
export const PromiseConfirm: Story = {
  render: function PromiseConfirmStory() {
    const [result, setResult] = useState("—");
    return (
      <div style={{ display: "flex", gap: "var(--space-1, 8px)", alignItems: "center", flexWrap: "wrap" }}>
        <ConfirmDialogHost />
        <Button
          variant="outlinePrimary"
          onClick={async () => {
            const ok = await confirmDialog({
              title: "Delete 3 rules?",
              description: "This cannot be undone.",
              confirmText: "Delete",
              destructive: true,
            });
            setResult(ok ? "Confirmed" : "Cancelled");
          }}
        >
          Delete rules
        </Button>
        <Button
          variant="outlineSecondary"
          onClick={async () => {
            await alertDialog({ title: "Upload failed", description: "The file is larger than 10 MB." });
            setResult("Alert closed");
          }}
        >
          Show alert
        </Button>
        <span>Result: {result}</span>
      </div>
    );
  },
};
