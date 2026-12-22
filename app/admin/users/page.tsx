import type { Metadata } from "next";
import { AdminUsersClient } from "@/components/site/admin-users-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "用户",
  description: "查看用户与团队归属。",
  alternates: { canonical: "/admin/users" },
};

export default function AdminUsersPage() {
  return (
    <>
      <div className="s-page-head">
        <h1 className="s-h1">用户</h1>
        <p className="s-lede">查看注册用户、内部角色与团队归属。</p>
      </div>
      <section className="s-section">
        <AdminUsersClient />
      </section>
    </>
  );
}
