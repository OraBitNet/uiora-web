import type { BlockCodeExample } from "./types.ts";

export const loginSplitExample: BlockCodeExample = {
  filename: "app/login/page.tsx",
  summary: "把邮箱密码登录接到服务端会话接口，并配置注册、条款与隐私链接。",
  note: "demoPassword 仅是演示。接入时请把 login-split.tsx 的 submitPassword 中 password === demoPassword 判断替换为 POST /api/auth/password（或你的服务端 SDK），验证成功后再调用 complete。",
  usage: `<LoginSplit
  onSignIn={(account, method) => void handleSignIn(account, method)}
  links={{ signUp: "/signup", terms: "/terms", privacy: "/privacy" }}
  photoSrc="/media/login.jpg"
/>`,
  code: `"use client";

import { useState } from "react";
import { LoginSplit } from "@/components/uiora/blocks/login-split/login-split";
import type { LoginSplitAccount, LoginSplitMethod } from "@/components/uiora/blocks/login-split/login-split";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSignIn(account: LoginSplitAccount, method: LoginSplitMethod) {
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
      window.location.assign("/dashboard");
    } catch {
      setError("登录失败，请稍后再试。");
      setPending(false);
    }
  }

  return (
    <main className="min-h-screen">
      <LoginSplit
        onSignIn={(account, method) => void handleSignIn(account, method)}
        links={{ signUp: "/signup", terms: "/terms", privacy: "/privacy" }}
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
