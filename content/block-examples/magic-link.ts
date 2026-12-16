import type { BlockCodeExample } from "./types.ts";

export const magicLinkExample: BlockCodeExample = {
  filename: "app/login/page.tsx",
  summary: "接入魔法链接发送、第三方登录跳转与业务邮箱校验。",
  note: "onSendLink 与 onProviderSignIn 都会收到 AbortSignal，组件卸载时会中止请求。邮件里的链接应指向 /auth/verify 之类的回调页，由服务端校验 token 并建立会话。",
  usage: `<MagicLink
  appName="Uiora"
  onSendLink={sendLink}
  onProviderSignIn={providerSignIn}
  validateEmail={validateEmail}
  termsHref="/terms"
  privacyHref="/privacy"
/>`,
  code: `"use client";

import { MagicLink } from "@/components/uiora/blocks/magic-link/magic-link";
import type { MagicLinkMailApp, MagicLinkProvider } from "@/components/uiora/blocks/magic-link/magic-link";

export default function LoginPage() {
  async function sendLink(email: string, signal: AbortSignal) {
    const response = await fetch("/api/auth/magic-link/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
      signal,
    });
    if (!response.ok) throw new Error("send failed");
  }

  async function providerSignIn(provider: MagicLinkProvider, signal: AbortSignal) {
    const response = await fetch("/api/auth/oauth/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider }),
      signal,
    });
    if (!response.ok) throw new Error("oauth failed");
    const payload = (await response.json()) as { redirectUrl: string };
    window.location.assign(payload.redirectUrl);
  }

  function validateEmail(email: string) {
    if (email.endsWith("@example.com")) return "请使用你的工作邮箱。";
    return null;
  }

  function openMail(app: MagicLinkMailApp, email: string) {
    const url =
      app === "gmail"
        ? "https://mail.google.com/mail/u/0/#search/to%3A" + encodeURIComponent(email)
        : "https://outlook.live.com/mail/0/";
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-12">
      <div className="w-full max-w-md">
        <MagicLink
          appName="Uiora"
          sender="login@example.com"
          onSendLink={sendLink}
          onProviderSignIn={providerSignIn}
          validateEmail={validateEmail}
          onOpenMail={openMail}
          termsHref="/terms"
          privacyHref="/privacy"
        />
      </div>
    </main>
  );
}`,
};
