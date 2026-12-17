import type { BlockCodeExample } from "./types.ts";

export const cancelFlowExample: BlockCodeExample = {
  filename: "app/settings/billing/cancel/page.tsx",
  summary: "接入订阅取消流程，用原因、挽留方案与按住确认降低误取消。",
  note: "原因、报价、暂停日期与影响范围来自 cancel-flow.data.ts；接受挽留、暂停订阅与最终取消目前为演示动作，接入时分别调用折扣、暂停与取消接口，并把反馈备注写入你的反馈存储。",
  usage: `<CancelFlow />`,
  code: `import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CancelFlow } from "@/components/uiora/blocks/cancel-flow/cancel-flow";

export const metadata = {
  title: "Cancel subscription",
};

export default function CancelSubscriptionPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-col gap-2">
        <Link
          href="/settings/billing"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to billing
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Cancel your subscription
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Tell us what changed so we can offer a better option before you go.
          </p>
        </div>
      </header>
      <CancelFlow />
    </main>
  );
}`,
};
