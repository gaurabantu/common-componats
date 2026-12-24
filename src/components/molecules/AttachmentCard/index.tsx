"use client";

import React from "react";
import { isSafeHref } from "../../../utils/safeHref";
import Button from "../../atoms/Button";
import { ATTACHMENT_CARD_DEFAULTS, ATTACHMENT_KIND_LABELS } from "./AttachmentCard.config";
import type { AttachmentCardProps } from "./AttachmentCard.types";
import "./AttachmentCard.css";

function cls(...parts: (string | false | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** "Q3 plan.xlsx" → "XLSX"; undefined when there is no extension or it does not fit the tile. */
function extensionOf(name: string): string | undefined {
  return /[^.]\.([a-z0-9]{1,4})$/i.exec(name.trim())?.[1].toUpperCase();
}

const REMOVE_ICON = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M7 7l10 10M17 7L7 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/**
 * AttachmentCard: a file in a message or composer, as a `row`, a `compact` card or an image preview.
 * With `href` / `onClick` the card is one link / button; the remove button is its sibling, never nested.
 */
const AttachmentCardImpl = React.forwardRef<HTMLDivElement, AttachmentCardProps>(function AttachmentCard(
  {
    name,
    kind = ATTACHMENT_CARD_DEFAULTS.kind,
    layout = ATTACHMENT_CARD_DEFAULTS.layout,
    meta,
    extension,
    icon,
    src,
    alt = name,
    size = ATTACHMENT_CARD_DEFAULTS.size,
    href,
    target,
    onClick,
    onRemove,
    removeLabel = `Remove ${name}`,
    className,
    ...rest
  },
  ref,
) {
  const [failedSrc, setFailedSrc] = React.useState<string | undefined>(undefined);
  const isPreview = kind === "image" && !!src && src !== failedSrc;

  const fromName = extensionOf(name);
  const label = extension ?? fromName ?? ATTACHMENT_KIND_LABELS[kind];
  // The name already says it; read the label only when it adds something.
  const labelIsRedundant = label.toUpperCase() === fromName;

  const labelNode = (
    <span className="ds-attachment-card__ext" aria-hidden={labelIsRedundant || undefined}>
      {label}
    </span>
  );
  const nameNode = (
    <span className="ds-attachment-card__name" title={name}>
      {name}
    </span>
  );
  const metaNode = meta != null && meta !== "" ? <span className="ds-attachment-card__meta">{meta}</span> : null;

  let content: React.ReactNode;
  if (isPreview) {
    content = (
      <img
        className="ds-attachment-card__image"
        src={src}
        alt={alt}
        title={name}
        draggable={false}
        onError={() => setFailedSrc(src)}
      />
    );
  } else if (layout === "compact") {
    content = (
      <>
        {nameNode}
        {metaNode}
        {labelNode}
      </>
    );
  } else {
    content = (
      <>
        <span className="ds-attachment-card__tile">
          {icon ? (
            <span className="ds-attachment-card__icon" aria-hidden="true">
              {icon}
            </span>
          ) : (
            labelNode
          )}
        </span>
        <span className="ds-attachment-card__text">
          {nameNode}
          {metaNode}
        </span>
      </>
    );
  }

  const safeHref = href != null && isSafeHref(href) ? href : undefined;
  let main: React.ReactNode;
  if (safeHref !== undefined) {
    main = (
      <a
        className="ds-attachment-card__main"
        data-interactive="true"
        href={safeHref}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  } else if (onClick) {
    main = (
      <button type="button" className="ds-attachment-card__main" data-interactive="true" onClick={onClick}>
        {content}
      </button>
    );
  } else {
    main = <div className="ds-attachment-card__main">{content}</div>;
  }

  return (
    <div
      {...rest}
      ref={ref}
      className={cls("ds-attachment-card", className)}
      data-kind={kind}
      data-layout={isPreview ? "preview" : layout}
      data-size={isPreview ? size : undefined}
    >
      {main}
      {onRemove ? (
        <Button
          type="button"
          unstyled
          className="ds-attachment-card__remove"
          aria-label={removeLabel}
          onClick={() => onRemove()}
        >
          {REMOVE_ICON}
        </Button>
      ) : null}
    </div>
  );
});
AttachmentCardImpl.displayName = "AttachmentCard";

export const AttachmentCard = React.memo(AttachmentCardImpl);
AttachmentCard.displayName = "AttachmentCard";

export default AttachmentCard;

export type {
  AttachmentCardProps,
  AttachmentKind,
  AttachmentLayout,
  AttachmentImageSize,
} from "./AttachmentCard.types";
