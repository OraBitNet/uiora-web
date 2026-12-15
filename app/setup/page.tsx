import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isInstalled } from "@/lib/config";
import { SetupWizard } from "@/components/site/setup-wizard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "安装",
  description: "首次安装向导：连接数据库、初始化表结构、创建管理员。",
  alternates: { canonical: "/setup" },
  robots: { index: false, follow: false },
};

export default function SetupPage() {
  if (isInstalled()) notFound();

  return (
    <div className="s-wrap s-setup-page">
      <div className="s-page-head">
        <h1 className="s-h1">安装 uiora</h1>
        <p className="s-lede">
          三步完成：连接数据库、初始化表结构、创建管理员。全部在本页完成，不需要登录服务器执行命令。
        </p>
      </div>

      <section className="s-section">
        <SetupWizard />
      </section>
    </div>
  );
}
