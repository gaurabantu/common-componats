import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { ConfirmDialogHost, alertDialog, confirmDialog } from "./confirm";

describe("confirmDialog / alertDialog", () => {
  it("resolves true when confirmed", async () => {
    render(<ConfirmDialogHost />);
    let p!: Promise<boolean>;
    act(() => {
      p = confirmDialog({ title: "Delete 3 rules?", confirmText: "Delete" });
    });
    expect(await screen.findByText("Delete 3 rules?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    await expect(p).resolves.toBe(true);
  });

  it("resolves false when cancelled", async () => {
    render(<ConfirmDialogHost />);
    let p!: Promise<boolean>;
    act(() => {
      p = confirmDialog("Discard changes?");
    });
    fireEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(p).resolves.toBe(false);
  });

  it("shows queued requests one after another", async () => {
    render(<ConfirmDialogHost />);
    let a!: Promise<boolean>;
    let b!: Promise<boolean>;
    act(() => {
      a = confirmDialog("First?");
      b = confirmDialog("Second?");
    });
    expect(await screen.findByText("First?")).toBeInTheDocument();
    expect(screen.queryByText("Second?")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    await expect(a).resolves.toBe(true);
    expect(await screen.findByText("Second?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await expect(b).resolves.toBe(false);
  });

  it("alertDialog has a single OK button and resolves on close", async () => {
    render(<ConfirmDialogHost />);
    let p!: Promise<void>;
    act(() => {
      p = alertDialog("Upload failed");
    });
    expect(await screen.findByText("Upload failed")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Cancel" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "OK" }));
    await expect(p).resolves.toBeUndefined();
  });

  it("only one of two mounted hosts shows the dialog", async () => {
    render(
      <>
        <ConfirmDialogHost />
        <ConfirmDialogHost />
      </>,
    );
    let p!: Promise<boolean>;
    act(() => {
      p = confirmDialog("Once?");
    });
    expect(await screen.findAllByText("Once?")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    await expect(p).resolves.toBe(true);
  });

  it("resolves false (and warns) when no host is mounted", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    await expect(confirmDialog("Anyone?")).resolves.toBe(false);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});
