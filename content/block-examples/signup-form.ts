import type { BlockCodeExample } from "./types.ts";

export const signupFormExample: BlockCodeExample = {
  filename: "app/signup/page.tsx",
  summary: "提交注册表单到你的接口，并把服务端错误与第三方注册交给页面处理。",
  note: "onSubmit 抛出的错误会显示在提交按钮上方；serverError 适合放页面级错误，例如邮箱已被注册后从服务端回填。OAuth 按钮请跳转到 /api/auth/oauth/[provider]，由服务端生成 state。",
  usage: `<SignupForm
  onSubmit={createAccount}
  onProvider={startOAuth}
  serverError={serverError}
/>`,
  code: `"use client";

import { useState } from "react";
import { SignupForm } from "@/components/uiora/blocks/signup-form/signup-form";
import type { SignupDetails } from "@/components/uiora/blocks/signup-form/signup-form";

type Provider = "Google" | "Apple" | "GitHub";

export default function SignupPage() {
  const [serverError, setServerError] = useState<string | null>(null);

  async function createAccount(details: SignupDetails) {
    setServerError(null);
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { message?: string } | null;
      const message = body?.message ?? "注册失败，请稍后重试。";
      setServerError(message);
      throw new Error(message);
    }
    // 注册成功后跳转到引导流程；会话 Cookie 应由服务端在这里写入。
    window.location.assign("/onboarding");
  }

  function startOAuth(provider: Provider) {
    // 真实项目应让服务端生成 state / PKCE，再 302 到提供商。
    window.location.assign("/api/auth/oauth/" + provider.toLowerCase());
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-12">
      <div className="w-full max-w-md">
        <SignupForm
          onSubmit={createAccount}
          serverError={serverError}
          onProvider={startOAuth}
        />
      </div>
    </main>
  );
}`,
};
