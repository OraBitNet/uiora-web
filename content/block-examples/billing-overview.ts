import type { BlockCodeExample } from "./types.ts";

export const billingOverviewExample: BlockCodeExample = {
  filename: "app/settings/billing/page.tsx",
  summary: "接入订阅账单页，展示套餐、用量、支付方式与发票。",
  note: "套餐切换、卡片编辑、Pay now 与 Download 在区块内用计时器模拟；接入时把 billing-overview.data.ts 换成账单服务商的数据，并在确认套餐或保存卡片时调用真实接口。",
  usage: `<BillingOverview />`,
  code: `import Link from "next/link";
import { ArrowLeft, CreditCard } from "lucide-react";
import { BillingOverview } from "@/components/uiora/blocks/billing-overview/billing-overview";

export const metadata = {
  title: "Billing",
};

export default function BillingSettingsPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-col gap-2">
        <Link
          href="/settings"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to settings
        </Link>
        <div className="flex items-start gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-neutral-100 text-neutral-700">
            <CreditCard aria-hidden="true" size={20} />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Billing</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Review your plan, usage, payment method, and invoice history.
            </p>
          </div>
        </div>
      </header>
      <BillingOverview />
    </main>
  );
}`,
};
