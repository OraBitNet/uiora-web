"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";
import { authClient } from "@/lib/auth/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [step, setStep] = useState<"credentials" | "totp">("credentials");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function redirectAfterSignIn() {
    const redirectTo =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("redirect")
        : null;
    if (redirectTo && /^https?:\/\//.test(redirectTo)) {
      window.location.assign(redirectTo);
      return;
    }
    router.push(redirectTo || "/account");
    router.refresh();
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result =
      mode === "signin"
        ? await authClient.signIn.email({ email, password })
        : await authClient.signUp.email({ email, password, name: name || email });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "操作失败，请稍后重试。");
      return;
    }
    if (result.data && "twoFactorRedirect" in result.data && result.data.twoFactorRedirect) {
      setStep("totp");
      return;
    }
    redirectAfterSignIn();
  }

  async function verifyTotp(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result = await authClient.twoFactor.verifyTotp({ code });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "验证码不正确，请重试。");
      return;
    }
    redirectAfterSignIn();
  }

  return (
    <div className="s-wrap" id="content">
      <div className="s-page-head">
        <h1 className="s-h1">
          {step === "totp" ? "两步验证" : mode === "signin" ? "登录" : "创建账户"}
        </h1>
        <p className="s-lede">
          {step === "totp"
            ? "输入认证器应用中的 6 位验证码完成登录。"
            : "登录后可以管理套餐、MCP 令牌与团队席位。"}
        </p>
      </div>

      <section className="s-section" style={{ maxWidth: 420 }}>
        {step === "totp" ? (
          <form className="s-stack" onSubmit={verifyTotp}>
            <Input
              label="验证码"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
              autoComplete="one-time-code"
              autoFocus
            />
            {error ? <p className="s-small">{error}</p> : null}
            <div className="s-row">
              <Button type="submit" loading={pending} disabled={code.length !== 6}>
                验证并登录
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setStep("credentials");
                  setCode("");
                  setError(null);
                }}
              >
                返回登录
              </Button>
            </div>
          </form>
        ) : (
          <form className="s-stack" onSubmit={submit}>
            {mode === "signup" ? (
              <Input
                label="名称"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
              />
            ) : null}
            <Input
              label="邮箱"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
            <Input
              label="密码"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
            />
            {error ? <p className="s-small">{error}</p> : null}
            <div className="s-row">
              <Button type="submit" loading={pending}>
                {mode === "signin" ? "登录" : "注册"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              >
                {mode === "signin" ? "没有账户，去注册" : "已有账户，去登录"}
              </Button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
