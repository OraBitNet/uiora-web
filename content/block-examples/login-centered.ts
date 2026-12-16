import type { BlockCodeExample } from "./types.ts";

export const loginCenteredExample: BlockCodeExample = {
  filename: "app/login/page.tsx",
  summary: "把通行密钥、验证码与单点登录的结果统一交给服务端会话接口，并按登录或注册模式分流。",
  note: "组件内部的通行密钥脉冲、验证码发送与 demoEmail 都是演示逻辑。接入时替换 login-centered.tsx 中 startPasskey / submitEmail / verify 的定时器，分别调用你的 WebAuthn 与 /api/auth/otp/* 接口。",
  usage: `<LoginCentered
  onSignIn={(email, method, mode) => void handleSignIn(email, method, mode)}
  termsHref="/terms"
  privacyHref="/privacy"
/>`,
  code: `"use client";

import { useState } from "react";
import { LoginCentered } from "@/components/uiora/blocks/login-centered/login-centered";
import type { LoginMethod } from "@/components/uiora/blocks/login-centered/login-centered";

type Mode = "sign-in" | "sign-up";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSignIn(email: string, method: LoginMethod, mode: Mode) {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, method, mode }),
      });
      if (!response.ok) throw new Error("sign in failed");
      window.location.assign(mode === "sign-up" ? "/onboarding" : "/dashboard");
    } catch {
      setError("登录失败，请稍后再试。");
      setPending(false);
    }
  }

  return (
    <main className="min-h-screen">
      <LoginCentered
        onSignIn={(email, method, mode) => void handleSignIn(email, method, mode)}
        termsHref="/terms"
        privacyHref="/privacy"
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
