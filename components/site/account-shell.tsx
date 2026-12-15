import type { ReactNode } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";

const NAV = [
  { href: "/account", label: "套餐" },
  { href: "/account/billing", label: "账单与收据" },
  { href: "/account/pro-access", label: "Pro 访问" },
  { href: "/account/downloads", label: "下载中心" },
  { href: "/account/team", label: "团队" },
  { href: "/account/security", label: "账户安全" },
];

export async function AccountShell({ children }: { children: ReactNode }) {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  return (
    <div className="s-wrap s-account">
      <aside className="s-account-nav" aria-label="账户导航">
        <p className="s-small">{session.user.email}</p>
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
