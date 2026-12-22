import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Alert } from "@/components/uiora/alert/alert";
import { AccountShell } from "@/components/site/account-shell";
import { getAuth } from "@/lib/auth";
import { membershipFor, seatUsage } from "@/lib/team";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "账户",
  description: "查看账户、团队与安全状态。",
  alternates: { canonical: "/account" },
};

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ forbidden?: string }>;
}) {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  const params = await searchParams;
  const membership = await membershipFor(session.user.id).catch(() => null);
  const usage = membership ? await seatUsage(membership.organizationId).catch(() => null) : null;

  return (
    <AccountShell>
      <div className="s-page-head">
        <h1 className="s-h1">账户</h1>
        <p className="s-lede">查看账户信息、团队席位与安全状态。</p>
      </div>

      {params.forbidden === "admin" ? (
        <Alert tone="warning" title="无管理端权限">
          当前账户不是员工账户，无法进入管理端。请使用 owner、admin 或 support 账户登录。
        </Alert>
      ) : null}

      <section className="s-section">
        <h2 className="s-h3">账户概览</h2>
        <div className="s-metrics">
          <div className="s-metric">
            <p className="s-metric-label">邮箱</p>
            <p className="s-metric-value">{session.user.email}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">团队</p>
            <p className="s-metric-value">{membership ? membership.organizationName : "未加入"}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">两步验证</p>
            <p className="s-metric-value">{session.user.twoFactorEnabled ? "已启用" : "未启用"}</p>
          </div>
        </div>
        {membership ? (
          <p className="s-small">
            {membership.role === "owner" ? "所有者" : membership.role === "admin" ? "管理员" : "成员"} ·{" "}
            {usage ? `${usage.members} / ${membership.seatLimit} 席已使用` : `上限 ${membership.seatLimit} 席`}
          </p>
        ) : null}
      </section>

      <section className="s-section">
        <h2 className="s-h3">管理与安全</h2>
        <p className="s-body">
          团队管理邀请、角色与席位；账户安全用于绑定两步验证、查看登录设备与管理密码。
        </p>
        <p className="s-small">
          <Link href="/account/team">团队管理</Link> · <Link href="/account/security">账户安全</Link>
        </p>
      </section>
    </AccountShell>
  );
}
