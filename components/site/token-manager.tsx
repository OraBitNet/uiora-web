"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";

interface TokenRow {
  id: string;
  name: string;
  prefix: string;
  lastUsedAt: string | null;
  createdAt: string;
}

export function TokenManager() {
  const [tokens, setTokens] = useState<TokenRow[]>([]);
  const [name, setName] = useState("");
  const [created, setCreated] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const load = useCallback(async () => {
    const response = await fetch("/api/account/tokens");
    if (!response.ok) return;
    const data = (await response.json()) as { tokens: TokenRow[] };
    setTokens(data.tokens);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function create() {
    setPending(true);
    setError(null);
    setCreated(null);
    const response = await fetch("/api/account/tokens", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const data = (await response.json()) as { token?: string; error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error ?? "创建失败");
      return;
    }
    setCreated(data.token ?? null);
    setName("");
    await load();
  }

  async function revoke(id: string) {
    await fetch(`/api/account/tokens?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="s-stack">
      <div className="s-row">
        <Input
          label="令牌名称"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="例如 cursor-laptop"
        />
        <Button onClick={create} loading={pending}>
          创建令牌
        </Button>
      </div>

      {error ? <p className="s-small">{error}</p> : null}
      {created ? (
        <div className="s-metric">
          <p className="s-metric-label">新令牌，只显示一次</p>
          <code className="s-metric-value">{created}</code>
        </div>
      ) : null}

      {tokens.length === 0 ? (
        <p className="s-body">还没有有效令牌。</p>
      ) : (
        <div className="s-table-wrap">
          <table className="s-table">
            <thead>
              <tr>
                <th scope="col">名称</th>
                <th scope="col">前缀</th>
                <th scope="col">最后使用</th>
                <th scope="col">操作</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token) => (
                <tr key={token.id}>
                  <td>{token.name}</td>
                  <td>
                    <code>{token.prefix}…</code>
                  </td>
                  <td>{token.lastUsedAt ? new Date(token.lastUsedAt).toLocaleString("zh-CN") : "从未"}</td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => revoke(token.id)}>
                      撤销
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
