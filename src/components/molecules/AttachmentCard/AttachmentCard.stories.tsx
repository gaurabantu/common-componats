import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { AttachmentCard } from "./index";
import { ATTACHMENT_IMAGE_SIZES, ATTACHMENT_KINDS, ATTACHMENT_LAYOUTS } from "./AttachmentCard.config";
import type { AttachmentCardProps } from "./AttachmentCard.types";

const PHOTO =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="lightsteelblue"/><circle cx="140" cy="60" r="24" fill="lightyellow"/><path d="M0 170 70 90l50 55 30-30 50 55v30H0z" fill="slategray"/></svg>',
  );

const FILES: Pick<AttachmentCardProps, "name" | "kind" | "meta">[] = [
  { name: "Q3 sales by region.xlsx", kind: "spreadsheet", meta: "Spreadsheet, 24 KB" },
  { name: "Vendor agreement signed copy 2026.pdf", kind: "pdf", meta: "PDF, 1.2 MB" },
  { name: "Project brief.docx", kind: "document", meta: "Document, 88 KB" },
  { name: "Board review.pptx", kind: "presentation", meta: "Presentation, 4 MB" },
  { name: "Landing page.html", kind: "html", meta: "Web page, 12 KB" },
  { name: "Floor plan.heic", kind: "image", meta: "Image, 3 MB" },
  { name: "Backup", kind: "other", meta: "File, 640 KB" },
];

const meta: Meta<typeof AttachmentCard> = {
  title: "Design System/Molecules/AttachmentCard",
  component: AttachmentCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A file in a chat message, composer or form. `layout=\"row\"` for lists, `\"compact\"` for a strip of " +
          "cards, and an image preview for `kind=\"image\"` with `src`. `href` / `onClick` make the card one link or " +
          "button (unsafe URLs are ignored); `onRemove` adds a separate button, shown on hover, focus and touch.",
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    kind: { control: "select", options: ATTACHMENT_KINDS },
    layout: { control: "inline-radio", options: [...ATTACHMENT_LAYOUTS] },
    size: { control: "inline-radio", options: [...ATTACHMENT_IMAGE_SIZES] },
    meta: { control: "text" },
    extension: { control: "text" },
    src: { control: "text" },
    alt: { control: "text" },
    href: { control: "text" },
    target: { control: "text" },
    removeLabel: { control: "text" },
    icon: { control: false },
    onClick: { action: "click" },
    onRemove: { action: "remove" },
  },
};
export default meta;
type Story = StoryObj<typeof AttachmentCard>;

const noop = () => undefined;
const strip: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: "var(--space-2)" };

export const Playground: Story = {
  args: { name: "Q3 sales by region.xlsx", kind: "spreadsheet", layout: "row", meta: "Spreadsheet, 24 KB" },
};

export const Row: Story = {
  render: () => (
    <div style={strip}>
      {FILES.map((f) => (
        <AttachmentCard key={f.name} {...f} />
      ))}
    </div>
  ),
};

export const Compact: Story = {
  render: () => (
    <div style={strip}>
      {FILES.map((f) => (
        <AttachmentCard key={f.name} {...f} layout="compact" />
      ))}
    </div>
  ),
};

export const ImageSizes: Story = {
  render: () => (
    <div style={strip}>
      {ATTACHMENT_IMAGE_SIZES.map((size) => (
        <AttachmentCard key={size} kind="image" name="Mountains.svg" alt="Mountains under a pale sun" src={PHOTO} size={size} />
      ))}
    </div>
  ),
};

/** Hover or Tab to a card to see the remove button. */
export const InteractiveAndRemovable: Story = {
  render: function Render() {
    const [files, setFiles] = React.useState(FILES.slice(0, 3));
    const remove = (name: string) => () => setFiles((list) => list.filter((f) => f.name !== name));
    return (
      <div className="sb-stack">
        <div style={strip}>
          {files.map((f) => (
            <AttachmentCard key={f.name} {...f} onClick={noop} onRemove={remove(f.name)} />
          ))}
        </div>
        <div style={strip}>
          {files.map((f) => (
            <AttachmentCard key={f.name} {...f} layout="compact" href="#file" onRemove={remove(f.name)} />
          ))}
          <AttachmentCard kind="image" name="Mountains.svg" src={PHOTO} size="sm" onClick={noop} onRemove={noop} />
        </div>
      </div>
    );
  },
};

/** A preview that cannot load becomes a file card. */
export const BrokenImage: Story = {
  args: { kind: "image", name: "Missing.png", meta: "Image, 2 MB", src: "data:image/png;base64,AAAA" },
};
