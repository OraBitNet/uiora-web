import type { BlockCodeExample } from "./types.ts";

export const onboardingSurveyExample: BlockCodeExample = {
  filename: "app/onboarding/page.tsx",
  summary: "注册后收集角色、团队规模与首个目标，再按回答生成个性化清单。",
  note: "personalize 在最后一题作答后开始执行，最后一项清单会等待它完成；reject 会显示 Try again，切换题目或卸载会 abort。onAnswer 建议立即写入分析或草稿，onComplete 负责跳转到产品主界面。",
  usage: `<OnboardingSurvey
  questions={questions}
  onAnswer={(id, value) => track("onboarding_answer", { id, value })}
  personalize={personalize}
  onComplete={() => router.push("/inbox")}
/>`,
  code: `"use client";

import { useRouter } from "next/navigation";
import { OnboardingSurvey } from "@/components/uiora/blocks/onboarding-survey/onboarding-survey";
import type { OnboardingSurveyQuestion } from "@/components/uiora/blocks/onboarding-survey/onboarding-survey.data";

const questions: OnboardingSurveyQuestion[] = [
  {
    id: "role",
    title: "What's your role?",
    description: "We'll set up views and defaults for how you work.",
    label: "Role",
    options: [
      { value: "engineering", label: "Engineering", icon: "code" },
      { value: "design", label: "Design", icon: "pen" },
      { value: "product", label: "Product", icon: "map" },
      { value: "marketing", label: "Marketing", icon: "megaphone" },
    ],
  },
  {
    id: "team",
    title: "How big is your team?",
    label: "Team size",
    options: [
      { value: "solo", label: "Just me", icon: "user" },
      { value: "small", label: "2–10 people", icon: "users" },
      { value: "growing", label: "11–50 people", icon: "building" },
      { value: "large", label: "51+ people", icon: "landmark" },
    ],
  },
];

export default function OnboardingPage() {
  const router = useRouter();

  async function personalize(
    answers: Record<string, string>,
    signal: AbortSignal,
  ) {
    const response = await fetch("/api/workspace/personalize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
      signal,
    });
    if (!response.ok) throw new Error("Couldn't prepare your workspace.");
  }

  async function complete(answers: Record<string, string>) {
    await fetch("/api/workspace/onboarding", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true, answers }),
    });
    router.push("/inbox");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-neutral-50 px-4 py-10">
      <OnboardingSurvey
        questions={questions}
        setupSteps={["Creating your first view", "Saving your defaults", "Preparing your workspace"]}
        personalize={personalize}
        onComplete={complete}
      />
    </main>
  );
}`,
};
