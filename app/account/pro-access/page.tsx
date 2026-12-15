import type { Metadata } from "next";
import { AccountShell } from "@/components/site/account-shell";
import { TokenManager } from "@/components/site/token-manager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pro 访问",
  description: "创建与撤销 uiora Pro 的 CLI、MCP 访问令牌。",
  alternates: { canonical: "/account/pro-access" },
};

export default function ProAccessPage() {
  return (
    <AccountShell>
      <div className="s-page-head">
        <h1 className="s-h1">Pro 访问</h1>
        <p className="s-lede">
          令牌用于 shadcn CLI 与 MCP 客户端。明文只显示一次，服务端只保存哈希。
        </p>
      </div>

      <section className="s-section">
        <h2 className="s-h3">令牌</h2>
        <TokenManager />
      </section>

      <section className="s-section">
        <h2 className="s-h3">在 components.json 中使用</h2>
        <p className="s-body">
          把令牌写进环境变量 UIORA_PRO_TOKEN，并按下面的配置增加 @uiora-pro registry。
        </p>
        <pre className="s-changelog-command">{`{
  "registries": {
    "@uiora": "https://registry.orabit.net/r/{name}.json",
    "@uiora-pro": {
      "url": "https://registry.orabit.net/r/pro/{name}.json",
      "headers": { "Authorization": "Bearer \${UIORA_PRO_TOKEN}" }
    }
  }
}`}</pre>
      </section>
    </AccountShell>
  );
}
