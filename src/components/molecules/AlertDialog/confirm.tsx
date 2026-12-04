import React, { useEffect, useState } from "react";
import AlertDialog from "./index";
import type { AlertDialogVariant } from "./AlertDialog.types";

/** Options for {@link confirmDialog} / {@link alertDialog}. A plain string is used as the title. */
export interface ConfirmDialogOptions {
  /** Dialog title (the question, e.g. "Delete 3 rules?") */
  title: string;
  /** Body text under the title */
  description?: React.ReactNode;
  /** Icon / colour variant. @default "warning" for confirm, "info" for alert */
  variant?: AlertDialogVariant;
  /** Confirm button text. @default "OK" for alert, "Confirm" for confirm */
  confirmText?: string;
  /** Cancel button text (confirm only). @default "Cancel" */
  cancelText?: string;
  /** Destructive action: outlined confirm button and no dismiss on backdrop click. */
  destructive?: boolean;
}

export interface ConfirmDialogHostProps {
  /** z-index passed to the dialog. @default 400 */
  zIndex?: number;
}

type Request = {
  id: number;
  kind: "confirm" | "alert";
  options: ConfirmDialogOptions;
  resolve: (value: boolean) => void;
};

/* Module-level queue: requests wait here until the mounted host shows them, one at a time. */
const queue: Request[] = [];
const listeners = new Set<() => void>();
/** Mounted hosts in mount order; only the first one renders. */
const hosts: symbol[] = [];
let nextId = 1;

function notify() {
  listeners.forEach((l) => l());
}

function normalise(opts: string | ConfirmDialogOptions): ConfirmDialogOptions {
  return typeof opts === "string" ? { title: opts } : opts;
}

function enqueue(kind: Request["kind"], opts: string | ConfirmDialogOptions): Promise<boolean> {
  if (hosts.length === 0) {
    // No host → nothing could ever answer; resolve as "not confirmed" instead of hanging.
    if (typeof console !== "undefined") {
      console.warn("[ui-common-components] confirmDialog/alertDialog called with no <ConfirmDialogHost /> mounted.");
    }
    return Promise.resolve(false);
  }
  return new Promise<boolean>((resolve) => {
    queue.push({ id: nextId++, kind, options: normalise(opts), resolve });
    notify();
  });
}

/**
 * Ask the user to confirm, as a Promise — `if (!(await confirmDialog("Delete this item?"))) return;`.
 * Resolves `true` on confirm and `false` on cancel, Escape or backdrop close. Requires one
 * {@link ConfirmDialogHost} mounted in the app. Calls made while a dialog is open are queued.
 */
export function confirmDialog(opts: string | ConfirmDialogOptions): Promise<boolean> {
  return enqueue("confirm", opts);
}

/** Show a message with a single OK button; resolves when it is closed. */
export function alertDialog(opts: string | ConfirmDialogOptions): Promise<void> {
  return enqueue("alert", opts).then(() => undefined);
}

/**
 * Renders the dialogs requested by {@link confirmDialog} / {@link alertDialog}. Mount it once,
 * near the app root. If several are mounted, only the first one shows dialogs.
 */
export function ConfirmDialogHost({ zIndex }: ConfirmDialogHostProps) {
  const [, force] = useState(0);
  const [token] = useState(() => Symbol("ConfirmDialogHost"));

  useEffect(() => {
    hosts.push(token);
    const listener = () => force((n) => n + 1);
    listeners.add(listener);
    notify();
    return () => {
      hosts.splice(hosts.indexOf(token), 1);
      listeners.delete(listener);
      // Last host gone: answer pending requests so callers are not left waiting.
      if (hosts.length === 0) queue.splice(0).forEach((r) => r.resolve(false));
      // Otherwise the next host takes over and shows what is still queued.
      notify();
    };
  }, [token]);

  // Only the first mounted host renders, so two hosts never show the same dialog twice.
  const current = hosts[0] === token ? queue[0] : undefined;
  if (!current) return null;

  const { kind, options } = current;
  let answered = false;
  const settle = (value: boolean) => {
    if (answered) return;
    answered = true;
    if (queue[0] === current) queue.shift();
    current.resolve(value);
    notify();
  };

  return (
    <AlertDialog
      // A fresh key per request so the dialog re-opens (and re-animates) for queued requests.
      key={current.id}
      isOpen
      title={options.title}
      description={options.description}
      variant={options.variant ?? (kind === "confirm" ? "warning" : "info")}
      destructive={options.destructive}
      showCancel={kind === "confirm"}
      confirmText={options.confirmText ?? (kind === "confirm" ? "Confirm" : "OK")}
      cancelText={options.cancelText ?? "Cancel"}
      zIndex={zIndex}
      onConfirm={() => settle(true)}
      onCancel={() => settle(false)}
      onClose={() => settle(false)}
    />
  );
}
