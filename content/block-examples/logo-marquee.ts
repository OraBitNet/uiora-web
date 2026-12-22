import type { BlockCodeExample } from "./types.ts";

export const logoMarqueeExample: BlockCodeExample = {
  filename: "app/(marketing)/page.tsx",
  summary: "在落地页的信任背书区传入客户或合作伙伴的 Logo 路径，走马灯会无限滚动并支持悬停暂停。",
  note: "每个品牌的 paths 是 0 0 24 24 视框内的单色 SVG 路径，以当前文字颜色绘制；tone 设为 mono 会让所有标记统一为次要文字色。",
  usage: `<LogoMarquee
  title="Trusted by teams everywhere"
  description="From startups to public companies."
  brands={brands}
  tone="mono"
/>`,
  code: `"use client";

import { LogoMarquee } from "@/components/uiora/blocks/logo-marquee/logo-marquee";
import type { LogoMarqueeBrand } from "@/components/uiora/blocks/logo-marquee/logo-marquee.data";

const brands: LogoMarqueeBrand[] = [
  { name: "Northwind", paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"] },
  { name: "Cobalt", paths: ["M12 2 22 12 12 22 2 12 12 2Z"] },
  { name: "Meridian", paths: ["M3 5h18v3H3zM3 10.5h18v3H3zM3 16h18v3H3z"] },
  { name: "Quanta", paths: ["M12 2 21 7v10l-9 5-9-5V7l9-5Z"] },
  { name: "Vellum", paths: ["M12 3 22 21H2L12 3Z"] },
];

export default function CustomersSection() {
  return (
    <section className="w-full py-16">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">
          Teams ship faster with us
        </h2>
        <p className="mt-2 text-neutral-600">
          From early startups to public companies.
        </p>
      </div>
      <div className="mt-10">
        <LogoMarquee
          title="Trusted by teams everywhere"
          description="Illustrative marks you replace with your own."
          brands={brands}
          tone="mono"
        />
      </div>
    </section>
  );
}`,
};
