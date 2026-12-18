import type { Metadata } from "next";
import { LibraryCatalog } from "@/components/site/library-catalog";

export const metadata: Metadata = {
  title: "整屏",
  description: "由多个区块组成的完整页面。",
  alternates: { canonical: "/screens" },
};

export default function ScreensPage() {
  return (
    <LibraryCatalog
      kind="screen"
      title="整屏"
      lede="由多个区块组成的完整页面，一次安装整页结构与初始数据。"
    />
  );
}
