import type { BlockCodeExample } from "./types.ts";

export const usageBillingExample: BlockCodeExample = {
  filename: "app/settings/billing/usage/page.tsx",
  summary: "从账单服务加载周期、每日支出、计量、套餐与发票，并接入告警和升级操作。",
  note: "预测支出由最近七天的平均值推到周期结束；套餐限额按 meter id 关联，升级成功后所有进度条会按新限额重算。onUpgrade 拒绝时确认面板显示 declined；onDownloadInvoice 可返回 Blob 下载逻辑。",
  usage: `<UsageBilling
  period={usage.period}
  daily={usage.daily}
  meters={usage.meters}
  plan={usage.plan}
  upgrade={usage.upgrade}
  defaultAlerts={usage.alerts}
  invoices={usage.invoices}
  payment={usage.payment}
  onAlertsChange={saveAlerts}
  onUpgrade={upgrade}
  onDownloadInvoice={downloadInvoice}
/>`,
  code: `"use client";

import { useEffect, useState } from "react";
import { UsageBilling } from "@/components/uiora/blocks/usage-billing/usage-billing";
import type {
  BillingPeriod,
  Invoice,
  Meter,
  PaymentMethod,
  Plan,
  SpendAlert,
} from "@/components/uiora/blocks/usage-billing/usage-billing.data";

interface UsagePayload {
  period: BillingPeriod;
  daily: number[];
  meters: Meter[];
  plan: Plan;
  upgrade: Plan | null;
  alerts: SpendAlert[];
  invoices: Invoice[];
  payment: PaymentMethod;
}

export default function UsageBillingPage() {
  const [usage, setUsage] = useState<UsagePayload | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/billing/usage", { signal: controller.signal })
      .then((response) => response.json() as Promise<UsagePayload>)
      .then(setUsage)
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  async function saveAlerts(alerts: SpendAlert[]) {
    await fetch("/api/billing/alerts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alerts),
    });
  }

  async function upgrade(plan: Plan) {
    const response = await fetch("/api/billing/subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId: plan.id }),
    });
    if (!response.ok) throw new Error("declined");
    setUsage((current) => (current ? { ...current, plan, upgrade: null } : current));
  }

  async function downloadInvoice(invoice: Invoice) {
    const response = await fetch("/api/billing/invoices/" + invoice.id + "/pdf");
    if (!response.ok) throw new Error("download failed");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = invoice.number + ".pdf";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!usage) {
    return <p className="p-6 text-sm text-neutral-500">Loading usage…</p>;
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <UsageBilling
        period={usage.period}
        daily={usage.daily}
        meters={usage.meters}
        plan={usage.plan}
        upgrade={usage.upgrade}
        defaultAlerts={usage.alerts}
        invoices={usage.invoices}
        payment={usage.payment}
        onAlertsChange={saveAlerts}
        onUpgrade={upgrade}
        onDownloadInvoice={downloadInvoice}
      />
    </main>
  );
}`,
};
