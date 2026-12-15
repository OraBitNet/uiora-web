"use client";

import { useState } from "react";
import { Button } from "@/components/uiora/button/button";

/**
 * 发起托管结账。客户端只负责跳转，价格、币种与用户身份全部由服务端决定。
 */
export function UpgradeButton({ label = "升级到 Pro" }: { label?: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function start() {
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", { method: "POST" });
      const payload = (await response.json().catch(() => null)) as {
        url?: string;
        error?: string;
      } | null;
      if (!response.ok || !payload?.url) {
        setError(payload?.error ?? "无法创建支付会话，请稍后重试。");
        return;
      }
      window.location.assign(payload.url);
    } catch {
      setError("网络异常，请稍后重试。");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="s-stack-tight">
      <Button onClick={start} loading={pending}>
        {pending ? "正在跳转…" : label}
      </Button>
      {error ? (
        <p className="s-small" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
