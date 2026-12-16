import type { BlockCodeExample } from "./types.ts";

export const otpInputExample: BlockCodeExample = {
  filename: "app/verify-email/page.tsx",
  summary: "在整页验证码流程中接入发送与校验接口，包含重发倒计时、自动提交和错误回填。",
  note: "把 /api/auth/otp/send 与 /api/auth/otp/verify 换成你的接口；示例假设用户已在这一步之前提交过邮箱，也可以从会话或路由参数读取。",
  usage: `<OtpInput
  label="验证码"
  value={code}
  onChange={setCode}
  description="验证码 10 分钟内有效。"
  error={error}
  autoFocus
/>`,
  code: `"use client";

import { useEffect, useState } from "react";
import { OtpInput } from "@/components/uiora/blocks/otp-input/otp-input";

const RESEND_SECONDS = 30;

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resendIn, setResendIn] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (!sent || resendIn <= 0) return;
    const timer = window.setTimeout(() => setResendIn((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [sent, resendIn]);

  async function sendCode() {
    if (!email.trim() || sending) return;
    setSending(true);
    setError("");
    setStatus("正在发送验证码…");
    try {
      const response = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!response.ok) throw new Error("send failed");
      setCode("");
      setSent(true);
      setResendIn(RESEND_SECONDS);
      setStatus("验证码已发送，请查收邮件。");
    } catch {
      setError("验证码发送失败，请稍后重试。");
      setStatus("");
    } finally {
      setSending(false);
    }
  }

  async function verify(nextCode = code) {
    if (nextCode.length !== 6 || verifying) return;
    setVerifying(true);
    setError("");
    try {
      const response = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), code: nextCode }),
      });
      if (!response.ok) {
        setError("验证码不正确或已过期，请重新输入。");
        setCode("");
        return;
      }
      // 校验成功后由服务端写入会话 Cookie，再跳转到应用内部。
      window.location.assign("/dashboard");
    } catch {
      setError("网络异常，请稍后再试。");
    } finally {
      setVerifying(false);
    }
  }

  function changeCode(next: string) {
    setCode(next);
    if (error) setError("");
    if (next.length === 6) void verify(next);
  }

  const resendLabel = resendIn > 0 ? "重新发送（" + resendIn + "s）" : "重新发送验证码";

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-6 py-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">验证你的邮箱</h1>
        <p className="text-sm text-neutral-500">输入邮箱接收 6 位验证码。</p>
      </header>

      <label className="grid gap-2 text-sm">
        邮箱
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@example.com"
          className="h-10 rounded-md border px-3"
        />
      </label>

      <button
        type="button"
        onClick={() => void sendCode()}
        disabled={sending || !email.trim() || (sent && resendIn > 0)}
        className="h-10 rounded-md bg-black text-white disabled:opacity-50"
      >
        {sending ? "发送中…" : sent && resendIn > 0 ? resendLabel : sent ? "重新发送验证码" : "发送验证码"}
      </button>

      <OtpInput
        label="验证码"
        description="验证码 10 分钟内有效。"
        value={code}
        onChange={changeCode}
        error={error}
        disabled={verifying}
        autoFocus
      />

      <button
        type="button"
        onClick={() => void verify()}
        disabled={verifying || code.length !== 6}
        className="h-10 rounded-md bg-black text-white disabled:opacity-50"
      >
        {verifying ? "验证中…" : "验证并登录"}
      </button>

      <p role="status" aria-live="polite" className="text-sm text-neutral-500">
        {status}
      </p>
    </main>
  );
}`,
};
