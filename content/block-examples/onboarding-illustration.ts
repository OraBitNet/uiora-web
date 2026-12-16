import type { BlockCodeExample } from "./types.ts";

export const onboardingIllustrationExample: BlockCodeExample = {
  filename: "app/onboarding/page.tsx",
  summary: "把引导完成或跳过写入账户状态，然后进入产品主界面。",
  note: "onDone 与 onSkip 都需要幂等保存，避免用户重复点击产生多条记录；如果引导完成前还有资料填写，可把这里跳转到 /onboarding/profile。",
  usage: `<OnboardingIllustration
  onDone={() => void saveProgress(false)}
  onSkip={() => void saveProgress(true)}
/>`,
  code: `"use client";

import { useState } from "react";
import { OnboardingIllustration } from "@/components/uiora/blocks/onboarding-illustration/onboarding-illustration";

export default function OnboardingPage() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function saveProgress(skipped: boolean) {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/onboarding", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true, skipped }),
      });
      if (!response.ok) throw new Error("save failed");
      window.location.assign("/dashboard");
    } catch {
      setError("无法保存引导进度，请稍后重试。");
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-12">
      <div className="w-full max-w-2xl space-y-4">
        <OnboardingIllustration
          onDone={() => void saveProgress(false)}
          onSkip={() => void saveProgress(true)}
        />
        {pending ? (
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
