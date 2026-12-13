"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";

interface MemberRow {
  id: string;
  userId: string;
  role: string;
  email: string;
  name: string | null;
}

interface InviteRow {
  id: string;
  email: string;
  role: string;
  expiresAt: string;
}

interface TeamData {
  membership: { organizationId: string; organizationName: string; role: string; seatLimit: number } | null;
  members: MemberRow[];
  invitations: InviteRow[];
  usage: { members: number; pendingInvites: number } | null;
}

const ROLE_LABEL: Record<string, string> = {
  owner: "所有者",
  admin: "管理员",
  support: "支持",
};

export function TeamManager({ inviteToken }: { inviteToken?: string }) {
  const [data, setData] = useState<TeamData | null>(null);
  const [teamName, setTeamName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("support");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [acceptState, setAcceptState] = useState<"idle" | "done">("idle");

  const load = useCallback(async () => {
    const response = await fetch("/api/account/team");
    if (!response.ok) return;
    setData((await response.json()) as TeamData);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function createTeam() {
    setPending(true);
    setError(null);
    const response = await fetch("/api/account/team", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: teamName }),
    });
    const body = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) return setError(body.error ?? "创建失败");
    setTeamName("");
    await load();
  }

  async function invite() {
    setPending(true);
    setError(null);
    setMessage(null);
    const response = await fetch("/api/account/team/invitations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, role }),
    });
    const body = (await response.json()) as { error?: string; acceptUrl?: string };
    setPending(false);
    if (!response.ok) return setError(body.error ?? "邀请失败");
    setMessage(`邀请已创建：${body.acceptUrl}`);
    setEmail("");
    await load();
  }

  async function removeMember(id: string) {
    await fetch(`/api/account/team/members?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
  }

  async function revokeInvite(id: string) {
    await fetch(`/api/account/team/invitations?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
  }

  async function acceptInvite() {
    if (!inviteToken) return;
    setPending(true);
    setError(null);
    const response = await fetch("/api/account/team/accept", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: inviteToken }),
    });
    const body = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) return setError(body.error ?? "接受邀请失败");
    setAcceptState("done");
    await load();
  }

  if (!data) return <p className="s-body">正在加载团队信息…</p>;

  if (!data.membership) {
    return (
      <div className="s-stack">
        {inviteToken ? (
          <div className="s-metric">
            <p className="s-metric-label">你收到一个团队邀请</p>
            <Button onClick={acceptInvite} loading={pending}>
              接受邀请
            </Button>
            {acceptState === "done" ? <p className="s-small">已加入团队。</p> : null}
          </div>
        ) : null}

        <p className="s-body">
          创建团队会把你的 Pro 订单转成团队授权，席位上限来自订单。创建后成员通过组织获得 Pro。
        </p>
        <div className="s-row">
          <Input
            label="团队名称"
            value={teamName}
            onChange={(event) => setTeamName(event.target.value)}
          />
          <Button onClick={createTeam} loading={pending}>
            创建团队
          </Button>
        </div>
        {error ? <p className="s-small">{error}</p> : null}
      </div>
    );
  }

  const usage = data.usage ?? { members: 0, pendingInvites: 0 };
  const canManage = data.membership.role === "owner" || data.membership.role === "admin";

  return (
    <div className="s-stack">
      <div className="s-metrics">
        <div className="s-metric">
          <p className="s-metric-label">团队</p>
          <p className="s-metric-value">{data.membership.organizationName}</p>
        </div>
        <div className="s-metric">
          <p className="s-metric-label">席位</p>
          <p className="s-metric-value">
            {usage.members} / {data.membership.seatLimit}
          </p>
        </div>
        <div className="s-metric">
          <p className="s-metric-label">待接受邀请</p>
          <p className="s-metric-value">{usage.pendingInvites}</p>
        </div>
      </div>

      <div className="s-table-wrap">
        <table className="s-table">
          <thead>
            <tr>
              <th scope="col">成员</th>
              <th scope="col">角色</th>
              <th scope="col">操作</th>
            </tr>
          </thead>
          <tbody>
            {data.members.map((member) => (
              <tr key={member.id}>
                <td>{member.name ?? member.email}</td>
                <td>{ROLE_LABEL[member.role] ?? member.role}</td>
                <td>
                  {canManage && member.role !== "owner" ? (
                    <Button variant="danger" size="sm" onClick={() => removeMember(member.id)}>
                      移除
                    </Button>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {canManage ? (
        <div className="s-stack">
          <h3 className="s-h3">邀请成员</h3>
          <div className="s-row">
            <Input
              label="邮箱"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <label className="s-stack">
              <span className="s-small">角色</span>
              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="s-select"
              >
                <option value="support">支持</option>
                <option value="admin">管理员</option>
              </select>
            </label>
            <Button onClick={invite} loading={pending}>
              发送邀请
            </Button>
          </div>
          {message ? <p className="s-small">{message}</p> : null}
          {error ? <p className="s-small">{error}</p> : null}
        </div>
      ) : null}

      {data.invitations.length > 0 ? (
        <div className="s-table-wrap">
          <table className="s-table">
            <thead>
              <tr>
                <th scope="col">待接受邮箱</th>
                <th scope="col">角色</th>
                <th scope="col">过期时间</th>
                <th scope="col">操作</th>
              </tr>
            </thead>
            <tbody>
              {data.invitations.map((invite) => (
                <tr key={invite.id}>
                  <td>{invite.email}</td>
                  <td>{ROLE_LABEL[invite.role] ?? invite.role}</td>
                  <td>{new Date(invite.expiresAt).toLocaleDateString("zh-CN")}</td>
                  <td>
                    {canManage ? (
                      <Button variant="ghost" size="sm" onClick={() => revokeInvite(invite.id)}>
                        撤销
                      </Button>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
