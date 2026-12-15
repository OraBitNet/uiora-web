import type { Metadata } from "next";
import { LibraryCatalog } from "@/components/site/library-catalog";

export const metadata: Metadata = {
  title: "区块",
  description: "由多个组件组成的完整页面区块。",
  alternates: { canonical: "/blocks" },
};

export default function BlocksPage() {
  return (
    <LibraryCatalog
      kind="block"
      title="区块"
      lede="由多个组件组成的完整页面区块，安装后可以直接放入产品页面。"
    />
  );
}
