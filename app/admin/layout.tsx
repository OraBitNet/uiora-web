import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { sessionStaff } from "@/lib/auth/staff";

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
  const staff = await sessionStaff(await headers());
  if (!staff) redirect("/login?redirect=/admin");
  // 员工必须先绑定 TOTP 才能进入管理端；绑定页在账户安全里。
  if (!staff.user.twoFactorEnabled) redirect("/account/security?required=1");

  return (
    <div className="s-wrap s-account">
      <aside className="s-account-nav" aria-label="管理端导航">
        <p className="s-small">
          {staff.user.email} · {staff.role}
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
