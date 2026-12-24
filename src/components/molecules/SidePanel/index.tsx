"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Drawer from "../Drawer";
import { runGuardedClose } from "../Modal/closeGuard";
import { useBelowWidth } from "../AppSidebar/AppSidebar.responsive";
import { toCssLength } from "../../../utils/cssLength";
import { SIDE_PANEL_DEFAULTS } from "./SidePanel.config";
import type { SidePanelProps } from "./SidePanel.types";
import "./SidePanel.css";

/**
 * SidePanel — a docked panel beside the content: the content shrinks, nothing is covered, and there is no
 * backdrop or focus trap. Put it in a flex row next to an element with `flex: 1; min-width: 0`.
 * On narrow screens it opens as a modal `Drawer` instead.
 */
const SidePanel = React.forwardRef<HTMLElement, SidePanelProps>(function SidePanel(
  {
    open,
    onOpenChange,
    side = SIDE_PANEL_DEFAULTS.side,
    width = SIDE_PANEL_DEFAULTS.width,
    overlayBelowWidth = SIDE_PANEL_DEFAULTS.overlayBelowWidth,
    title,
    description,
    headerActions,
    onBeforeClose,
    footer,
    children,
    bodyClassName,
    showCloseButton = true,
    closeLabel = SIDE_PANEL_DEFAULTS.closeLabel,
    closeOnEscape = true,
    className,
    style,
    id,
    onKeyDown,
    ...rest
  },
  forwardedRef,
) {
  const autoId = useId();
  const baseId = id ?? `ds-side-panel-${autoId.replace(/:/g, "")}`;
  const overlay = useBelowWidth(overlayBelowWidth, true);
  const docked = open && !overlay;

  const openRef = useRef(open);
  openRef.current = open;
  const guardPendingRef = useRef(false);
  const openerRef = useRef<HTMLElement | null>(null);

  // Opening does not move focus (the page stays usable); remember where it was for the way back.
  useEffect(() => {
    if (docked) openerRef.current = document.activeElement as HTMLElement | null;
  }, [docked]);

  // The body is a tab stop only while it scrolls, so keyboard users can reach the rest of it.
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const body = bodyRef.current;
    if (!docked || !body) return undefined;
    const measure = () => setScrollable(body.scrollHeight > body.clientHeight + 1);
    measure();
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    Array.from(body.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [docked, children]);

  // Only called from inside the panel, so focus is about to be lost with it: give it back to the opener.
  const requestClose = useCallback(() => {
    runGuardedClose(
      onBeforeClose,
      () => {
        const opener = openerRef.current;
        if (opener && opener !== document.body && opener.isConnected) opener.focus({ preventScroll: true });
        onOpenChange(false);
      },
      guardPendingRef,
      () => openRef.current,
    );
  }, [onBeforeClose, onOpenChange]);

  if (overlay) {
    return (
      <Drawer
        ref={forwardedRef as React.Ref<HTMLDivElement>}
        id={baseId}
        open={open}
        onOpenChange={onOpenChange}
        side={side}
        width={width}
        title={title}
        description={description}
        headerActions={headerActions}
        onBeforeClose={onBeforeClose}
        footer={footer}
        bodyClassName={bodyClassName}
        showCloseButton={showCloseButton}
        closeLabel={closeLabel}
        closeOnEscape={closeOnEscape}
        className={className}
      >
        {children}
      </Drawer>
    );
  }
  if (!open) return null;

  return (
    <aside
      {...rest}
      ref={forwardedRef}
      id={baseId}
      className={["ds-side-panel", className].filter(Boolean).join(" ")}
      data-side={side}
      aria-labelledby={`${baseId}-title`}
      aria-describedby={description != null ? `${baseId}-description` : undefined}
      style={{ "--side-panel-width": toCssLength(width), ...style } as React.CSSProperties}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (!closeOnEscape || e.key !== "Escape" || e.defaultPrevented || e.nativeEvent.isComposing) return;
        // Escape in a menu or dialog opened from the panel bubbles through React; it is not ours.
        if (!e.currentTarget.contains(e.target as Node)) return;
        e.preventDefault();
        requestClose();
      }}
    >
      <div className="ds-drawer__header">
        <div className="ds-drawer__heading">
          <h2 id={`${baseId}-title`} className="ds-drawer__title">
            {title}
          </h2>
          {description != null ? (
            <div id={`${baseId}-description`} className="ds-drawer__description">
              {description}
            </div>
          ) : null}
        </div>
        {headerActions != null && headerActions !== false ? (
          <div className="ds-drawer__header-actions">{headerActions}</div>
        ) : null}
        {showCloseButton ? (
          <button type="button" className="ds-drawer__close" aria-label={closeLabel} onClick={requestClose}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
              <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        ) : null}
      </div>
      <div
        ref={bodyRef}
        className={["ds-drawer__body", bodyClassName].filter(Boolean).join(" ")}
        tabIndex={scrollable ? 0 : undefined}
      >
        {children}
      </div>
      {footer != null ? <div className="ds-drawer__footer">{footer}</div> : null}
    </aside>
  );
});

SidePanel.displayName = "SidePanel";

export default SidePanel;
export type { SidePanelProps, SidePanelSide } from "./SidePanel.types";
