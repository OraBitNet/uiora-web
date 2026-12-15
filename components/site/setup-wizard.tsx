"use client";

import * as React from "react";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";
import { Stepper } from "@/components/uiora/stepper/stepper";
import type { StepperStep } from "@/components/uiora/stepper/stepper";

interface Probe {
  version: string;
  extensions: string[];
  tables: number;
}

interface InitResult extends Probe {
  created: string[];
  missing: string[];
}

// 安装步骤使用 registry 的 Stepper（通过 shadcn 安装到 components/uiora），
// 与站点其他组件保持同一套动效、焦点与响应式行为。
const STEPS: StepperStep[] = [
  { id: "database", label: "数据库", description: "连接 PostgreSQL" },
  { id: "initialize", label: "初始化", description: "建表与扩展" },
  { id: "admin", label: "管理员", description: "创建 owner 账号" },
];

function errorOf(payload: unknown, fallback: string) {
  if (payload && typeof payload === "object" && "error" in payload) {
    const message = (payload as { error?: unknown }).error;
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}

export interface SetupWizardProps {
  databaseFromEnv: boolean;
  databaseSummary: string | null;
  defaultSiteUrl: string;
  secretFromEnv: boolean;
}

export function SetupWizard({
  databaseFromEnv,
  databaseSummary,
  defaultSiteUrl,
  secretFromEnv,
}: SetupWizardProps) {
  const [step, setStep] = React.useState(1);
  const [databaseUrl, setDatabaseUrl] = React.useState("");
  const [siteUrl, setSiteUrl] = React.useState(defaultSiteUrl);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("Owner");

  const [probe, setProbe] = React.useState<Probe | null>(null);
  const [init, setInit] = React.useState<InitResult | null>(null);
  const [busy, setBusy] = React.useState<"test" | "init" | "complete" | null>(null);
  const [error, setError] = React.useState("");
  const [restarting, setRestarting] = React.useState(false);

  React.useEffect(() => {
    if (!defaultSiteUrl && typeof window !== "undefined") {
      setSiteUrl(window.location.origin);
    }
  }, [defaultSiteUrl]);

  React.useEffect(() => {
    if (!restarting) return;
    const timer = setInterval(async () => {
      try {
        const response = await fetch("/api/setup/status", { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as { installed?: boolean };
        if (data.installed) {
          clearInterval(timer);
          window.location.href = "/login";
        }
      } catch {
        // 容器重启期间请求会失败，继续轮询即可。
      }
    }, 2000);
    return () => clearInterval(timer);
  }, [restarting]);

  async function request<T>(url: string, body: unknown): Promise<T | null> {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = (await response.json().catch(() => null)) as T | null;
    if (!response.ok) {
      setError(errorOf(payload, `请求失败（HTTP ${response.status}）`));
      return null;
    }
    return payload;
  }

  async function testConnection() {
    setError("");
    setProbe(null);
    setBusy("test");
    try {
      const payload = databaseFromEnv ? {} : { url: databaseUrl };
      const result = await request<Probe>("/api/setup/test-db", payload);
      if (!result) return;
      setProbe(result);
      setStep(2);
    } finally {
      setBusy(null);
    }
  }

  async function initialize() {
    setError("");
    setBusy("init");
    try {
      const payload = databaseFromEnv ? {} : { url: databaseUrl };
      const result = await request<InitResult>("/api/setup/init-db", payload);
      if (!result) return;
      setInit(result);
      setProbe(result);
    } finally {
      setBusy(null);
    }
  }

  async function complete() {
    setError("");
    setBusy("complete");
    try {
      const result = await request<{ restarting: boolean; loginUrl: string }>(
        "/api/setup/complete",
        {
          siteUrl,
          ...(databaseFromEnv ? {} : { databaseUrl }),
          email,
          password,
          name,
        },
      );
      if (!result) return;
      if (result.restarting) {
        setRestarting(true);
      } else {
        window.location.href = result.loginUrl;
      }
    } finally {
      setBusy(null);
    }
  }

  const tables = probe?.tables ?? 0;
  const missingVector = probe ? !probe.extensions.includes("vector") : false;

  return (
    <div className="s-setup">
      <Stepper steps={STEPS} current={step - 1} label="安装步骤" />

      {error ? (
        <p className="s-setup-error" role="alert">
          {error}
        </p>
      ) : null}

      {step === 1 ? (
        <section className="s-setup-panel">
          <h2 className="s-h3">{databaseFromEnv ? "检测数据库连接" : "连接数据库"}</h2>
          {databaseFromEnv ? (
            <>
              <p className="s-body">
                已从环境变量 <code>DATABASE_URL</code> 读取数据库配置。网页端只检测能否连通，
                不展示也不保存用户名与密码。
              </p>
              <dl className="s-setup-result">
                <div>
                  <dt>数据库</dt>
                  <dd>{databaseSummary ?? "已通过环境变量配置"}</dd>
                </div>
                <div>
                  <dt>来源</dt>
                  <dd>环境变量</dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <p className="s-body">
                未检测到环境变量 <code>DATABASE_URL</code>。可以填写 PostgreSQL 连接串完成一次性安装，
                通常是云厂商提供的外网或内网地址，并开启 SSL。
                想用 compose 自带数据库时，先执行{" "}
                <code>docker compose --profile local-db up -d db</code>，再填{" "}
                <code>postgres://uiora:uiora@db:5432/uiora</code>。
              </p>
              <Input
                label="数据库连接串"
                value={databaseUrl}
                onChange={(event) => setDatabaseUrl(event.target.value)}
                placeholder="postgres://uiora:uiora@db:5432/uiora"
                autoComplete="off"
                spellCheck={false}
              />
            </>
          )}
          <div className="s-setup-actions">
            <Button
              variant="primary"
              onClick={testConnection}
              disabled={busy !== null || (!databaseFromEnv && !databaseUrl.trim())}
            >
              {busy === "test" ? "正在连接…" : "测试连接"}
            </Button>
          </div>
          <p className="s-small">
            {databaseFromEnv
              ? "连接串来自容器环境变量；修改后重启服务即可，不需要在网页中重新填写。"
              : "测试只做只读查询，不会写入任何数据。连接信息仅在下一步初始化时使用，完成安装后会写入服务器上的 config 卷。"}
          </p>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="s-setup-panel">
          <h2 className="s-h3">初始化数据库</h2>
          <p className="s-body">
            已连接 {probe?.version ?? "PostgreSQL"}。这一步会创建 pgvector 与 pgcrypto 扩展，并建立业务表。
            已有表不会被重复创建，可以安全重试。
          </p>
          <dl className="s-setup-result">
            <div>
              <dt>现有表</dt>
              <dd>{tables}</dd>
            </div>
            <div>
              <dt>扩展</dt>
              <dd>{probe?.extensions.length ? probe.extensions.join("、") : "无"}</dd>
            </div>
            {init ? (
              <div>
                <dt>本次新建</dt>
                <dd>{init.created.length ? init.created.join("、") : "无需新建"}</dd>
              </div>
            ) : null}
          </dl>
          {missingVector ? (
            <p className="s-setup-error" role="alert">
              未检测到 vector 扩展。目标表依赖 pgvector，请在数据库侧开通后重试；托管数据库通常需要在控制台启用。
            </p>
          ) : null}
          {init && init.missing.length > 0 ? (
            <p className="s-small">
              扩展 {init.missing.join("、")} 无法自动创建，请让数据库管理员执行 CREATE EXTENSION。
            </p>
          ) : null}
          <div className="s-setup-actions">
            <Button variant="secondary" onClick={() => setStep(1)} disabled={busy !== null}>
              返回
            </Button>
            <Button variant="primary" onClick={initialize} disabled={busy !== null}>
              {busy === "init" ? "正在初始化…" : "初始化数据库"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => setStep(3)}
              disabled={busy !== null || tables === 0}
            >
              下一步
            </Button>
          </div>
          {tables === 0 ? <p className="s-small">初始化完成后才能继续。</p> : null}
        </section>
      ) : null}

      {step === 3 ? (
        <section className="s-setup-panel">
          <h2 className="s-h3">创建管理员</h2>
          <p className="s-body">
            这个账号会获得 owner 角色，可以进入管理端、发放授权与查看审计。安装完成后安装入口会立即关闭。
          </p>
          {secretFromEnv ? (
            <p className="s-small">会话签名密钥来自环境变量 BETTER_AUTH_SECRET。</p>
          ) : null}
          <Input
            label="站点地址"
            value={siteUrl}
            onChange={(event) => setSiteUrl(event.target.value)}
            description="用于登录回调、分享图与 sitemap，通常与当前访问地址一致。"
            autoComplete="off"
          />
          <Input
            label="管理员邮箱"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
          <Input
            label="密码"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            description="至少 8 位。"
            autoComplete="new-password"
          />
          <Input
            label="显示名称"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
          />
          <div className="s-setup-actions">
            <Button variant="secondary" onClick={() => setStep(2)} disabled={busy !== null}>
              返回
            </Button>
            <Button
              variant="primary"
              onClick={complete}
              disabled={busy !== null || !email.trim() || password.length < 8}
            >
              {busy === "complete" ? "正在安装…" : "完成安装"}
            </Button>
          </div>
          {restarting ? (
            <p className="s-setup-note" role="status">
              配置已保存，应用正在重启以加载新配置。此页面会自动跳转到登录页，请勿关闭。
            </p>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
