import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/site/docs-shell";
import { Badge } from "@/components/uiora/badge/badge";
import { componentItems } from "@/content/generated/registry";
import { statusMeta } from "@/content/status";

export const metadata: Metadata = {
  title: "组件",
  description: "uiora 提供的组件，按用途分组。",
  alternates: { canonical: "/components" },
};

const CATEGORIES = ["基础", "文本输入", "编辑", "选择", "选择器", "滑块", "开关", "按钮", "手势", "菜单", "导航", "应用外壳", "展开", "卡片", "表格", "活动", "媒体", "浮层", "消息", "进度", "图表", "头像", "文本效果"] as const;

export default function ComponentsPage() {
  const groups = CATEGORIES.map((category) => ({
    category,
    items: componentItems.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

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
            <span aria-hidden="true" className="s-catalog-meta-rule" />
            <span className="s-catalog-meta-item">{groups.length} 个分类</span>
          </p>
        </div>
      </div>

      <nav aria-label="分类跳转" className="s-catalog-jump">
        {groups.map((group) => (
          <a key={group.category} href={`#category-${group.category}`}>
            {group.category}
            <span className="s-catalog-jump-count">{group.items.length}</span>
          </a>
        ))}
      </nav>

      {groups.map((group) => (
        <section
          key={group.category}
          id={`category-${group.category}`}
          className="s-doc-section s-catalog-section"
          aria-labelledby={`category-${group.category}-title`}
        >
          <div className="s-catalog-head">
            <h2 id={`category-${group.category}-title`} className="s-h3">
              {group.category}
            </h2>
            <Badge size="sm" pill>
              {group.items.length} 个组件
            </Badge>
          </div>
          <div className="s-catalog-grid">
            {group.items.map((item) => (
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
        </section>
      ))}
    </DocsShell>
  );
}
