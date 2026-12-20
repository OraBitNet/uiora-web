import type { BlockCodeExample } from "./types.ts";

export const commandPaletteExample: BlockCodeExample = {
  filename: "app/commands/page.tsx",
  summary: "接入应用级命令面板，用同一份命令清单驱动搜索、分组与快捷键。",
  note: "示例命令保存在页面级常量中，选中后只更新结果面板。接入时把 items 换成你的路由与动作注册表，在 onSelect 里执行导航或打开对话框，并由外层布局决定面板的显示与关闭。",
  usage: `<CommandPalette items={commands} onSelect={handleSelect} />`,
  code: `"use client";

import { useState } from "react";
import {
  CommandPalette,
  type CommandItem,
} from "@/components/uiora/blocks/command-palette/command-palette";

const commands: CommandItem[] = [
  { id: "new-project", label: "New project", group: "Create", shortcut: "N" },
  { id: "new-document", label: "New document", group: "Create", shortcut: "⇧ N" },
  { id: "invite-teammate", label: "Invite teammate", group: "Create" },
  { id: "edit-project", label: "Edit project", group: "Project", shortcut: "E" },
  { id: "duplicate-project", label: "Duplicate project", group: "Project", shortcut: "D" },
  { id: "share-project", label: "Share project", group: "Project", shortcut: "S" },
  { id: "copy-share-link", label: "Copy share link", group: "Project", shortcut: "⇧ C" },
];

export default function CommandsPage() {
  const [lastAction, setLastAction] = useState("Nothing selected yet");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-12">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Commands</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Press Cmd or Ctrl plus K to jump back into the search field.
        </p>
      </header>

      <CommandPalette
        items={commands}
        onSelect={(item) => setLastAction("Selected: " + item.label)}
      />

      <p className="text-sm text-neutral-500" role="status">
        {lastAction}
      </p>
    </main>
  );
}`,
};
