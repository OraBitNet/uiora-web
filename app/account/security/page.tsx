import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AccountShell } from "@/components/site/account-shell";
import { SecurityPanel } from "@/components/site/security-panel";
import { getAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "账户安全",
  description: "绑定或查看两步验证设置。",
  alternates: { canonical: "/account/security" },
};

export default async function AccountSecurityPage({
  searchParams,
}: {
  searchParams: Promise<{ required?: string; next?: string }>;
}) {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login?redirect=/account/security");

  const params = await searchParams;
  // next 只接受站内绝对路径，拒绝协议相对地址。
  const next = params.next?.startsWith("/") && !params.next.startsWith("//") ? params.next : null;

  return (
    <AccountShell>
      <div className="s-page-head">
        <h1 className="s-h1">账户安全</h1>
        <p className="s-lede">管理登录保护；管理端账户必须开启 TOTP。</p>
      </div>
      <SecurityPanel
        enabled={Boolean(session.user.twoFactorEnabled)}
        required={params.required === "1"}
        next={next}
      />
    </AccountShell>
  );
}
