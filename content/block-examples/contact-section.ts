import type { BlockCodeExample } from "./types.ts";

export const contactSectionExample: BlockCodeExample = {
  filename: "app/contact/page.tsx",
  summary: "接入联系页的表单与办公室两个布局：表单校验后调用后端，成功则变形成确认态。",
  note: "onSubmit 收到校验通过的 ContactMessage；拒绝 Promise 会保留表单并在原位显示错误。办公室布局的开放状态取决于浏览器时区，仅用于展示。",
  usage: `<ContactSection
  variant="form"
  title="Talk to our team"
  topics={["Sales", "Support", "Press"]}
  onSubmit={submit}
/>`,
  code: `"use client";

import { ContactSection } from "@/components/uiora/blocks/contact-section/contact-section";
import type { ContactMessage } from "@/components/uiora/blocks/contact-section/contact-section.data";

export default function ContactPage() {
  async function submit(message: ContactMessage) {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
    });
    if (!response.ok) throw new Error("send failed");
  }

  return (
    <main className="w-full">
      <header className="mx-auto w-full max-w-3xl px-6 pt-16">
        <h1 className="text-3xl font-semibold tracking-tight">Contact us</h1>
        <p className="mt-2 text-neutral-600">
          Ask about licensing, report a bug, or say hello.
        </p>
      </header>

      <ContactSection
        variant="form"
        title="Talk to our team"
        description="Ask about licensing, report a bug or suggest a component."
        topics={["Sales", "Support", "Partnerships", "Press"]}
        onSubmit={submit}
      />

      <ContactSection
        variant="offices"
        title="Visit us"
        description="Our offices and their local time."
      />
    </main>
  );
}`,
};
