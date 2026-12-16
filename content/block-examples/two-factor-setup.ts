import type { BlockCodeExample } from "./types.ts";

export const twoFactorSetupExample: BlockCodeExample = {
  filename: "app/settings/security/page.tsx",
  summary: "从服务端加载 TOTP 密钥与备份码，再接入验证和启用接口。",
  note: "secret 必须来自服务端并为当前用户单独生成；account 换成当前登录邮箱。二维码目前是演示矩阵，生产环境应由 otpauth:// URI 生成真实二维码。",
  usage: `<TwoFactorSetup
  secret={setup.secret}
  backupCodes={setup.backupCodes}
  verifyCode={verifyCode}
  onEnable={enable}
  onDone={() => window.location.assign("/settings/security")}
/>`,
  code: `"use client";

import { useEffect, useState } from "react";
import { TwoFactorSetup } from "@/components/uiora/blocks/two-factor-setup/two-factor-setup";

interface SetupPayload {
  secret: string;
  backupCodes: string[];
}

export default function SecurityPage() {
  const [setup, setSetup] = useState<SetupPayload | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    async function loadSetup() {
      try {
        const response = await fetch("/api/auth/2fa/setup", { signal: controller.signal });
        if (!response.ok) throw new Error("load failed");
        const payload = (await response.json()) as SetupPayload;
        setSetup(payload);
      } catch {
        if (!controller.signal.aborted) setError("无法加载双因素设置，请刷新重试。");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void loadSetup();
    return () => controller.abort();
  }, []);

  async function verifyCode(code: string, signal: AbortSignal) {
    const response = await fetch("/api/auth/2fa/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
      signal,
    });
    return response.ok;
  }

  async function enable(signal: AbortSignal) {
    const response = await fetch("/api/auth/2fa/enable", {
      method: "POST",
      signal,
    });
    if (!response.ok) throw new Error("enable failed");
  }

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center text-sm text-neutral-500">
        正在加载双因素设置…
      </main>
    );
  }

  if (!setup) {
    return (
      <main className="grid min-h-screen place-items-center text-sm text-red-600">
        {error || "无法加载双因素设置。"}
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-12">
      <div className="w-full max-w-xl">
        <TwoFactorSetup
          issuer="你的产品名"
          account="maya@example.com"
          secret={setup.secret}
          backupCodes={setup.backupCodes}
          verifyCode={verifyCode}
          onEnable={enable}
          onCancel={() => window.location.assign("/settings/security")}
          onDone={() => window.location.assign("/settings/security")}
        />
      </div>
    </main>
  );
}`,
};
