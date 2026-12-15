import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Alert } from "@/components/uiora/alert/alert";
import { AccountShell } from "@/components/site/account-shell";
import { UpgradeButton } from "@/components/site/upgrade-button";
import { getAuth } from "@/lib/auth";
import { proEntitlementsFor } from "@/lib/entitlements/access";
import { isActive } from "@/lib/entitlements";
import { paymentProvider, priceLabel } from "@/lib/payments";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "账户",
  description: "查看套餐状态、Pro 访问与团队席位。",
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
  const entitlements = await proEntitlementsFor(session.user.id);
  const active = entitlements.find((state) => isActive(state));
  const lifetime = active && active.expiresAt === null;
  const purchaseEnabled = paymentProvider() !== null;

  return (
    <AccountShell>
      <div className="s-page-head">
        <h1 className="s-h1">账户</h1>
        <p className="s-lede">管理套餐、Pro 访问令牌与团队席位。</p>
      </div>

      {params.forbidden === "admin" ? (
        <Alert tone="warning" title="无管理端权限">
          当前账户不是员工账户，无法进入管理端。请使用 owner、admin 或 support 账户登录。
        </Alert>
      ) : null}

      <section className="s-section">
        <h2 className="s-h3">当前套餐</h2>
        <div className="s-metrics">
          <div className="s-metric">
            <p className="s-metric-label">套餐</p>
            <p className="s-metric-value">{active ? "Pro" : "免费"}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">有效期</p>
            <p className="s-metric-value">
              {active ? (lifetime ? "永久" : active.expiresAt?.toLocaleDateString("zh-CN")) : "—"}
            </p>
          </div>
        </div>
        <p className="s-small">
          买断版不显示到期日。退款后 Pro 访问与全部令牌会立即失效。
        </p>
      </section>

      {!active && purchaseEnabled ? (
        <section className="s-section">
          <h2 className="s-h3">升级 Pro</h2>
          <p className="s-body">
            一次性买断，永久可用。支付成功后 Pro 访问权限会自动开通，无需等待人工处理。
          </p>
          <p className="s-small">{priceLabel()}</p>
          <UpgradeButton />
        </section>
      ) : null}

      <section className="s-section">
        <h2 className="s-h3">下一步</h2>
        <p className="s-body">
          在 Pro 访问页创建令牌，把它写进 components.json 的 `@uiora-pro` 配置或 MCP 客户端。
          每个账户最多 3 个有效令牌。
        </p>
      </section>
    </AccountShell>
  );
}
