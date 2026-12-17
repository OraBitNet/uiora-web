import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AccountShell } from "@/components/site/account-shell";
import { ProDownloads } from "@/components/site/pro-downloads";
import { getAuth } from "@/lib/auth";
import { proEntitlementsFor } from "@/lib/entitlements/access";
import { isActive } from "@/lib/entitlements";
import { proDownloads } from "@/lib/downloads";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "下载中心",
  description: "按组件获取 uiora Pro 的最新版本、成熟度与接入契约。",
  alternates: { canonical: "/account/downloads" },
};

export default async function DownloadsPage() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  const [items, entitlements] = await Promise.all([
    proDownloads(),
    proEntitlementsFor(session.user.id),
  ]);
  const active = entitlements.some((state) => isActive(state));

  return (
    <AccountShell>
      <div className="s-page-head">
        <h1 className="s-h1">下载中心</h1>
        <p className="s-lede">
          按组件重新获取最新版，并查看成熟度与接入契约。下载会经过 Pro 授权校验，
          并记录到发放日志；令牌只用于本次请求。
        </p>
      </div>

      {active ? (
        <section className="s-section">
          <h2 className="s-h3">可下载组件</h2>
          <ProDownloads items={items} />
        </section>
      ) : (
        <section className="s-section">
          <h2 className="s-h3">需要 Pro 授权</h2>
          <p className="s-body">
            下载中心只对已购买 Pro 的账户开放。购买后可以在这里按组件获取最新版，
            也可以继续使用 CLI 的 `@uiora-pro` registry。
          </p>
          <p className="s-small">
            查看 <Link href="/account">套餐与购买</Link>。
          </p>
        </section>
      )}
    </AccountShell>
  );
}
