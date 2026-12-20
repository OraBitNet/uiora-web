import type { BlockCodeExample } from "./types.ts";

export const notificationCenterExample: BlockCodeExample = {
  filename: "app/(workspace)/layout.tsx",
  summary: "在工作区顶栏接入铃铛通知中心，并把已读与忽略同步到后端。",
  note: "示例通知保存在页面状态中，读与忽略只更新本地列表。接入时把初始数据换成服务端通知，在 onReadChange 与 onDismiss 里调用你的通知 API，并在失败时回滚本地状态。",
  usage: `<NotificationCenter notifications={notifications} />`,
  code: `"use client";

import { useState } from "react";
import {
  NotificationCenter,
  type NotificationItem,
} from "@/components/uiora/blocks/notification-center/notification-center";

const initialNotifications: NotificationItem[] = [
  {
    id: "review",
    title: "Review requested",
    description: "Emma shared the final interaction pass for your review.",
    time: "2m",
    read: false,
    actor: { name: "Emma Collins", photo: "" },
  },
  {
    id: "handoff",
    title: "Handoff ready",
    description: "Marcus prepared the component notes for the team.",
    time: "18m",
    read: false,
    actor: { name: "Marcus Johnson", photo: "" },
  },
  {
    id: "build",
    title: "Build published",
    description: "The latest preview is ready to share.",
    time: "1h",
    read: true,
    tone: "success",
  },
];

export default function WorkspaceLayout() {
  const [notifications, setNotifications] = useState(initialNotifications);

  function markRead(item: NotificationItem, read: boolean) {
    setNotifications((current) =>
      current.map((entry) => (entry.id === item.id ? { ...entry, read } : entry)),
    );
  }

  function dismiss(item: NotificationItem) {
    setNotifications((current) => current.filter((entry) => entry.id !== item.id));
  }

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50">
      <header className="flex h-14 items-center justify-between border-b border-neutral-200 bg-white px-6">
        <span className="text-sm font-semibold tracking-tight">Northwind</span>
        <NotificationCenter
          notifications={notifications}
          onReadChange={markRead}
          onDismiss={dismiss}
        />
      </header>
      <main className="flex-1 px-6 py-10">
        <h1 className="text-2xl font-semibold tracking-tight">Home</h1>
      </main>
    </div>
  );
}`,
};
