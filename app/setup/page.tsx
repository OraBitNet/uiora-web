import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { envDatabaseUrl, isInstalled } from "@/lib/config";
import { describeDatabaseUrl } from "@/lib/setup";
import { SetupWizard } from "@/components/site/setup-wizard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "安装",
  description: "首次安装向导：检测数据库、初始化表结构、创建管理员。",
  alternates: { canonical: "/setup" },
  robots: { index: false, follow: false },
};

export default function SetupPage() {
  if (isInstalled()) notFound();

  const envUrl = envDatabaseUrl();
  const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";

  return (
    <div className="s-wrap s-setup-page">
      <div className="s-page-head">
        <h1 className="s-h1">安装 uiora</h1>
        <p className="s-lede">
          数据库连接优先读取环境变量，网页端只检测连通性；随后初始化表结构并创建管理员。
        </p>
      </div>

      <section className="s-section">
        <SetupWizard
          databaseFromEnv={Boolean(envUrl)}
          databaseSummary={envUrl ? describeDatabaseUrl(envUrl) : null}
          defaultSiteUrl={envSiteUrl}
          secretFromEnv={Boolean(process.env.BETTER_AUTH_SECRET?.trim())}
        />
      </section>
    </div>
  );
}
