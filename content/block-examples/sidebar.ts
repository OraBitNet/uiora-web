import type { BlockCodeExample } from "./types.ts";

export const sidebarExample: BlockCodeExample = {
  filename: "app/(workspace)/layout.tsx",
  summary: "把工作区侧栏接入应用布局，并让导航回调驱动路由切换。",
  note: "示例使用 WorkspaceSidebar 的工作区导航变体。同一入口还导出 SidebarRail、InboxSidebar 与 DocsSidebar；按产品区域选择变体，并把 sidebar.data.ts 中的工作区、收藏与项目替换为真实数据。",
  usage: `<WorkspaceSidebar onNavigate={handleNavigate} />`,
  code: `"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  WorkspaceSidebar,
  type WorkspaceNavigateTarget,
} from "@/components/uiora/blocks/sidebar/sidebar";

export default function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();

  function handleNavigate(target: WorkspaceNavigateTarget) {
    if (target.id.startsWith("p")) {
      router.push("/projects/" + target.id);
      return;
    }
    router.push("/docs/" + target.id);
  }

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <WorkspaceSidebar onNavigate={handleNavigate} />
      <div className="min-w-0 flex-1">
        <header className="flex h-14 items-center border-b border-neutral-200 bg-white px-6">
          <span className="text-sm font-semibold tracking-tight">Northwind</span>
        </header>
        <main className="px-6 py-8">{children}</main>
      </div>
    </div>
  );
}`,
};
