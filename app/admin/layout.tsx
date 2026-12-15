import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";
import { STAFF_SESSION_MAX_MS, staffRoleFor } from "@/lib/auth/staff";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "管理端",
  description: "uiora 内部运营台",
};

const NAV = [
  { href: "/admin", label: "概览" },
  { href: "/admin/users", label: "用户与授权" },
  { href: "/admin/ops", label: "观测" },
  { href: "/admin/audit", label: "审计" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login?redirect=/admin");

  // 员工会话有绝对时长上限；过期后回登录页重新认证，而不是在 /admin 与 /login 之间来回跳。
  const age = Date.now() - new Date(session.session.createdAt).getTime();
  if (age > STAFF_SESSION_MAX_MS) redirect("/login?redirect=/admin&expired=1");

  const role = await staffRoleFor(session.user.id);
  // 普通用户访问管理端时给出明确去处，避免回到登录页后再次提交形成死循环。
  if (!role) redirect("/account?forbidden=admin");
  // 员工必须先绑定 TOTP 才能进入管理端；绑定完成后回到管理端。
  if (!session.user.twoFactorEnabled) {
    redirect(`/account/security?required=1&next=${encodeURIComponent("/admin")}`);
  }

  return (
    <div className="s-wrap s-account">
      <aside className="s-account-nav" aria-label="管理端导航">
        <p className="s-small">
          {session.user.email} · {role}
        </p>
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="s-account-link">
            {item.label}
          </Link>
        ))}
      </aside>
      <main id="content" className="s-account-main">
        {children}
      </main>
    </div>
  );
}
