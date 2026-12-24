import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { AttachmentCard } from "./index";
import { ATTACHMENT_KIND_LABELS, ATTACHMENT_KINDS, ATTACHMENT_LAYOUTS } from "./AttachmentCard.config";

const root = (c: HTMLElement) => c.querySelector(".ds-attachment-card") as HTMLElement;
const ext = (c: HTMLElement) => c.querySelector(".ds-attachment-card__ext") as HTMLElement;

describe("AttachmentCard: rendering", () => {
  it.each(ATTACHMENT_KINDS.flatMap((k) => ATTACHMENT_LAYOUTS.map((l) => [k, l] as const)))("%s / %s", (kind, layout) => {
    const { container } = render(<AttachmentCard name="Budget" kind={kind} layout={layout} meta="24 KB" />);
    expect(root(container)).toHaveAttribute("data-kind", kind);
    expect(root(container)).toHaveAttribute("data-layout", layout);
    expect(ext(container)).toHaveTextContent(ATTACHMENT_KIND_LABELS[kind]);
    expect(ext(container)).not.toHaveAttribute("aria-hidden");
    screen.getByText("Budget");
    screen.getByText("24 KB");
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it.each([
    ["Q3 plan.xlsx", undefined, "XLSX", true],
    ["archive.tar.gz", undefined, "GZ", true],
    ["notes.markdown", undefined, "FILE", false],
    [".env", undefined, "FILE", false],
    ["Q3 plan.xlsx", "Sheet", "Sheet", false],
  ])("label for %s (extension %s) is %s", (name, extension, label, redundant) => {
    const { container } = render(<AttachmentCard name={name} extension={extension} />);
    expect(ext(container).textContent).toBe(label);
    expect(ext(container).getAttribute("aria-hidden")).toBe(redundant ? "true" : null);
  });

  it("icon replaces the tile label; the full name is in the tooltip", () => {
    const { container } = render(<AttachmentCard name="a.pdf" kind="pdf" icon={<svg data-testid="i" />} />);
    expect(ext(container)).toBeNull();
    screen.getByTestId("i");
    expect(screen.getByText("a.pdf")).toHaveAttribute("title", "a.pdf");
  });

  it("forwards ref and attributes", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<AttachmentCard ref={ref} name="a.pdf" className="mine" id="f1" />);
    expect(ref.current).toHaveClass("ds-attachment-card", "mine");
    expect(ref.current).toHaveAttribute("id", "f1");
  });
});

describe("AttachmentCard: image preview", () => {
  it.each(["sm", "md", "lg"] as const)("size %s", (size) => {
    const { container } = render(<AttachmentCard kind="image" name="cat.png" src="/cat.png" size={size} />);
    expect(root(container)).toHaveAttribute("data-layout", "preview");
    expect(root(container)).toHaveAttribute("data-size", size);
    expect(screen.getByRole("img", { name: "cat.png" })).toHaveAttribute("src", "/cat.png");
  });

  it("falls back to the card without src or when loading fails, and retries a new src", () => {
    const { container, rerender } = render(<AttachmentCard kind="image" name="cat.png" />);
    expect(root(container)).toHaveAttribute("data-layout", "row");
    rerender(<AttachmentCard kind="image" name="cat.png" src="/a.png" alt="A cat" />);
    fireEvent.error(screen.getByRole("img", { name: "A cat" }));
    expect(root(container)).toHaveAttribute("data-layout", "row");
    screen.getByText("cat.png");
    rerender(<AttachmentCard kind="image" name="cat.png" src="/b.png" />);
    screen.getByRole("img");
  });

  it("ignores src for other kinds", () => {
    render(<AttachmentCard kind="pdf" name="a.pdf" src="/a.png" />);
    expect(screen.queryByRole("img")).toBeNull();
  });
});

describe("AttachmentCard: interaction", () => {
  it("onClick makes the card a button that works with Enter and Space", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<AttachmentCard name="a.pdf" meta="2 MB" onClick={onClick} />);
    const card = screen.getByRole("button", { name: /a\.pdf/ });
    expect(card).toHaveAttribute("type", "button");
    await user.click(card);
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("href makes it a link; _blank is isolated", () => {
    render(<AttachmentCard name="a.pdf" href="https://example.com/a.pdf" target="_blank" />);
    const link = screen.getByRole("link", { name: "a.pdf" });
    expect(link).toHaveAttribute("href", "https://example.com/a.pdf");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it.each(["javascript:alert(1)", "java\tscript:alert(1)", "data:text/html,x", "vbscript:x"])(
    "refuses href %j",
    (href) => {
      const { container, rerender } = render(<AttachmentCard name="a.pdf" href={href} />);
      expect(container.querySelector("a, button, [href]")).toBeNull();
      rerender(<AttachmentCard name="a.pdf" href={href} onClick={() => undefined} />);
      expect(container.querySelector("[href]")).toBeNull();
      screen.getByRole("button");
    },
  );

  it("remove is a sibling control and does not activate the card", async () => {
    const onClick = vi.fn();
    const onRemove = vi.fn();
    const user = userEvent.setup();
    render(<AttachmentCard name="a.pdf" onClick={onClick} onRemove={onRemove} />);
    const remove = screen.getByRole("button", { name: "Remove a.pdf" });
    expect(remove.parentElement?.closest("button, a")).toBeNull();
    await user.tab();
    await user.tab();
    expect(remove).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledWith();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("removeLabel overrides the name", () => {
    render(<AttachmentCard name="a.pdf" onRemove={() => undefined} removeLabel="Entfernen" />);
    screen.getByRole("button", { name: "Entfernen" });
  });
});

it("AttachmentCard has no axe violations", async () => {
  const noop = () => undefined;
  const { container } = render(
    <>
      <AttachmentCard name="a.xlsx" kind="spreadsheet" meta="1 KB" onClick={noop} onRemove={noop} />
      <AttachmentCard name="b.pdf" kind="pdf" layout="compact" href="/b.pdf" onRemove={noop} />
      <AttachmentCard name="c.png" kind="image" src="/c.png" onClick={noop} onRemove={noop} />
      <AttachmentCard name="d" />
    </>,
  );
  const { violations } = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  expect(violations.map((v) => v.id)).toEqual([]);
});
