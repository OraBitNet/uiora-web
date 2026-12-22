import type { BlockCodeExample } from "./types.ts";

export const planComparisonExample: BlockCodeExample = {
  filename: "app/pricing/page.tsx",
  summary: "在定价页直接放置双套餐对比，内置计费周期切换、仅看差异筛选与套餐选择交互。",
  note: "组件自带样例特性与价格数据，开箱即用。若套餐与价格来自你的接口，可把页面数据映射到同样的 features、pricing 结构后再渲染。",
  usage: `<PlanComparison />`,
  code: `"use client";

import { PlanComparison } from "@/components/uiora/blocks/plan-comparison/plan-comparison";

export default function PricingPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <header className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-neutral-500">Pricing</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Simple plans that scale
        </h1>
        <p className="mt-3 text-neutral-600">
          Start on Team and move to Studio when you need unlimited workspaces,
          approval flows, and priority support. Switch billing at any time.
        </p>
      </header>

      <PlanComparison />

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        <div>
          <h2 className="text-sm font-medium">No surprises</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Month to month, cancel anytime.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium">Every feature included</h2>
          <p className="mt-1 text-sm text-neutral-600">
            No add-ons or usage caps on seats.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium">Volume pricing</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Talk to us above fifty seats.
          </p>
        </div>
      </section>
    </main>
  );
}`,
};
