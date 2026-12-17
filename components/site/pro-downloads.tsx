"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/uiora/badge/badge";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";
import { statusMeta } from "@/content/status";
import type { ProDownloadItem } from "@/lib/downloads";
import type { ProContract } from "@/lib/pro/contract";

const STATE_OWNER_LABEL: Record<ProContract["state"]["owner"], string> = {
  component: "组件内部管理",
  consumer: "调用方管理",
  shared: "双方共享",
};

function formatDate(value: string | null): string {
  return value ? new Date(value).toLocaleDateString("zh-CN") : "尚未发布";
}

function ContractDetails({ contract }: { contract: ProContract }) {
  return (
    <details className="s-download-contract">
      <summary className="s-small">
        接入契约：{contract.callbacks.length} 个回调 ·{" "}
        {STATE_OWNER_LABEL[contract.state.owner]} · {contract.data.demoFiles.length} 个演示文件
        {contract.data.mustReplace ? "需替换" : ""}
      </summary>
      <div className="s-download-contract-body">
        <p className="s-small">
          <strong>回调：</strong>
          {contract.callbacks.length === 0
            ? "无。"
            : contract.callbacks
                .map(
                  (callback) =>
                    `${callback.signature}${callback.required ? "（必填）" : ""} — ${callback.description}`,
                )
                .join("、")}
        </p>
        <p className="s-small">
          <strong>状态归属：</strong>
          {STATE_OWNER_LABEL[contract.state.owner]} — {contract.state.description}
        </p>
        {contract.state.controlledProps?.length ? (
          <p className="s-small">
            <strong>受控 props：</strong>
            <code>{contract.state.controlledProps.join(", ")}</code>
          </p>
        ) : null}
        <p className="s-small">
          <strong>失败默认行为：</strong>
          {contract.failure.default}
        </p>
        {contract.failure.retry ? (
          <p className="s-small">
            <strong>重试：</strong>
            {contract.failure.retry}
          </p>
        ) : null}
        <p className="s-small">
          <strong>演示数据：</strong>
          {contract.data.demoFiles.length === 0
            ? "无需替换。"
            : `${contract.data.demoFiles.join("、")}${contract.data.mustReplace ? "（必须替换）" : ""}`}
        </p>
      </div>
    </details>
  );
}

/**
 * 用已有 Pro 令牌换取最新 registry item 并下载为 JSON。
 * 令牌只保存在当前组件的内存里，不写 localStorage/sessionStorage。
 */
export function ProDownloads({ items }: { items: ProDownloadItem[] }) {
  const [token, setToken] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [downloaded, setDownloaded] = useState<Record<string, string>>({});

  async function download(item: ProDownloadItem) {
    if (!token.trim()) {
      setError("请先填写 Pro 访问令牌。");
      return;
    }
    setPending(item.name);
    setError("");
    try {
      const response = await fetch(`/r/pro/${encodeURIComponent(item.name)}.json`, {
        headers: { Authorization: `Bearer ${token.trim()}` },
      });
      const payload = (await response.json().catch(() => null)) as
        | { error?: string; name?: string }
        | null;
      if (!response.ok) {
        setError(payload?.error ?? "获取失败，请检查令牌与授权状态。");
        return;
      }

      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${item.name}-${item.version ?? "latest"}.json`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      setDownloaded((current) => ({ ...current, [item.name]: item.version ?? "latest" }));
    } catch {
      setError("网络异常，请稍后重试。");
    } finally {
      setPending(null);
    }
  }

  if (items.length === 0) {
    return <p className="s-body">Pro 组件发布后会显示在这里。</p>;
  }

  return (
    <div className="s-stack">
      <div className="s-download-token">
        <Input
          label="Pro 访问令牌"
          type="password"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          autoComplete="off"
          spellCheck={false}
          placeholder="粘贴你的 Pro 令牌"
          description="令牌只在当前页面内存中使用，不写入浏览器存储。"
        />
        <p className="s-small">
          还没有令牌？到 <Link href="/account/pro-access">Pro 访问</Link> 创建。
        </p>
      </div>

      {error ? (
        <p className="s-small" role="alert">
          {error}
        </p>
      ) : null}

      <ul className="s-download-list">
        {items.map((item) => (
          <li key={item.name} className="s-download-item">
            <div className="s-download-copy">
              <p>
                <strong>{item.title}</strong>{" "}
                <Badge
                  size="sm"
                  pill
                  tone={statusMeta(item.status).tone}
                  title={statusMeta(item.status).description}
                >
                  {statusMeta(item.status).label}
                </Badge>{" "}
                <code>@uiora-pro/{item.name}</code>
              </p>
              <p className="s-small">{item.description}</p>
              <p className="s-download-meta">
                <span>版本 v{item.version ?? "—"}</span>
                <span>{formatDate(item.publishedAt)}</span>
                <span>{item.fileCount} 个文件</span>
              </p>
              {item.contract ? (
                <ContractDetails contract={item.contract} />
              ) : (
                <p className="s-small">
                  尚未提供接入契约。接入前先向维护者确认 API 面，不要猜测回调或状态归属。
                </p>
              )}
            </div>
            <div className="s-download-actions">
              <Button
                size="sm"
                variant="secondary"
                loading={pending === item.name}
                disabled={!item.version}
                onClick={() => download(item)}
              >
                下载最新版
              </Button>
              {downloaded[item.name] ? (
                <span className="s-small">已下载 v{downloaded[item.name]}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
