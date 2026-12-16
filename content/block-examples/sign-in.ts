import type { BlockCodeExample } from "./types.ts";

export const signInExample: BlockCodeExample = {
  filename: "app/login/page.tsx",
  summary: "在整页登录路由中接管登录结果，创建服务端会话后跳转。",
  note: "组件内部的邮箱验证码发送、校验和通行密钥流程是演示逻辑（demoCode）。接入时请把 sign-in.tsx 的 submitEmail / verify / signInWith 定时器替换为 /api/auth/* 请求，并保留 onSignIn 作为统一成功回调。",
  usage: `<SignIn onSignIn={(account, method) => void handleSignIn(account, method)} />`,
  code: `"use client";

import { useState } from "react";
import { SignIn } from "@/components/uiora/blocks/sign-in/sign-in";
import type { SignInAccount, SignInMethod } from "@/components/uiora/blocks/sign-in/sign-in";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSignIn(account: SignInAccount, method: SignInMethod) {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: account.email, method }),
      });
      if (!response.ok) throw new Error("sign in failed");
      // 会话 Cookie 由服务端写入；用你项目的路由替换 /dashboard。
      window.location.assign("/dashboard");
    } catch {
      setError("登录失败，请稍后再试。");
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-12">
      <div className="w-full max-w-md space-y-4">
        <SignIn onSignIn={(account, method) => void handleSignIn(account, method)} />
        {pending ? (
          <p role="status" className="text-center text-sm text-neutral-500">
            正在建立会话…
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="text-center text-sm text-red-600">
            {error}
          </p>
        ) : null}
      </div>
    </main>
  );
}`,
};
