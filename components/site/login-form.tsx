"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/uiora/alert/alert";
import { Badge } from "@/components/uiora/badge/badge";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";
import { PasswordField } from "@/components/uiora/password-field/password-field";
import {
  PasswordStrength,
  createPasswordRules,
  type PasswordStrengthMessagesInput,
} from "@/components/uiora/password-strength/password-strength";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";
import { authClient } from "@/lib/auth/client";
import { safeRedirectPath } from "@/lib/auth/redirect";

type Mode = "signin" | "signup";
type Step = "credentials" | "totp";

const passwordRules = createPasswordRules({
  minLength: 8,
  labels: {
    length: (minLength) => `至少 ${minLength} 个字符（必须）`,
    case: "包含大小写字母（建议）",
    number: "包含数字（建议）",
    symbol: "包含符号（建议）",
  },
});

const passwordStrengthMessages: PasswordStrengthMessagesInput = {
  levels: { tooShort: "太短", weak: "偏弱", fair: "一般", good: "良好", strong: "很强" },
  showPassword: "显示密码",
  meterLabel: "密码强度",
  noPassword: "尚未输入密码",
  rulesLabel: "密码强度提示",
  ruleMet: "，已满足",
  ruleNotMet: "，未满足",
  remainingPrefix: "还需要",
  remainingSuffix: "个字符",
  summary: ({ label, met, total }) => `密码强度：${label}。已满足 ${met} / ${total} 项要求。`,
};

const passwordFieldMessages = { showPassword: "显示密码", hidePassword: "隐藏密码" };

const errorCopy: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "邮箱或密码不正确。",
  USER_ALREADY_EXISTS: "该邮箱已经注册，请直接登录。",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "该邮箱已经注册，请直接登录。",
  PASSWORD_TOO_SHORT: "密码长度不足，请至少使用 8 个字符。",
  PASSWORD_TOO_LONG: "密码过长，请控制在 128 个字符以内。",
  INVALID_CODE: "验证码不正确，请重新输入。",
  INVALID_TWO_FACTOR_COOKIE: "验证已过期，请重新输入邮箱和密码。",
  TOO_MANY_REQUESTS: "尝试次数过多，请稍后再试。",
};

function authMessage(error: { code?: string; message?: string } | null | undefined, fallback: string) {
  if (!error) return fallback;
  if (error.code && errorCopy[error.code]) return errorCopy[error.code];
  return error.message || fallback;
}

interface LoginFormProps {
  redirect: string | null;
  adminMode: boolean;
  expired: boolean;
}

export function LoginForm({ redirect, adminMode, expired }: LoginFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [step, setStep] = useState<Step>("credentials");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const title =
    step === "totp" ? "两步验证" : adminMode ? "管理员登录" : mode === "signin" ? "登录" : "创建账户";
  const description =
    step === "totp"
      ? "输入认证器应用中的 6 位验证码完成登录。"
      : adminMode
        ? "使用员工账户登录。账户必须绑定 TOTP 两步验证。"
        : mode === "signin"
          ? "登录后可以管理套餐、MCP 令牌与团队席位。"
          : "创建账户后即可管理套餐、MCP 令牌与团队席位。";

  const resolveDestination = useCallback(async () => {
    const safe = safeRedirectPath(redirect, window.location.origin);
    if (safe) return safe;
    // 没有指定回跳时按角色分流：员工直接进管理端，普通用户进账户中心。
    try {
      const response = await fetch("/api/auth/role", { cache: "no-store" });
      if (response.ok) {
        const data = (await response.json()) as { role?: string | null };
        if (data.role) return "/admin";
      }
    } catch {
      // 角色查询失败时按普通用户处理，不阻断登录。
    }
    return "/account";
  }, [redirect]);

  // 已登录用户不再停留在登录页；expired 时保留表单让员工重新认证，避免过期回环。
  useEffect(() => {
    if (expired) return;
    let active = true;
    authClient
      .getSession()
      .then(async ({ data }) => {
        if (!active || !data?.user) return;
        const target = await resolveDestination();
        if (active) {
          router.replace(target);
          router.refresh();
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [expired, resolveDestination, router]);

  async function goAfterAuth() {
    const target = await resolveDestination();
    router.push(target);
    router.refresh();
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const result =
        mode === "signin"
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({ email, password, name: name.trim() });
      if (result.error) {
        setError(authMessage(result.error, "操作失败，请稍后重试。"));
        return;
      }
      if (result.data && "twoFactorRedirect" in result.data && result.data.twoFactorRedirect) {
        setStep("totp");
        setCode("");
        return;
      }
      await goAfterAuth();
    } finally {
      setPending(false);
    }
  }

  async function verifyTotp(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const result = await authClient.twoFactor.verifyTotp({ code });
      if (result.error) {
        if (result.error.code === "INVALID_TWO_FACTOR_COOKIE") {
          setStep("credentials");
          setCode("");
        }
        setError(authMessage(result.error, "验证码不正确，请重试。"));
        return;
      }
      await goAfterAuth();
    } finally {
      setPending(false);
    }
  }

  function switchMode(next: string) {
    setMode(next === "signup" ? "signup" : "signin");
    setError(null);
    setCode("");
    setStep("credentials");
  }

  return (
    <div className="s-auth">
      <section className="s-auth-panel" aria-labelledby="login-title">
        <header className="s-auth-head">
          <div className="s-auth-title-row">
            <h1 id="login-title" className="s-h2">{title}</h1>
            {adminMode && step === "credentials" ? <Badge tone="info" size="sm">管理端</Badge> : null}
          </div>
          <p className="s-lede">{description}</p>
        </header>

        {expired && step === "credentials" ? (
          <Alert tone="warning" title="登录已过期">
            会话已超过有效时间，请重新登录。
          </Alert>
        ) : null}

        {adminMode && step === "credentials" ? (
          <Alert tone="info" title="员工账户">
            需要 owner、admin 或 support 角色；未绑定 TOTP 的员工账户会先跳转到账户安全页完成绑定。
          </Alert>
        ) : null}

        {error ? (
          <Alert tone="danger" title="操作失败">
            {error}
          </Alert>
        ) : null}

        {step === "totp" ? (
          <form className="s-auth-form" onSubmit={verifyTotp}>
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
              className="s-auth-code"
            />
            <Button type="submit" loading={pending} disabled={code.length !== 6} className="s-auth-submit">
              验证并登录
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setStep("credentials");
                setCode("");
                setError(null);
              }}
            >
              返回登录
            </Button>
          </form>
        ) : (
          <form className="s-auth-form" onSubmit={submit}>
            {!adminMode ? (
              <SegmentedControl
                label="登录或注册"
                options={[
                  { value: "signin", label: "登录" },
                  { value: "signup", label: "注册" },
                ]}
                value={mode}
                onValueChange={switchMode}
                fullWidth
              />
            ) : null}

            {mode === "signup" && !adminMode ? (
              <Input
                label="名称"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                placeholder="你的称呼"
              />
            ) : null}

            <Input
              label="邮箱"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
            />

            {mode === "signup" && !adminMode ? (
              <PasswordStrength
                label="密码"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                rules={passwordRules}
                messages={passwordStrengthMessages}
                autoComplete="new-password"
              />
            ) : (
              <PasswordField
                label="密码"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                messages={passwordFieldMessages}
              />
            )}

            <Button
              type="submit"
              loading={pending}
              disabled={mode === "signup" && password.length < 8}
              className="s-auth-submit"
            >
              {mode === "signin" || adminMode ? "登录" : "注册"}
            </Button>
          </form>
        )}

        <footer className="s-auth-foot">
          {adminMode ? (
            <Link href="/login">返回用户登录</Link>
          ) : (
            <Link href="/login?redirect=/admin">管理员登录</Link>
          )}
        </footer>
      </section>
    </div>
  );
}
