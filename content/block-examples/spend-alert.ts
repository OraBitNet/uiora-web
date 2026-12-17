import type { BlockCodeExample } from "./types.ts";

export const spendAlertExample: BlockCodeExample = {
  filename: "app/settings/billing/alerts/page.tsx",
  summary: "把用量接口的支出与周期传入告警卡片，并保存预算、阈值与通知渠道。",
  note: "forecast 不传时会按当前支出与周期做线性预测。onSave 与 onSendTest 都会收到 AbortSignal；拒绝 Promise 会分别显示保存错误或测试发送失败，未接入时卡片会提示这是模拟操作。",
  usage: `<SpendAlert
  project="Production"
  spend={usage.spend}
  period={usage.period}
  defaultValue={{ budget: 5000, threshold: 80 }}
  destinations={{ email: "finance@acme.com", slack: "#eng-spend" }}
  onSave={save}
  onSendTest={sendTest}
/>`,
  code: `"use client";

import { SpendAlert } from "@/components/uiora/blocks/spend-alert/spend-alert";
import type {
  SpendAlertPeriod,
  SpendAlertSettings,
} from "@/components/uiora/blocks/spend-alert/spend-alert.data";

interface UsageSnapshot {
  spend: number;
  period: SpendAlertPeriod;
}

export default function BillingAlertsPage() {
  const usage: UsageSnapshot = {
    spend: 3412.8,
    period: {
      label: "October",
      short: "Oct",
      day: 27,
      days: 31,
      resetsOn: "Nov 1",
    },
  };

  async function save(settings: SpendAlertSettings, signal: AbortSignal) {
    const response = await fetch("/api/budget-alerts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
      signal,
    });
    if (!response.ok) throw new Error("save failed");
  }

  async function sendTest(settings: SpendAlertSettings, signal: AbortSignal) {
    const response = await fetch("/api/budget-alerts/test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
      signal,
    });
    if (!response.ok) throw new Error("test failed");
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-10">
      <SpendAlert
        project="Production"
        scope="Model API usage"
        spend={usage.spend}
        period={usage.period}
        defaultValue={{ budget: 5000, threshold: 80 }}
        destinations={{
          email: "finance@acme.com",
          slack: "#eng-spend",
          pagerduty: "Platform on-call",
        }}
        onSave={save}
        onSendTest={sendTest}
      />
    </main>
  );
}`,
};
