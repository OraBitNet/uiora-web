import type { BlockCodeExample } from "./types.ts";

export const comparisonTableExample: BlockCodeExample = {
  filename: "app/compare/page.tsx",
  summary: "把产品与竞品在多组属性上的差异接入对比表格，高亮自己的列并在窄屏堆叠。",
  note: "每个单元格的值可为 true（支持）、false（不支持）、\"partial\"（部分）或一段文本。highlight 为 true 的列会被高亮；cta 作用于该列。",
  usage: `<ComparisonTable
  title="How Relay compares"
  columns={columns}
  sections={sections}
  cta={{ label: "Start free trial", href: "/signup" }}
  maxHeight="min(500px, 70vh)"
/>`,
  code: `"use client";

import { ComparisonTable } from "@/components/uiora/blocks/comparison-table/comparison-table";
import type {
  ComparisonColumn,
  ComparisonSection,
} from "@/components/uiora/blocks/comparison-table/comparison-table.data";

const columns: ComparisonColumn[] = [
  { id: "relay", name: "Relay", caption: "$10 per seat", highlight: true },
  { id: "suite", name: "Legacy suite", caption: "$24 per seat" },
  { id: "sheets", name: "Spreadsheets", caption: "Free" },
];

const sections: ComparisonSection[] = [
  {
    id: "planning",
    title: "Planning",
    rows: [
      { id: "projects", feature: "Projects", values: { relay: "Unlimited", suite: "Up to 50", sheets: "Unlimited" } },
      { id: "roadmaps", feature: "Timelines", values: { relay: true, suite: true, sheets: false } },
      { id: "templates", feature: "Templates", values: { relay: true, suite: true, sheets: { value: "partial", note: "Manual copies" } } },
    ],
  },
  {
    id: "security",
    title: "Security",
    rows: [
      { id: "sso", feature: "SAML single sign on", values: { relay: true, suite: true, sheets: false } },
      { id: "audit", feature: "Audit log", values: { relay: true, suite: true, sheets: false } },
    ],
  },
];

export default function ComparePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <ComparisonTable
        title="How Relay compares"
        description="Compare features and monthly prices per seat."
        columns={columns}
        sections={sections}
        cta={{ label: "Start free trial", href: "/signup" }}
        maxHeight="min(500px, 70vh)"
      />
    </main>
  );
}`,
};
