import type { BlockCodeExample } from "./types.ts";

export const pageHeaderExample: BlockCodeExample = {
  filename: "app/projects/[slug]/page.tsx",
  summary: "把项目页头放进项目详情页，滚动时自动折叠为紧凑栏。",
  note: "页头的面包屑、成员、进度、标签与概览内容来自 page-header.data.ts；接入时替换为项目接口返回值，并把 Follow、Share 与 New issue 接到真实的成员、分享与创建流程。",
  usage: `<PageHeader />`,
  code: `import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/uiora/blocks/page-header/page-header";

export const metadata = {
  title: "Checkout redesign",
};

export default function ProjectPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10">
        <Link
          href="/projects"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to projects
        </Link>

        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <PageHeader />
        </div>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="text-base font-semibold tracking-tight">
            About this project
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
            The header above stays in sync with the selected project tab. Scroll
            the inner panel to see the description, members and progress fold
            into a compact bar while the actions remain available.
          </p>
        </section>
      </div>
    </main>
  );
}`,
};
