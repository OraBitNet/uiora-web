import type { BlockCodeExample } from "./types.ts";

export const settingsCommandExample: BlockCodeExample = {
  filename: "app/settings/workspace/page.tsx",
  summary: "从服务端加载设置结构、已保存的值与推荐项，并通过 onSave 只提交变更。",
  note: "sections 与 settings 是页面的唯一结构来源，搜索、分区导航和每一行都从这里读取。onSave 返回的 Promise 未完成时保存栏保持打开；reject 会显示 Retry。",
  usage: `<SettingsCommand
  sections={sections}
  settings={settings}
  defaultValues={values}
  suggested={suggested}
  onSave={save}
/>`,
  code: `"use client";

import { useEffect, useState } from "react";
import { SettingsCommand } from "@/components/uiora/blocks/settings-command/settings-command";
import type {
  SettingDefinition,
  SettingsSection,
} from "@/components/uiora/blocks/settings-command/settings-command.data";

interface SettingsPayload {
  sections: SettingsSection[];
  settings: SettingDefinition[];
  values: Record<string, string | boolean>;
  suggested: string[];
}

export default function WorkspaceSettingsPage() {
  const [payload, setPayload] = useState<SettingsPayload | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/workspace/settings", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("load failed");
        return response.json() as Promise<SettingsPayload>;
      })
      .then(setPayload)
      .catch(() => {
        if (!controller.signal.aborted) setError("Couldn't load settings.");
      });
    return () => controller.abort();
  }, []);

  async function save(
    values: Record<string, string | boolean>,
    changedIds: string[],
  ) {
    const changed = Object.fromEntries(
      changedIds.map((id) => [id, values[id]]),
    );
    const response = await fetch("/api/workspace/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changed),
    });
    if (!response.ok) throw new Error("save failed");
  }

  if (error) {
    return (
      <p role="alert" className="p-6 text-sm text-red-600">
        {error}
      </p>
    );
  }

  if (!payload) {
    return (
      <p role="status" className="p-6 text-sm text-neutral-500">
        Loading settings…
      </p>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <SettingsCommand
        sections={payload.sections}
        settings={payload.settings}
        defaultValues={payload.values}
        suggested={payload.suggested}
        onSave={save}
      />
    </main>
  );
}`,
};
