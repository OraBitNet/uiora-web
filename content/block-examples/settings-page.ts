import type { BlockCodeExample } from "./types.ts";

export const settingsPageExample: BlockCodeExample = {
  filename: "app/settings/page.tsx",
  summary: "接入账户设置页，按分区展示资料、通知、安全与账单设置。",
  note: "区块内的资料、通知、安全与账单初始值以及保存动作都是演示数据；接入时把它们替换为用户 API 的读取与 PATCH 保存，并在失败时保留当前分区与未保存状态。",
  usage: `<SettingsPage />`,
  code: `import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SettingsPage } from "@/components/uiora/blocks/settings-page/settings-page";

export const metadata = {
  title: "Settings",
};

export default function AccountSettingsPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-col gap-2">
        <Link
          href="/dashboard"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to dashboard
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Manage your profile, notifications, security, and billing.
          </p>
        </div>
      </header>
      <SettingsPage />
    </main>
  );
}`,
};
