"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/uiora/button/button";

interface EntitlementRow {
  id: string;
  scope: string;
  source: string;
  expiresAt: string | null;
  revokedAt: string | null;
  createdAt: string;
}

interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  staffRole: string | null;
  createdAt: string;
  entitlements: EntitlementRow[];
  membership: { organizationName: string; role: string } | null;
}

export function AdminUsersClient() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<string | null>(null);

  const load = useCallback(async () => {
    const response = await fetch("/api/admin/users");
    if (!response.ok) return;
    const data = (await response.json()) as { users: AdminUser[] };
    setUsers(data.users);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function grant(userId: string) {
    setPending(userId);
    setError(null);
    const response = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ userId, note: "manual grant from admin" }),
    });
    const body = (await response.json()) as { error?: string };
    setPending(null);
    if (!response.ok) return setError(body.error ?? "发放失败");
    await load();
  }

  async function revoke(id: string) {
    setPending(id);
    setError(null);
    const response = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const body = (await response.json()) as { error?: string };
    setPending(null);
    if (!response.ok) return setError(body.error ?? "撤销失败");
    await load();
  }

  if (users.length === 0) return <p className="s-body">正在加载用户…</p>;

  return (
    <div className="s-stack">
      {error ? <p className="s-small">{error}</p> : null}
      <div className="s-table-wrap">
        <table className="s-table">
          <thead>
            <tr>
              <th scope="col">用户</th>
              <th scope="col">内部角色</th>
              <th scope="col">团队</th>
              <th scope="col">授权</th>
              <th scope="col">操作</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const active = user.entitlements.filter((row) => !row.revokedAt);
              return (
                <tr key={user.id}>
                  <td>
                    {user.name ?? user.email}
                    <div className="s-small">{user.email}</div>
                  </td>
                  <td>{user.staffRole ?? "—"}</td>
                  <td>{user.membership ? `${user.membership.organizationName}（${user.membership.role}）` : "—"}</td>
                  <td>
                    {active.length === 0 ? "无" : `${active.length} 个有效`}
                    {user.entitlements.map((row) => (
                      <div className="s-small" key={row.id}>
                        {row.source} · {row.revokedAt ? "已撤销" : row.expiresAt ? "订阅" : "永久"}
                        {!row.revokedAt ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            loading={pending === row.id}
                            onClick={() => revoke(row.id)}
                          >
                            撤销
                          </Button>
                        ) : null}
                      </div>
                    ))}
                  </td>
                  <td>
                    <Button
                      size="sm"
                      loading={pending === user.id}
                      onClick={() => grant(user.id)}
                    >
                      发放 Pro
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
