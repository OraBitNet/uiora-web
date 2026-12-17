import type { BlockCodeExample } from "./types.ts";

export const notificationPreferencesExample: BlockCodeExample = {
  filename: "app/settings/notifications/page.tsx",
  summary: "接入通知路由矩阵，保存默认路由、静音事件与项目覆盖。",
  note: "onChange 在变更停止约 380ms 后调用一次，返回 Promise 期间状态显示 Saving；resolve 后变更格显示已保存勾选，reject 显示 Couldn't save 与 Retry。分类、通道与预览文案来自 notification-preferences.data.ts，接入时替换为你的事件目录。",
  usage: `<NotificationPreferences
  title="Notifications"
  onChange={saveRouting}
/>`,
  code: `"use client";

import { NotificationPreferences } from "@/components/uiora/blocks/notification-preferences/notification-preferences";
import type {
  Overrides,
  Routing,
} from "@/components/uiora/blocks/notification-preferences/notification-preferences.data";

interface RoutingState {
  routing: Routing;
  muted: string[];
  overrides: Overrides;
}

export default function NotificationSettingsPage() {
  async function saveRouting(state: RoutingState) {
    const response = await fetch("/api/notification-routing", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
    });
    if (!response.ok) throw new Error("save failed");
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          Notification preferences
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Choose where each event reaches you. Changes save as you go.
        </p>
      </header>
      <NotificationPreferences
        title="Notifications"
        description="Choose where each event reaches you. Changes save as you go."
        onChange={saveRouting}
      />
    </main>
  );
}`,
};
