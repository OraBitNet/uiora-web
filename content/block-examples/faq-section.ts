import type { BlockCodeExample } from "./types.ts";

export const faqSectionExample: BlockCodeExample = {
  filename: "app/help/page.tsx",
  summary: "在帮助页放置常见问题，可搜索、可折叠，并在底部提供联系入口。",
  note: "items 的 answer 同时用于搜索匹配。受控用法下传 value/onValueChange、category/onCategoryChange 或 query/onQueryChange，把状态交给页面或路由。",
  usage: `<FaqSection
  variant="search"
  title="Frequently asked questions"
  items={items}
  contact={{ label: "Still stuck?", action: "Contact support", href: "/contact" }}
/>`,
  code: `"use client";

import { FaqSection } from "@/components/uiora/blocks/faq-section/faq-section";
import type { FaqItem } from "@/components/uiora/blocks/faq-section/faq-section.data";

const items: FaqItem[] = [
  { question: "How do I install a component?", answer: "Run the shadcn CLI with the component name, or copy the files by hand. Each page lists the packages it needs.", category: "Getting started" },
  { question: "Which frameworks are supported?", answer: "The components target React 19 and Next.js 16. They are client components and also run in Vite and React Router apps.", category: "Getting started" },
  { question: "Is reduced motion supported?", answer: "Every animation has a reduced motion branch that keeps the final state while removing travel and looping.", category: "Accessibility" },
  { question: "How do updates work?", answer: "New components and fixes ship in small releases. Run the CLI again to pull the latest version of anything you installed.", category: "Maintenance" },
];

export default function HelpPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <FaqSection
        variant="search"
        title="Frequently asked questions"
        description="Search or browse common questions about installing and theming."
        items={items}
        contact={{
          label: "Still stuck?",
          description: "Our team replies within a business day.",
          action: "Contact support",
          href: "/contact",
        }}
      />
    </main>
  );
}`,
};
