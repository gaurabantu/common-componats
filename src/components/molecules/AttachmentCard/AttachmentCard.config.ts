import type { AttachmentImageSize, AttachmentKind, AttachmentLayout } from "./AttachmentCard.types";

export const ATTACHMENT_CARD_DEFAULTS: {
  kind: AttachmentKind;
  layout: AttachmentLayout;
  size: AttachmentImageSize;
} = {
  kind: "other",
  layout: "row",
  size: "md",
};

/** Tile label when the file name has no usable extension. */
export const ATTACHMENT_KIND_LABELS: Record<AttachmentKind, string> = {
  spreadsheet: "XLS",
  pdf: "PDF",
  document: "DOC",
  presentation: "PPT",
  html: "HTML",
  image: "IMG",
  other: "FILE",
};

export const ATTACHMENT_KINDS = Object.keys(ATTACHMENT_KIND_LABELS) as AttachmentKind[];
export const ATTACHMENT_LAYOUTS: readonly AttachmentLayout[] = ["row", "compact"];
export const ATTACHMENT_IMAGE_SIZES: readonly AttachmentImageSize[] = ["sm", "md", "lg"];
