import type { BlockCodeExample } from "./types.ts";

export const searchResultsExample: BlockCodeExample = {
  filename: "app/search/page.tsx",
  summary: "接入工作区搜索页，把查询、排序与打开结果连接到真实搜索服务。",
  note: "示例沿用区块自带的演示结果，用来展示查询与打开回调。接入时通过 results 传入搜索服务返回的 SearchResult 联合类型，并使用 onSearch 记录查询、onOpen 执行路由跳转或预览打开。",
  usage: `<SearchResults onSearch={handleSearch} onOpen={handleOpen} />`,
  code: `"use client";

import { useRouter } from "next/navigation";
import { SearchResults } from "@/components/uiora/blocks/search-results/search-results";
import type { SearchResult } from "@/components/uiora/blocks/search-results/search-results.data";

export default function SearchPage() {
  const router = useRouter();

  function handleSearch(query: string) {
    const params = new URLSearchParams(window.location.search);
    if (query) params.set("q", query);
    else params.delete("q");
    router.replace("/search?" + params.toString());
  }

  function handleOpen(result: SearchResult) {
    if (result.kind === "doc") {
      router.push("/docs/" + result.id);
      return;
    }
    if (result.kind === "person") {
      router.push("/people/" + result.id);
      return;
    }
    router.push("/files/" + result.id);
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1180px] flex-col gap-6 px-4 py-8 sm:px-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Search</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Find docs, people, and files across every team in one place.
        </p>
      </header>

      <SearchResults onSearch={handleSearch} onOpen={handleOpen} />
    </main>
  );
}`,
};
