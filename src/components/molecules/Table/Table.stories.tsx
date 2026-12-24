import type { Meta, StoryObj } from "@storybook/react";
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
import { useState } from "react";
import Button from "../../atoms/Button";
import InputSearch from "../../atoms/TextInputSearch";
import CheckBox from "../../atoms/Checkbox";

const meta: Meta<typeof Table> = {
  title: "Design System/Molecules/Table",
  component: Table,
  tags: ["autodocs"],
  argTypes: {
    striped: { control: "boolean" },
    bordered: { control: "boolean" },
    hover: { control: "boolean" },
    compact: { control: "boolean" },
    searchable: { control: "boolean" },
    pagination: { control: "boolean" },
    headerColor: {
      control: "select",
      options: ["primary", "secondary", "light", "dark", "success", "warning", "danger", "info"],
    },
    selectionMode: { control: "select", options: ["none", "single", "multiple"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    theme: { control: "select", options: ["light", "dark"] },
    loadingVariant: { control: "select", options: ["overlay", "skeleton"] },
    selectionIndicator: { control: "inline-radio", options: [undefined, "none", "check"], description: "Mark on selected rows without a checkbox or radio. Omitted = the theme decides (Atlas: check)." },
  },
};

export default meta;

const sampleColumns: TableColumn[] = [
  { key: "name", header: "Name", width: "30%", sortable: true },
  { key: "email", header: "Email", align: "left", sortable: true },
  { key: "role", header: "Role", align: "center", sortable: true },
  {
    key: "status",
    header: "Status",
    align: "center",
    sortable: true,
    render: (val) => (
      <span
        style={{
          padding: "2px 8px",
          borderRadius: 4,
          fontSize: 12,
          background: val === "Active" ? "var(--color-success-fill)" : "var(--color-warning-fill)",
          color: val === "Active" ? "var(--color-success-strong)" : "var(--color-warning-strong)",
        }}
      >
        {String(val)}
      </span>
    ),
  },
];

type SampleRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
};

const sampleData: SampleRow[] = [
  { id: "1", name: "Alice", email: "alice@example.com", role: "Admin", status: "Active" },
  { id: "2", name: "Bob", email: "bob@example.com", role: "User", status: "Active" },
  { id: "3", name: "Carol", email: "carol@example.com", role: "User", status: "Inactive" },
  { id: "4", name: "Dave", email: "dave@example.com", role: "Editor", status: "Active" },
  { id: "5", name: "Eve", email: "eve@example.com", role: "Viewer", status: "Inactive" },
  { id: "6", name: "Frank", email: "frank@example.com", role: "Admin", status: "Active" },
  { id: "7", name: "Grace", email: "grace@example.com", role: "User", status: "Active" },
];

type Story = StoryObj<typeof Table>;

export const Playground: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    striped: true,
    hover: true,
    headerColor: "light",
  },
};

export const Default: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    striped: true,
    hover: true,
    headerColor: "light",
  },
};

export const Sortable: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    striped: true,
    hover: true,
    headerColor: "light",
  },
};

export const SingleSelect: Story = {
  render: function SingleSelectStory(args) {
    const [selected, setSelected] = useState<string | undefined>();
    return (
      <Table
        {...args}
        columns={sampleColumns}
        selectionMode="single"
        selectedRow={selected}
        onRowSelect={setSelected}
      />
    );
  },
  args: {
    data: sampleData,
    striped: true,
    hover: true,
    headerColor: "light",
  },
};

export const MultiSelect: Story = {
  render: function MultiSelectStory(args) {
    const [selected, setSelected] = useState<string[]>([]);
    return (
      <Table
        {...args}
        columns={sampleColumns}
        selectionMode="multiple"
        selectedRowKeys={selected}
        onSelectionChange={(keys) => setSelected(keys)}
      />
    );
  },
  args: {
    data: sampleData,
    striped: true,
    hover: true,
    headerColor: "light",
  },
};

export const Expandable: Story = {
  render: function ExpandableStory(args) {
    const [expanded, setExpanded] = useState<string[]>([]);
    return (
      <Table
        {...args}
        columns={sampleColumns}
        expandable={{
          expandedRowKeys: expanded,
          onExpandedRowsChange: setExpanded,
          expandedRowRender: (row) => {
            const r = row as SampleRow;
            return (
              <div style={{ padding: 16 }}>
                <strong>Details for {r.name}</strong>
                <p style={{ margin: "8px 0 0", color: "var(--color-text-secondary)" }}>
                  Email: {r.email} | Role: {r.role}
                </p>
              </div>
            );
          },
        }}
      />
    );
  },
  args: {
    data: sampleData,
    striped: true,
    hover: true,
    headerColor: "light",
  },
};

export const Bordered: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    bordered: true,
    headerColor: "dark",
  },
};

export const Compact: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    compact: true,
    striped: true,
    headerColor: "light",
  },
};

export const NoSearch: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    searchable: false,
    showSearch: false,
  },
};

export const NoPagination: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    pagination: false,
  },
};

export const Loading: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    loading: true,
    loadingVariant: "overlay",
  },
};

export const LoadingSkeleton: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    loading: true,
    loadingVariant: "skeleton",
    loadingRows: 5,
  },
};

export const Empty: Story = {
  args: {
    columns: sampleColumns,
    data: [],
    emptyText: "No records found. Add data to get started.",
  },
};

export const StickyHeader: Story = {
  args: {
    columns: sampleColumns,
    data: [...sampleData, ...sampleData.map((r, i) => ({ ...r, id: String(10 + i) }))],
    stickyHeader: true,
    scroll: { y: 300 },
    headerColor: "light",
  },
};

export const MinimalVariant: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    variant: "minimal",
    striped: true,
    hover: true,
    headerColor: "light",
    searchPlaceholder: "Search markets...",
  },
  parameters: {
    docs: {
      description: {
        story: "Minimal variant: cleaner look, less visual noise. Market-standard search (left icon only).",
      },
    },
  },
};

export const CustomToolbar: Story = {
  render: (args) => {
    const [query, setQuery] = useState("");
    return (
      <Table
        {...args}
        toolbarLeft={
          <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center", flex: 1, minWidth: 0 }}>
            <div style={{ flex: "1 1 auto", minWidth: 0, maxWidth: "15rem" }}>
              <InputSearch
                ariaLabel="Search markets"
                placeholder="Search..."
                value={query}
                onChange={setQuery}
                size="sm"
                fullWidth
              />
            </div>
            <Button type="button" variant="outlinePrimary" size="sm">
              Filter
            </Button>
          </div>
        }
        toolbarRight={
          <Button type="button" variant="primary" size="sm">
            Export
          </Button>
        }
      />
    );
  },
  args: {
    columns: sampleColumns,
    data: sampleData,
    searchable: false,
    showSearch: false,
    striped: true,
    hover: true,
    headerColor: "light",
  },
};

/** Compositional `<table>` markup (aligned with shadcn/ui Table structure). Default export `Table` is the data-driven grid above. */
export const SemanticMarkup: Story = {
  render: () => (
    <TableRoot>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead style={{ width: 100 }}>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">INV001</TableCell>
          <TableCell>Paid</TableCell>
          <TableCell>Credit Card</TableCell>
          <TableCell className="text-end">$250.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">INV002</TableCell>
          <TableCell>Pending</TableCell>
          <TableCell>PayPal</TableCell>
          <TableCell className="text-end">$150.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-end">$400.00</TableCell>
        </TableRow>
      </TableFooter>
    </TableRoot>
  ),
};

const STICKY_ROWS = Array.from({ length: 30 }, (_, i) => ({
  account: `${1000 + i * 10} · Account ${i + 1}`,
  values: Array.from({ length: 8 }, (_, j) => ((i + 1) * (j + 3) * 101.5).toFixed(2)),
}));

/** `stickyHeader` + `stickyFirstColumn` inside a `maxHeight` wrapper; `casing="none"` + `wrap` header; `selected` row. */
export const StickyHeaderAndFirstColumn: Story = {
  render: () => {
    const [selected, setSelected] = useState(2);
    return (
      <TableRoot stickyHeader stickyFirstColumn maxHeight={320} style={{ minWidth: 960 }}>
        <TableHeader>
          <TableRow>
            <TableHead casing="none">Account</TableHead>
            {Array.from({ length: 8 }, (_, j) => (
              <TableHead key={j} casing="none" wrap className="text-end">
                Period {j + 1} closing balance
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {STICKY_ROWS.map((r, i) => (
            <TableRow key={r.account} selected={i === selected} onClick={() => setSelected(i)}>
              <TableHead scope="row" casing="none">
                {r.account}
              </TableHead>
              {r.values.map((v, j) => (
                <TableCell key={j} className="text-end">
                  {v}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </TableRoot>
    );
  },
};

/** `flush` — no border/radius/shadow, for a table sitting inside a Card. */
export const FlushInCard: Story = {
  render: () => (
    <div
      style={{
        border: "1px solid var(--color-border-default)",
        borderRadius: "var(--radius-md)",
        background: "var(--color-bg-surface)",
        padding: "var(--space-2)",
      }}
    >
      <TableRoot flush>
        <TableHeader>
          <TableRow>
            <TableHead>Entity</TableHead>
            <TableHead className="text-end">Ownership</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Parent Co</TableCell>
            <TableCell className="text-end">100%</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Sub A</TableCell>
            <TableCell className="text-end">80%</TableCell>
          </TableRow>
        </TableBody>
      </TableRoot>
    </div>
  ),
};

/** `scroll={false}` — bare `<table>`; the app owns the scroller, so page-level sticky headers keep working. */
export const NoScrollWrapper: Story = {
  render: () => (
    <div style={{ maxHeight: 240, overflow: "auto", border: "1px solid var(--color-border-default)" }}>
      <TableRoot scroll={false} stickyHeader>
        <TableHeader>
          <TableRow>
            <TableHead>Account</TableHead>
            <TableHead className="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {STICKY_ROWS.map((r) => (
            <TableRow key={r.account}>
              <TableCell>{r.account}</TableCell>
              <TableCell className="text-end">{r.values[0]}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableRoot>
    </div>
  ),
};

const PLANS = ["Starter", "Team", "Enterprise with a longer name"];

/**
 * `selectionIndicator="check"`: a check mark at the start of the first column of the selected row, in any theme
 * (both Atlas themes show it by default; `"none"` turns it off). Every row passes `selected`, so choosing another
 * row moves nothing. Row actions stay at the end.
 */
export const SelectionCheck: Story = {
  args: { selectionIndicator: "check" },
  render: function Render({ selectionIndicator }) {
    const [value, setValue] = useState(PLANS[0]);
    return (
      <TableRoot selectionIndicator={selectionIndicator} aria-label="Plans">
        <TableHeader>
          <TableRow>
            <TableHead>Plan</TableHead>
            <TableHead>Seats</TableHead>
            <TableHead>Renews</TableHead>
            <TableHead className="text-end">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PLANS.map((p, i) => (
            <TableRow key={p} selected={p === value}>
              <TableCell>{p}</TableCell>
              <TableCell>{(i + 1) * 10}</TableCell>
              <TableCell>1 March</TableCell>
              <TableCell style={{ textAlign: "right" }}>
                <Button size="sm" variant="soft" ariaLabel={`Select ${p}`} onClick={() => setValue(p)}>
                  Select
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableRoot>
    );
  },
};

/** Rows with their own checkbox show no second mark, in every theme. */
export const SelectionWithCheckbox: Story = {
  render: function Render() {
    const [value, setValue] = useState<string[]>([PLANS[1]]);
    return (
      <TableRoot aria-label="Plans with checkboxes">
        <TableHeader>
          <TableRow>
            <TableHead>Select</TableHead>
            <TableHead>Plan</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PLANS.map((p) => (
            <TableRow key={p} selected={value.includes(p)}>
              <TableCell>
                <CheckBox
                  name="plan"
                  value={p}
                  label=""
                  ariaLabel={`Select ${p}`}
                  checked={value.includes(p)}
                  onChange={() => setValue((v) => (v.includes(p) ? v.filter((x) => x !== p) : [...v, p]))}
                />
              </TableCell>
              <TableCell>{p}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableRoot>
    );
  },
};

/** Data table where a row click opens a record: `selectedRowKeys` without `selectionMode`. Try `size` and `compact`. */
export const OpenedRow: Story = {
  args: { size: "md", searchable: false, pagination: false },
  render: function Render(args) {
    const [open, setOpen] = useState<string[]>(["2"]);
    return (
      <Table
        {...args}
        columns={sampleColumns}
        data={sampleData.slice(0, 4)}
        selectedRowKeys={open}
        onRowClick={(row) => setOpen([String(row.id)])}
      />
    );
  },
};
