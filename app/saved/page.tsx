import type { Metadata } from "next";
import { DocsShell } from "@/components/site/docs-shell";
import { SavedList } from "@/components/site/saved-list";

export const metadata: Metadata = {
  title: "收藏",
  description: "你在 uiora 文档站收藏的组件。",
  alternates: { canonical: "/saved" },
};

export default function SavedPage() {
  return (
    <DocsShell>
      <div className="s-page-head">
        <h1 className="s-h1">收藏</h1>
        <p className="s-lede">收藏的组件会保存在当前浏览器，方便下次直接回到这里。</p>
      </div>
      <SavedList />
    </DocsShell>
  );
}
