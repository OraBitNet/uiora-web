"use client";

import * as React from "react";

import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { FilterToolbar } from "@/components/uiora/filter-toolbar/filter-toolbar";
import type { FilterChip, FilterField } from "@/components/uiora/filter-toolbar/filter-toolbar";
import { JsonViewer } from "@/components/uiora/json-viewer/json-viewer";
import { ReorderableList } from "@/components/uiora/reorderable-list/reorderable-list";
import type { ReorderableItem } from "@/components/uiora/reorderable-list/reorderable-list";
import { SortableDataTable } from "@/components/uiora/sortable-data-table/sortable-data-table";
import type { DataColumn } from "@/components/uiora/sortable-data-table/sortable-data-table";
import { TreeTable } from "@/components/uiora/tree-table/tree-table";
import type { TreeTableColumn, TreeTableRow } from "@/components/uiora/tree-table/tree-table";
import { TreeView } from "@/components/uiora/tree-view/tree-view";
import type { TreeNode } from "@/components/uiora/tree-view/tree-view";

import type { Example } from "./types";

/* Sortable data table ---------------------------------------------------- */

type Project = { id: string; name: string; owner: string; budget: number };

const projects: Project[] = [
  { id: "atlas", name: "Atlas onboarding", owner: "Maya Chen", budget: 128000 },
  { id: "billing", name: "Billing revamp", owner: "Leo Park", budget: 94200 },
  { id: "docs", name: "Docs search", owner: "Sofia Ramirez", budget: 45600 },
  { id: "invoice", name: "Invoice export", owner: "Noah Weber", budget: 210500 },
  { id: "mobile-nav", name: "Mobile navigation", owner: "Ines Duarte", budget: 73500 },
  { id: "pricing", name: "Pricing page", owner: "Ravi Menon", budget: 167800 },
];

const projectColumns: DataColumn<Project>[] = [
  { key: "name", label: "Name" },
  { key: "owner", label: "Owner" },
  {
    key: "budget",
    label: "Budget",
    render: (value) => `$${Number(value).toLocaleString("en-US")}`,
  },
];

const sortableDataTableCode = `const projects = [
  { id: "atlas", name: "Atlas onboarding", owner: "Maya Chen", budget: 128000 },
  { id: "billing", name: "Billing revamp", owner: "Leo Park", budget: 94200 },
  { id: "docs", name: "Docs search", owner: "Sofia Ramirez", budget: 45600 },
  { id: "invoice", name: "Invoice export", owner: "Noah Weber", budget: 210500 },
  { id: "mobile-nav", name: "Mobile navigation", owner: "Ines Duarte", budget: 73500 },
  { id: "pricing", name: "Pricing page", owner: "Ravi Menon", budget: 167800 },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "owner", label: "Owner" },
  {
    key: "budget",
    label: "Budget",
    render: (value) => \`$\${Number(value).toLocaleString("en-US")}\`,
  },
];

<SortableDataTable
  rows={projects}
  columns={columns}
  rowKey="id"
  caption="Projects"
  defaultSort={{ key: "name", direction: "asc" }}
  selectable
  itemName={{ one: "project", other: "projects" }}
/>`;

function SortableDataTableDemo() {
  return (
    <SortableDataTable
      rows={projects}
      columns={projectColumns}
      rowKey="id"
      caption="Projects"
      defaultSort={{ key: "name", direction: "asc" }}
      selectable
      itemName={{ one: "project", other: "projects" }}
    />
  );
}

/* Tree table ------------------------------------------------------------- */

type FileEntry = { name: string; size: number; owner: string };

/** 目录行没有大小，用短横占位，列宽因此不会跳动。 */
const sizeLabel = (bytes: number) => (bytes ? `${Math.round(bytes / 1024)} KB` : "–");

const files: TreeTableRow<FileEntry>[] = [
  {
    id: "design",
    data: { name: "design", size: 0, owner: "Maya Chen" },
    children: [
      { id: "design/tokens", data: { name: "tokens.json", size: 18432, owner: "Maya Chen" } },
      { id: "design/buttons", data: { name: "button.module.css", size: 6210, owner: "Leo Park" } },
      { id: "design/palette", data: { name: "palette.ts", size: 3408, owner: "Maya Chen" } },
      { id: "design/icons", data: { name: "iconography.svg", size: 9241, owner: "Sofia Ramirez" } },
    ],
  },
  { id: "readme", data: { name: "README.md", size: 5130, owner: "Sofia Ramirez" } },
  { id: "package", data: { name: "package.json", size: 1876, owner: "Leo Park" } },
  { id: "tsconfig", data: { name: "tsconfig.json", size: 742, owner: "Leo Park" } },
];

const fileColumns: TreeTableColumn<FileEntry>[] = [
  { id: "name", header: "Name", cell: (data) => data.name },
  { id: "size", header: "Size", width: "96px", align: "end", cell: (data) => sizeLabel(data.size) },
  { id: "owner", header: "Owner", hideBelow: 520, cell: (data) => data.owner },
];

const treeTableCode = `const sizeLabel = (bytes) => (bytes ? \`\${Math.round(bytes / 1024)} KB\` : "–");

const files = [
  {
    id: "design",
    data: { name: "design", size: 0, owner: "Maya Chen" },
    children: [
      { id: "design/tokens", data: { name: "tokens.json", size: 18432, owner: "Maya Chen" } },
      { id: "design/buttons", data: { name: "button.module.css", size: 6210, owner: "Leo Park" } },
      { id: "design/palette", data: { name: "palette.ts", size: 3408, owner: "Maya Chen" } },
      { id: "design/icons", data: { name: "iconography.svg", size: 9241, owner: "Sofia Ramirez" } },
    ],
  },
  { id: "readme", data: { name: "README.md", size: 5130, owner: "Sofia Ramirez" } },
  { id: "package", data: { name: "package.json", size: 1876, owner: "Leo Park" } },
  { id: "tsconfig", data: { name: "tsconfig.json", size: 742, owner: "Leo Park" } },
];

const columns = [
  { id: "name", header: "Name", cell: (data) => data.name },
  { id: "size", header: "Size", width: "96px", align: "end", cell: (data) => sizeLabel(data.size) },
  { id: "owner", header: "Owner", hideBelow: 520, cell: (data) => data.owner },
];

<TreeTable
  rows={files}
  columns={columns}
  label="Project files"
  selectable
  rowLabel={(data) => data.name}
  defaultExpanded={["design"]}
  maxHeight={360}
/>`;

function TreeTableDemo() {
  return (
    <TreeTable
      rows={files}
      columns={fileColumns}
      label="Project files"
      selectable
      rowLabel={(data) => data.name}
      defaultExpanded={["design"]}
      maxHeight={360}
    />
  );
}

/* Tree view -------------------------------------------------------------- */

const treeNodes: TreeNode[] = [
  {
    id: "app",
    label: "app",
    children: [
      { id: "app/page", label: "page.tsx" },
      { id: "app/layout", label: "layout.tsx" },
    ],
  },
  {
    id: "components",
    label: "components",
    children: [
      { id: "components/button", label: "button.tsx" },
      { id: "components/table", label: "data-table.tsx" },
    ],
  },
  { id: "readme", label: "README.md" },
];

const treeViewCode = `const nodes = [
  {
    id: "app",
    label: "app",
    children: [
      { id: "app/page", label: "page.tsx" },
      { id: "app/layout", label: "layout.tsx" },
    ],
  },
  {
    id: "components",
    label: "components",
    children: [
      { id: "components/button", label: "button.tsx" },
      { id: "components/table", label: "data-table.tsx" },
    ],
  },
  { id: "readme", label: "README.md" },
];

<TreeView
  nodes={nodes}
  defaultExpandedIds={["app", "components"]}
  aria-label="Project files"
/>`;

function TreeViewDemo() {
  return (
    <div className="s-tables-tree">
      <TreeView
        nodes={treeNodes}
        defaultExpandedIds={["app", "components"]}
        aria-label="Project files"
      />
    </div>
  );
}

/* Reorderable list ------------------------------------------------------- */

const reorderableListCode = `const [items, setItems] = React.useState([
  { id: "pricing", title: "Ship pricing page", detail: "Due Friday" },
  { id: "login", title: "Fix login redirect" },
  { id: "changelog", title: "Write changelog" },
]);

<ReorderableList items={items} onReorder={setItems} />`;

function ReorderableListDemo() {
  const [items, setItems] = React.useState<ReorderableItem[]>([
    { id: "pricing", title: "Ship pricing page", detail: "Due Friday" },
    { id: "login", title: "Fix login redirect" },
    { id: "changelog", title: "Write changelog" },
  ]);

  return (
    <div className="s-tables-list">
      <ReorderableList items={items} onReorder={setItems} />
    </div>
  );
}

/* Filter toolbar --------------------------------------------------------- */

const filterFields: FilterField[] = [
  { id: "status", label: "Status", options: ["Open", "In review", "Closed"] },
  { id: "owner", label: "Owner", options: ["Emma Collins", "Maya Chen", "Leo Park"] },
  { id: "priority", label: "Priority", options: ["Low", "Medium", "High"] },
];

const filterToolbarCode = `const fields = [
  { id: "status", label: "Status", options: ["Open", "In review", "Closed"] },
  { id: "owner", label: "Owner", options: ["Emma Collins", "Maya Chen", "Leo Park"] },
  { id: "priority", label: "Priority", options: ["Low", "Medium", "High"] },
];

const [filters, setFilters] = React.useState([
  { id: "status", label: "Status", value: "In review" },
  { id: "owner", label: "Owner", value: "Emma Collins" },
]);

<FilterToolbar
  filters={filters}
  onRemove={(id) => setFilters((current) => current.filter((filter) => filter.id !== id))}
  onClearAll={() => setFilters([])}
  addFilter={{
    fields,
    onAdd: (chip) =>
      setFilters((current) => [...current.filter((filter) => filter.id !== chip.id), chip]),
  }}
/>`;

function FilterToolbarDemo() {
  const [filters, setFilters] = React.useState<FilterChip[]>([
    { id: "status", label: "Status", value: "In review" },
    { id: "owner", label: "Owner", value: "Emma Collins" },
  ]);

  return (
    <div className="s-tables-toolbar">
      <FilterToolbar
        filters={filters}
        onRemove={(id) => setFilters((current) => current.filter((filter) => filter.id !== id))}
        onClearAll={() => setFilters([])}
        addFilter={{
          fields: filterFields,
          onAdd: (chip) =>
            setFilters((current) => [...current.filter((filter) => filter.id !== chip.id), chip]),
        }}
      />
    </div>
  );
}

/* Code block ------------------------------------------------------------- */

const source = `type RetryOptions = {
  attempts?: number;
  delayMs?: number;
};

export async function fetchWithRetry<T>(url: string, options: RetryOptions = {}): Promise<T> {
  const { attempts = 3, delayMs = 400 } = options;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const response = await fetch(url);
    if (response.ok) return (await response.json()) as T;
    if (attempt === attempts) throw new Error(\`Request failed with \${response.status}\`);
    await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
  }
  throw new Error("Unreachable");
}`;

const codeBlockCode = `const source = \`type RetryOptions = {
  attempts?: number;
  delayMs?: number;
};

export async function fetchWithRetry<T>(url: string, options: RetryOptions = {}): Promise<T> {
  const { attempts = 3, delayMs = 400 } = options;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const response = await fetch(url);
    if (response.ok) return (await response.json()) as T;
    if (attempt === attempts) throw new Error(\\\`Request failed with \\\${response.status}\\\`);
    await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
  }
  throw new Error("Unreachable");
}\`;

<CodeBlock code={source} filename="hello.ts" language="ts" maxLines={12} />`;

function CodeBlockDemo() {
  return <CodeBlock code={source} filename="hello.ts" language="ts" maxLines={12} />;
}

/* JSON viewer ------------------------------------------------------------ */

const event = {
  id: "evt_9f2c41d8",
  type: "invoice.paid",
  createdAt: "2026-12-11T09:24:18Z",
  data: {
    invoiceId: "inv_0284",
    amount: 531400,
    currency: "usd",
    customer: {
      id: "cus_71fa",
      name: "Northwind Labs",
      email: "billing@northwind.dev",
    },
    lines: [
      { sku: "seat-annual", quantity: 20, amount: 360000 },
      { sku: "seat-monthly", quantity: 4, amount: 92000 },
      { sku: "storage-1tb", quantity: 2, amount: 18000 },
      { sku: "support-priority", quantity: 1, amount: 24000 },
      { sku: "api-overage", quantity: 3, amount: 6900 },
      { sku: "sso-addon", quantity: 1, amount: 12000 },
      { sku: "audit-log", quantity: 1, amount: 8000 },
      { sku: "sandbox-workspace", quantity: 2, amount: 6000 },
      { sku: "onboarding-session", quantity: 1, amount: 4500 },
    ],
  },
};

const jsonViewerCode = `const event = {
  id: "evt_9f2c41d8",
  type: "invoice.paid",
  createdAt: "2026-12-11T09:24:18Z",
  data: {
    invoiceId: "inv_0284",
    amount: 531400,
    currency: "usd",
    customer: {
      id: "cus_71fa",
      name: "Northwind Labs",
      email: "billing@northwind.dev",
    },
    lines: [
      { sku: "seat-annual", quantity: 20, amount: 360000 },
      { sku: "seat-monthly", quantity: 4, amount: 92000 },
      { sku: "storage-1tb", quantity: 2, amount: 18000 },
      { sku: "support-priority", quantity: 1, amount: 24000 },
      { sku: "api-overage", quantity: 3, amount: 6900 },
      { sku: "sso-addon", quantity: 1, amount: 12000 },
      { sku: "audit-log", quantity: 1, amount: 8000 },
      { sku: "sandbox-workspace", quantity: 2, amount: 6000 },
      { sku: "onboarding-session", quantity: 1, amount: 4500 },
    ],
  },
};

<JsonViewer
  data={event}
  rootName="event"
  defaultExpandDepth={2}
  maxHeight={360}
/>`;

function JsonViewerDemo() {
  return (
    <div className="s-tables-json">
      <JsonViewer data={event} rootName="event" defaultExpandDepth={2} maxHeight={360} />
    </div>
  );
}

export const tablesExamples: Record<string, Example[]> = {
  "sortable-data-table": [
    { title: "项目表格", code: sortableDataTableCode, node: <SortableDataTableDemo />, block: true },
  ],
  "tree-table": [{ title: "文件树表", code: treeTableCode, node: <TreeTableDemo />, block: true }],
  "tree-view": [{ title: "文件树", code: treeViewCode, node: <TreeViewDemo /> }],
  "reorderable-list": [
    { title: "优先级排序", code: reorderableListCode, node: <ReorderableListDemo /> },
  ],
  "filter-toolbar": [
    { title: "筛选栏", code: filterToolbarCode, node: <FilterToolbarDemo />, block: true },
  ],
  "code-block": [{ title: "代码块", code: codeBlockCode, node: <CodeBlockDemo />, block: true }],
  "json-viewer": [{ title: "事件负载", code: jsonViewerCode, node: <JsonViewerDemo /> }],
};