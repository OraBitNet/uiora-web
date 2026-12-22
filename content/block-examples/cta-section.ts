import type { BlockCodeExample } from "./types.ts";

export const ctaSectionExample: BlockCodeExample = {
  filename: "app/(marketing)/page.tsx",
  summary: "把收尾行动号召接入营销页：主行动指向注册、次行动指向销售，二者都会跳转到你的真实路由。",
  note: "传 href 时渲染为链接；传 onClick 时渲染为按钮并调用它；两者都不传时按钮在原地确认，适合演示。横幅变体在关闭时调用 onDismiss。",
  usage: `<CtaSection
  variant="centered"
  title="Start building in minutes"
  primaryAction={{ label: "Start free trial", href: "/signup" }}
  secondaryAction={{ label: "Talk to sales", href: "/contact" }}
  note="No credit card required"
/>`,
  code: `"use client";

import { CtaSection } from "@/components/uiora/blocks/cta-section/cta-section";

export default function LandingClosing() {
  return (
    <main className="w-full">
      <section className="mx-auto w-full max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">
          Ship interfaces, not boilerplate
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-neutral-600">
          Every component ships with motion, accessibility, and dark mode
          already wired.
        </p>
      </section>

      <CtaSection
        variant="centered"
        title="Start building in minutes"
        description="Invite your team and try every feature free for 14 days."
        primaryAction={{ label: "Start free trial", href: "/signup" }}
        secondaryAction={{ label: "Talk to sales", href: "/contact" }}
        note="No credit card required"
      />

      <CtaSection
        variant="banner"
        title="New: workflows"
        description="Automate handoffs between teams with no code."
        primaryAction={{ label: "See how it works", href: "/blog/workflows" }}
        onDismiss={() => console.log("banner dismissed")}
      />
    </main>
  );
}`,
};
