import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";
import { TeamPageClient } from "@/components/site/team-page-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "团队",
  description: "管理团队席位、成员与邀请。",
  alternates: { canonical: "/account/team" },
};

export default async function TeamPage() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  return (
    <div className="s-wrap">
      <div className="s-page-head">
        <h1 className="s-h1">团队</h1>
        <p className="s-lede">
          团队用于协作管理站点账户。每个团队固定 10 个席位，可邀请成员并分配角色。
        </p>
      </div>

      <section className="s-section">
        <TeamPageClient />
      </section>
    </div>
  );
}
