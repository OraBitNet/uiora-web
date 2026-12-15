import type { Metadata } from "next";
import { AdminUsersClient } from "@/components/site/admin-users-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "用户与授权",
  description: "查看用户、团队与手工发放 Pro 授权。",
  alternates: { canonical: "/admin/users" },
};

export default function AdminUsersPage() {
  return (
    <>
      <div className="s-page-head">
        <h1 className="s-h1">用户与授权</h1>
        <p className="s-lede">
          手工发放与撤销会写入审计表。撤销后该用户全部工具令牌立即失效。
        </p>
      </div>
      <section className="s-section">
        <AdminUsersClient />
      </section>
    </>
  );
}
