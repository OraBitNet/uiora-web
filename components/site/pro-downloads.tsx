"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";
import type { ProDownloadItem } from "@/lib/downloads";

function formatDate(value: string | null): string {
  return value ? new Date(value).toLocaleDateString("zh-CN") : "尚未发布";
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
                <code>@uiora-pro/{item.name}</code>
              </p>
              <p className="s-small">{item.description}</p>
              <p className="s-download-meta">
                <span>版本 v{item.version ?? "—"}</span>
                <span>{formatDate(item.publishedAt)}</span>
                <span>{item.fileCount} 个文件</span>
              </p>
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
