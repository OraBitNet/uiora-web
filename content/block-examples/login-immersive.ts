import type { BlockCodeExample } from "./types.ts";

export const loginImmersiveExample: BlockCodeExample = {
  filename: "app/login/page.tsx",
  summary: "在沉浸式登录页接管第三方登录结果，并保留魔法链接的整页体验。",
  note: "组件内部的 send() 只模拟发送邮件，没有发送回调。接入时请把 send() 替换为 POST /api/auth/magic-link/send，并在邮件链接指向的回调页完成 token 校验与会话创建；onSignIn 仍负责第三方登录成功后的处理。",
  usage: `<LoginImmersive
  onSignIn={(email, method) => void handleSignIn(email, method)}
  termsHref="/terms"
  privacyHref="/privacy"
  photoSrc="/media/login.jpg"
/>`,
  code: `"use client";

import { useState } from "react";
import { LoginImmersive } from "@/components/uiora/blocks/login-immersive/login-immersive";
import type { LoginImmersiveMethod } from "@/components/uiora/blocks/login-immersive/login-immersive";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSignIn(email: string, method: LoginImmersiveMethod) {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, method }),
      });
      if (!response.ok) throw new Error("sign in failed");
      window.location.assign("/dashboard");
    } catch {
      setError("登录失败，请稍后再试。");
      setPending(false);
    }
  }

  return (
    <main className="min-h-screen">
      <LoginImmersive
        onSignIn={(email, method) => void handleSignIn(email, method)}
        termsHref="/terms"
        privacyHref="/privacy"
        photoSrc="/media/login.jpg"
      />
      {pending ? (
        <p role="status" className="sr-only">
          正在建立会话…
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="sr-only">
          {error}
        </p>
      ) : null}
    </main>
  );
}`,
};
