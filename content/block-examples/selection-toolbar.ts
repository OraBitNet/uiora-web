import type { BlockCodeExample } from "./types.ts";

export const selectionToolbarExample: BlockCodeExample = {
  filename: "app/projects/page.tsx",
  summary: "为可多选的项目列表接入悬浮批量操作条，并让选择状态与工具条同步。",
  note: "示例用本地 Set 记录选中项，批量归档与删除只更新列表。接入时把 actions 换成你的批量 API，在 onClear 中重置选择，并在操作完成后刷新服务端数据。",
  usage: `<SelectionToolbar count={selected.size} actions={actions} onClear={clear} noun="project" />`,
  code: `"use client";

import { useState } from "react";
import { Archive, Trash2 } from "lucide-react";
import {
  SelectionToolbar,
  type SelectionAction,
} from "@/components/uiora/blocks/selection-toolbar/selection-toolbar";

type Project = {
  id: string;
  name: string;
  meta: string;
};

const initialProjects: Project[] = [
  { id: "atlas", name: "Atlas redesign", meta: "Updated 2 hours ago" },
  { id: "spring", name: "Spring launch site", meta: "Updated yesterday" },
  { id: "billing", name: "Billing migration", meta: "Updated 3 days ago" },
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const actions: SelectionAction[] = [
    {
      label: "Archive",
      icon: <Archive aria-hidden="true" size={14} />,
      onClick: () => {
        setProjects((current) => current.filter((project) => !selected.has(project.id)));
        setSelected(new Set());
      },
    },
    {
      label: "Delete",
      icon: <Trash2 aria-hidden="true" size={14} />,
      destructive: true,
      onClick: () => {
        setProjects((current) => current.filter((project) => !selected.has(project.id)));
        setSelected(new Set());
      },
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Select one or more projects to reveal the bulk action bar.
        </p>
      </header>

      <ul className="flex flex-col gap-2">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4"
          >
            <input
              type="checkbox"
              checked={selected.has(project.id)}
              onChange={() => toggle(project.id)}
              aria-label={"Select " + project.name}
            />
            <span className="flex flex-col">
              <span className="text-sm font-medium">{project.name}</span>
              <span className="text-xs text-neutral-500">{project.meta}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="fixed inset-x-0 bottom-6 mx-auto w-[min(680px,calc(100%-32px))]">
        <SelectionToolbar
          count={selected.size}
          actions={actions}
          onClear={() => setSelected(new Set())}
          noun="project"
        />
      </div>
    </main>
  );
}`,
};
