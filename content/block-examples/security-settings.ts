import type { BlockCodeExample } from "./types.ts";

export const securitySettingsExample: BlockCodeExample = {
  filename: "app/settings/security/page.tsx",
  summary: "接入账户安全页，覆盖双因素、修改密码与活跃会话。",
  note: "验证 TOTP、生成备份码、更新密码与撤销会话目前都是演示计时器；接入时替换为服务端接口，并把 security-settings.data.ts 中的账户与会话示例换成真实数据。",
  usage: `<SecuritySettings />`,
  code: `import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SecuritySettings } from "@/components/uiora/blocks/security-settings/security-settings";

export const metadata = {
  title: "Security settings",
};

export default function SecuritySettingsPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 px-6 py-10">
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
            <ShieldCheck aria-hidden="true" size={20} />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Security</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Protect your account with two-factor authentication, a strong
              password, and a short list of trusted sessions.
            </p>
          </div>
        </div>
      </header>
      <SecuritySettings />
    </main>
  );
}`,
};
