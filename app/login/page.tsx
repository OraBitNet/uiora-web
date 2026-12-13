"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";
import { authClient } from "@/lib/auth/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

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

  return (
    <div className="s-wrap" id="content">
      <div className="s-page-head">
        <h1 className="s-h1">{mode === "signin" ? "登录" : "创建账户"}</h1>
        <p className="s-lede">登录后可以管理套餐、MCP 令牌与团队席位。</p>
      </div>

      <section className="s-section" style={{ maxWidth: 420 }}>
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
      </section>
    </div>
  );
}
