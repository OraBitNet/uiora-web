import type { BlockCodeExample } from "./types.ts";

export const emptyStatesExample: BlockCodeExample = {
  filename: "app/states/page.tsx",
  summary: "在一个页面里展示搜索无结果、离线、收件箱清零与页面不存在四种空状态。",
  note: "四个场景的标题、说明、操作与插画路径来自 empty-states.data.ts。接入时把每个场景的主操作绑定到真实行为，例如清空筛选、重新请求、检查邮件或打开站内搜索。",
  usage: `<EmptyStates />`,
  code: `import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EmptyStates } from "@/components/uiora/blocks/empty-states/empty-states";

export const metadata = {
  title: "Empty states",
};

export default function StatesPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-3">
        <Link
          href="/components"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to components
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Empty states</h1>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-neutral-500">
            Pick a scene from the tab strip. The illustration morphs between
            states while the copy and primary action update in place.
          </p>
        </div>
      </header>

      <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
        <EmptyStates />
      </div>

      <p className="text-xs text-neutral-500">
        Use the arrow keys to move between tabs, or click any tab directly.
      </p>
    </main>
  );
}`,
};
