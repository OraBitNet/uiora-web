import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/site/docs-shell";
import { Badge } from "@/components/uiora/badge/badge";
import { componentItems } from "@/content/generated/registry";
import { statusMeta } from "@/content/status";

export const metadata: Metadata = {
  title: "组件",
  description: "uiora 提供的全部 React 组件，源码安装进你的项目。",
  alternates: { canonical: "/components" },
};

export default function ComponentsPage() {
  return (
    <DocsShell>
      <div className="s-page-head">
        <div className="s-page-head-main">
          <h1 className="s-h1">组件</h1>
          <p className="s-lede">
            全部以源码形式安装进你的项目。详情页里有预览、可用的 props，以及什么时候不该用它。
          </p>
          <p className="s-catalog-meta">
            <span className="s-catalog-meta-item">{componentItems.length} 个组件</span>
          </p>
        </div>
      </div>

      <div className="s-catalog-grid">
        {componentItems.map((item) => (
          <Link
            key={item.name}
            href={`/components/${item.name}`}
            className="s-catalog-card"
          >
            <span className="s-catalog-card-head">
              <span className="s-catalog-card-title">
                <span className="s-catalog-card-name">{item.title}</span>
                <Badge
                  size="sm"
                  pill
                  tone={statusMeta(item.status).tone}
                  title={statusMeta(item.status).description}
                >
                  {statusMeta(item.status).label}
                </Badge>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="s-catalog-card-arrow"
                size={14}
                strokeWidth={1.8}
              />
            </span>
            <span className="s-catalog-card-desc">
              {item.descriptionZh ?? item.description}
            </span>
          </Link>
        ))}
      </div>
    </DocsShell>
  );
}
