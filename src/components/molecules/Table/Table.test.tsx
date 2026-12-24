import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Table, {
  TableRoot,
  TableCaption,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
} from ".";
import { TableColumn } from "./Table.types";

const columns: TableColumn[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "email", header: "Email" },
];

const data = [
  { id: "1", name: "Alice", email: "alice@example.com" },
  { id: "2", name: "Bob", email: "bob@example.com" },
];

describe("Table", () => {
  it("renders table with data", () => {
    render(<Table columns={columns} data={data} searchable={false} pagination={false} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  it("renders empty state when no data", () => {
    render(<Table columns={columns} data={[]} searchable={false} pagination={false} emptyText="No records" />);
    expect(screen.getByText("No records")).toBeInTheDocument();
  });

  it("has sortable headers with aria-sort when sorted", async () => {
    const { getByText } = render(<Table columns={columns} data={data} searchable={false} pagination={false} />);
    await userEvent.click(getByText("Name"));
    const nameHeader = getByText("Name").closest("th");
    expect(nameHeader).toHaveAttribute("aria-sort", "ascending");
  });

  it("shows default sort indicator on sortable headers", () => {
    render(<Table columns={columns} data={data} searchable={false} pagination={false} />);
    expect(screen.getByText("↕")).toBeInTheDocument();
  });

  it("has scope=col on header cells", () => {
    const { container } = render(<Table columns={columns} data={data} searchable={false} pagination={false} />);
    const headers = container.querySelectorAll("th[scope='col']");
    expect(headers.length).toBeGreaterThan(0);
  });

  it("applies size class for sm and lg", () => {
    const { container, rerender } = render(
      <Table columns={columns} data={data} searchable={false} pagination={false} size="sm" />
    );
    expect(container.querySelector("table.table-size-sm")).toBeTruthy();
    rerender(<Table columns={columns} data={data} searchable={false} pagination={false} size="lg" />);
    expect(container.querySelector("table.table-size-lg")).toBeTruthy();
  });

  it("applies vertical divider class when enabled", () => {
    const { container } = render(
      <Table columns={columns} data={data} searchable={false} pagination={false} verticalDivider />
    );
    expect(container.querySelector("table.table-vertical-divider")).toBeTruthy();
  });

  it("clamps current page when data shrinks so the prior page is empty", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Table columns={columns} data={data} searchable={false} pagination={{ pageSize: 1 }} />
    );
    expect(screen.getByText("Alice")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "2" }));
    expect(screen.getByText("Bob")).toBeInTheDocument();
    rerender(<Table columns={columns} data={[data[0]!]} searchable={false} pagination={{ pageSize: 1 }} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.queryByText("Bob")).not.toBeInTheDocument();
  });

  it("uses small page-size selector in pagination controls by default", () => {
    render(<Table columns={columns} data={data} searchable={false} pagination={{ pageSize: 1 }} />);
    expect(screen.getByRole("combobox")).toHaveStyle({ minHeight: "var(--button-height-sm)" });
  });

  it("sorts numeric string values numerically in asc and desc order", async () => {
    const user = userEvent.setup();
    const numericColumns: TableColumn[] = [
      { key: "name", header: "Name" },
      { key: "score", header: "Score", sortable: true, sortType: "number" },
    ];
    const numericData = [
      { id: "1", name: "One", score: "2" },
      { id: "2", name: "Two", score: "10" },
      { id: "3", name: "Three", score: "1" },
    ];

    const { container } = render(
      <Table columns={numericColumns} data={numericData} searchable={false} pagination={false} />
    );
    await user.click(screen.getByText("Score"));

    let scoreCells = Array.from(container.querySelectorAll("tbody tr td:nth-child(2)")).map((cell) =>
      cell.textContent?.trim()
    );
    expect(scoreCells).toEqual(["1", "2", "10"]);

    await user.click(screen.getByText("Score"));
    scoreCells = Array.from(container.querySelectorAll("tbody tr td:nth-child(2)")).map((cell) =>
      cell.textContent?.trim()
    );
    expect(scoreCells).toEqual(["10", "2", "1"]);
  });

  it("renders skeleton rows when loadingVariant is skeleton", () => {
    const { container } = render(
      <Table
        columns={columns}
        data={data}
        searchable={false}
        pagination={false}
        loading
        loadingVariant="skeleton"
        loadingRows={3}
      />
    );
    expect(container.querySelectorAll(".table-skeleton-row").length).toBe(3);
  });

  it("applies minWidth from scroll.x for horizontal scrolling", () => {
    const { container } = render(
      <Table columns={columns} data={data} searchable={false} pagination={false} scroll={{ x: 900 }} />
    );
    const table = container.querySelector("table");
    expect(table).toHaveStyle({ minWidth: "900px" });
  });
});

describe("Table primitives (semantic / shadcn-style)", () => {
  it("renders compositional markup", () => {
    render(
      <TableRoot>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">INV001</TableCell>
            <TableCell>Paid</TableCell>
            <TableCell className="text-end">$250.00</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-end">$250.00</TableCell>
          </TableRow>
        </TableFooter>
      </TableRoot>,
    );
    expect(screen.getByText("A list of your recent invoices.")).toBeInTheDocument();
    expect(screen.getByText("INV001")).toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
  });

  it("exposes Table.Root static namespace", () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Cell</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    expect(screen.getByText("Cell")).toBeInTheDocument();
  });
});

describe("Table primitives — 0.0.4 options", () => {
  const body = (
    <>
      <TableHeader>
        <TableRow>
          <TableHead>Account</TableHead>
          <TableHead casing="none" wrap>
            Closing balance
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow selected>
          <TableCell>1000</TableCell>
          <TableCell>10</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>2000</TableCell>
          <TableCell>20</TableCell>
        </TableRow>
      </TableBody>
    </>
  );

  it("wraps in the scroll container by default", () => {
    const { container } = render(<TableRoot>{body}</TableRoot>);
    expect(container.firstElementChild).toHaveClass("table-ui-wrap");
    expect(container.querySelector(".table-ui-wrap > table")).toBeInTheDocument();
  });

  it("scroll={false} renders the bare table with no wrapper", () => {
    const { container } = render(<TableRoot scroll={false} containerClassName="ignored">{body}</TableRoot>);
    expect(container.firstElementChild?.tagName).toBe("TABLE");
    expect(container.querySelector(".table-ui-wrap")).toBeNull();
  });

  it("flush adds the flush modifier on the wrapper", () => {
    const { container } = render(<TableRoot flush>{body}</TableRoot>);
    expect(container.firstElementChild).toHaveClass("table-ui-wrap", "table-ui-wrap--flush");
  });

  it("stickyHeader / stickyFirstColumn add table modifiers; maxHeight sets wrapper max-height", () => {
    const { container } = render(
      <TableRoot stickyHeader stickyFirstColumn maxHeight={320}>
        {body}
      </TableRoot>,
    );
    const table = container.querySelector("table");
    expect(table).toHaveClass("table-ui--sticky-header", "table-ui--sticky-first-col");
    expect(container.firstElementChild).toHaveStyle({ maxHeight: "320px", overflowY: "auto" });
  });

  it("TableHead casing='none' and wrap add modifiers; default keeps upper/nowrap", () => {
    render(<TableRoot>{body}</TableRoot>);
    expect(screen.getByRole("columnheader", { name: "Account" })).not.toHaveClass("table-ui-th--casing-none");
    const custom = screen.getByRole("columnheader", { name: "Closing balance" });
    expect(custom).toHaveClass("table-ui-th--casing-none", "table-ui-th--wrap");
  });

  it("TableRow selected sets aria-selected and data-state", () => {
    render(<TableRoot>{body}</TableRoot>);
    const rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveAttribute("aria-selected", "true");
    expect(rows[1]).toHaveAttribute("data-state", "selected");
    expect(rows[1]).toHaveClass("table-ui-tr--selected");
    expect(rows[2]).not.toHaveAttribute("aria-selected");
  });
});

describe("Table — accessibility regressions (Sprint 8 H-TABLE-1/2)", () => {
  it("H-TABLE-1: pagination page-size select has an accessible name containing the visible 'Show' label (WCAG 1.3.1 / 4.1.2 / 2.5.3)", () => {
    render(<Table columns={columns} data={data} searchable={false} pagination={{ pageSize: 1 }} />);
    const select = screen.getByRole("combobox", { name: /show/i });
    expect(select).toHaveAccessibleName("Show items per page");
  });

  it("H-TABLE-2: selection column header has visually-hidden text content, not just aria-label", () => {
    const { container } = render(
      <Table columns={columns} data={data} searchable={false} pagination={false} selectionMode="single" />
    );
    const th = screen.getByRole("columnheader", { name: "Select" });
    expect(th).not.toHaveAttribute("aria-label");
    expect(th.textContent).toBe("Select");
    expect(th.querySelector(".visually-hidden")).not.toBeNull();
    expect(container.querySelectorAll("thead th")).toHaveLength(3);
  });

  it("H-TABLE-2: expand column header has visually-hidden text content, not just aria-label", () => {
    render(
      <Table
        columns={columns}
        data={data}
        searchable={false}
        pagination={false}
        expandable={{ expandedRowRender: () => <span>details</span> }}
      />
    );
    const th = screen.getByRole("columnheader", { name: "Expand" });
    expect(th).not.toHaveAttribute("aria-label");
    expect(th.textContent).toBe("Expand");
    expect(th.querySelector(".visually-hidden")).not.toBeNull();
  });
});

describe("selectionIndicator", () => {
  const rows = (selected?: boolean) => (
    <TableBody>
      <TableRow selected={selected}><TableCell>A</TableCell></TableRow>
      <TableRow selected={selected === undefined ? undefined : false}><TableCell>B</TableCell></TableRow>
    </TableBody>
  );

  it("is left to the theme when omitted, and set on the table when given", () => {
    const { rerender } = render(<TableRoot>{rows(true)}</TableRoot>);
    expect(screen.getByRole("table")).not.toHaveAttribute("data-selection-indicator");
    for (const v of ["check", "none"] as const) {
      rerender(<TableRoot selectionIndicator={v}>{rows(true)}</TableRoot>);
      expect(screen.getByRole("table")).toHaveAttribute("data-selection-indicator", v);
    }
  });

  it("marks rows that can be selected, adds no text and keeps aria-selected", () => {
    const { rerender } = render(<TableRoot selectionIndicator="check">{rows(true)}</TableRoot>);
    const [a, b] = screen.getAllByRole("row");
    expect(a).toHaveAttribute("aria-selected", "true");
    expect(b).toHaveAttribute("aria-selected", "false");
    for (const r of [a, b]) expect(r).toHaveAttribute("data-selectable", "true");
    expect(a).toHaveTextContent(/^A$/);
    rerender(<TableRoot>{rows()}</TableRoot>);
    for (const r of screen.getAllByRole("row")) expect(r).not.toHaveAttribute("data-selectable");
  });

  it("data Table: rows marked by the app expose aria-selected and name the column for the mark", () => {
    const base = { columns, data, searchable: false, pagination: false as const };
    const { rerender, container } = render(<Table {...base} selectedRowKeys={["1"]} selectionIndicator="check" />);
    const table = () => screen.getByRole("table");
    expect(table()).toHaveAttribute("data-check-column", "1");
    expect(table()).toHaveAttribute("data-selection-indicator", "check");
    expect([...container.querySelectorAll("tbody tr")].map((r) => r.getAttribute("aria-selected"))).toEqual(["true", "false"]);
    rerender(<Table {...base} selectedRowKeys={[]} expandable={{ expandedRowRender: () => "x" }} />);
    expect(table()).toHaveAttribute("data-check-column", "2");
  });

  it("data Table: no mark next to built-in checkboxes or radios, or without selected keys", () => {
    const base = { columns, data, searchable: false, pagination: false as const };
    const { rerender, container } = render(<Table {...base} />);
    const none = () => {
      expect(screen.getByRole("table")).not.toHaveAttribute("data-check-column");
      expect(container.querySelector("tbody tr[aria-selected]")).toBeNull();
    };
    none();
    for (const selectionMode of ["multiple", "single"] as const) {
      rerender(<Table {...base} selectionMode={selectionMode} selectedRowKeys={["1"]} selectionIndicator="check" />);
      none();
    }
  });
});
