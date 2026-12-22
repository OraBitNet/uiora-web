"use client";

import { useEffect, useState } from "react";

interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  staffRole: string | null;
  createdAt: string;
  membership: { organizationName: string; role: string } | null;
}

const ROLE_LABEL: Record<string, string> = {
  owner: "所有者",
  admin: "管理员",
  support: "支持",
};

export function AdminUsersClient() {
  const [users, setUsers] = useState<AdminUser[]>([]);

  useEffect(() => {
    void fetch("/api/admin/users")
      .then(async (response) => {
        if (!response.ok) return;
        const data = (await response.json()) as { users: AdminUser[] };
        setUsers(data.users);
      })
      .catch(() => undefined);
  }, []);

  if (users.length === 0) return <p className="s-body">正在加载用户…</p>;

  return (
    <div className="s-table-wrap">
      <table className="s-table">
        <thead>
          <tr>
            <th scope="col">用户</th>
            <th scope="col">内部角色</th>
            <th scope="col">团队</th>
            <th scope="col">注册时间</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                {user.name ?? user.email}
                <div className="s-small">{user.email}</div>
              </td>
              <td>{user.staffRole ?? "—"}</td>
              <td>
                {user.membership
                  ? `${user.membership.organizationName}（${ROLE_LABEL[user.membership.role] ?? user.membership.role}）`
                  : "—"}
              </td>
              <td>{new Date(user.createdAt).toLocaleDateString("zh-CN")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
