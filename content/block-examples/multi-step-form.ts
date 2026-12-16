import type { BlockCodeExample } from "./types.ts";

export const multiStepFormExample: BlockCodeExample = {
  filename: "app/onboarding/profile/page.tsx",
  summary: "用受控输入组合资料填写步骤，最后一步提交到你的资料接口。",
  note: "FormStep 的 content 是 ReactNode，因此输入框由页面自己受控；MultiStepForm 会在每次继续时调用原生表单校验。onComplete 没有异步返回，需要在页面里自行处理保存中与失败状态。",
  usage: `<MultiStepForm
  steps={steps}
  onComplete={() => void saveProfile()}
  completeLabel="完成设置"
/>`,
  code: `"use client";

import { useState } from "react";
import { MultiStepForm } from "@/components/uiora/blocks/multi-step-form/multi-step-form";
import type { FormStep } from "@/components/uiora/blocks/multi-step-form/multi-step-form";

export default function ProfileSetupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState("1-10");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function saveProfile() {
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/auth/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, company, teamSize }),
      });
      if (!response.ok) throw new Error("save failed");
      window.location.assign("/dashboard");
    } catch {
      setError("保存失败，请稍后重试。");
      setSaving(false);
    }
  }

  const steps: FormStep[] = [
    {
      id: "name",
      title: "你的名字",
      description: "这会显示在团队协作与通知里。",
      content: (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm">
            名
            <input
              required
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              className="h-10 rounded-md border px-3"
            />
          </label>
          <label className="grid gap-2 text-sm">
            姓
            <input
              required
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              className="h-10 rounded-md border px-3"
            />
          </label>
        </div>
      ),
    },
    {
      id: "team",
      title: "你的团队",
      description: "用于生成默认工作区。",
      content: (
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm">
            公司 / 团队
            <input
              required
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              className="h-10 rounded-md border px-3"
            />
          </label>
          <label className="grid gap-2 text-sm">
            团队规模
            <select
              value={teamSize}
              onChange={(event) => setTeamSize(event.target.value)}
              className="h-10 rounded-md border px-3"
            >
              <option value="1-10">1–10 人</option>
              <option value="11-50">11–50 人</option>
              <option value="51-200">51–200 人</option>
              <option value="200+">200 人以上</option>
            </select>
          </label>
        </div>
      ),
    },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-12">
      <div className="w-full max-w-xl space-y-4">
        <MultiStepForm
          steps={steps}
          onComplete={() => void saveProfile()}
          completeLabel="完成设置"
        />
        {saving ? (
          <p role="status" className="text-center text-sm text-neutral-500">
            正在保存…
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="text-center text-sm text-red-600">
            {error}
          </p>
        ) : null}
      </div>
    </main>
  );
}`,
};
