"use client";

import {
  AppWindow,
  Blocks,
  BookOpen,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Component,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/uiora/tabs/tabs";
import changelog from "@/content/generated/changelog.json";
import { libraryItems } from "@/content/generated/registry";
import { CommandMenu } from "./command-menu";

const LATEST_CHANGES = changelog.releases[0]?.changes.length ?? 0;

const CATEGORIES = [
  "基础",
  "文本输入",
  "编辑",
  "选择",
  "选择器",
  "滑块",
  "开关",
  "按钮",
  "手势",
  "菜单",
  "导航",
  "展开",
  "卡片",
  "表格",
  "活动",
  "媒体",
  "浮层",
  "消息",
  "进度",
  "图表",
  "头像",
  "文本效果",
] as const;

type DocLink = {
  href: string;
  label: string;
  owns: (pathname: string) => boolean;
};

type LibraryKind = "component" | "block" | "screen" | "special";

const KIND_ORDER: LibraryKind[] = ["component", "block", "screen", "special"];

const KIND_META = {
  component: { label: "组件", icon: Component },
  block: { label: "区块", icon: Blocks },
  screen: { label: "整屏", icon: AppWindow },
  special: { label: "Special 组件", icon: Sparkles },
} as const;

/** 详情页按 kind 落在不同目录：组件 /components，区块 /blocks，整屏 /screens。 */
function itemHref(item: (typeof libraryItems)[number]) {
  if (item.kind === "block") return `/blocks/${item.name}`;
  if (item.kind === "screen") return `/screens/${item.name}`;
  return `/components/${item.name}`;
}

/** Arc 的侧栏先给文档入口，再进组件目录；这里保持同样的阅读顺序。 */
const DOC_LINKS: DocLink[] = [
  {
    href: "/docs/introduction",
    label: "介绍",
    owns: (pathname) => pathname === "/docs/introduction",
  },
  {
    href: "/docs",
    label: "安装",
    owns: (pathname) => pathname === "/docs",
  },
  {
    href: "/docs/theming",
    label: "主题",
    owns: (pathname) => pathname.startsWith("/docs/theming"),
  },
  {
    href: "/docs/motion",
    label: "动效",
    owns: (pathname) => pathname.startsWith("/docs/motion"),
  },
  {
    href: "/docs/accessibility",
    label: "可访问性",
    owns: (pathname) => pathname.startsWith("/docs/accessibility"),
  },
  {
    href: "/docs/ai",
    label: "AI 与 MCP",
    owns: (pathname) => pathname.startsWith("/docs/ai"),
  },
  {
    href: "/changelog",
    label: "更新日志",
    owns: (pathname) => pathname === "/changelog",
  },
];

export function SideNav() {
  const pathname = usePathname() ?? "";
  const sideRef = useRef<HTMLElement>(null);
  const current = pathname.startsWith("/components/")
    ? pathname.slice("/components/".length)
    : pathname.startsWith("/blocks/")
      ? pathname.slice("/blocks/".length)
      : pathname.startsWith("/screens/")
        ? pathname.slice("/screens/".length)
        : null;
  const activeCategory = libraryItems.find(
    (item) => item.name === current,
  )?.category;

  const [openCategories, setOpenCategories] = useState<Set<string>>(
    () => new Set(activeCategory ? [activeCategory] : []),
  );
  const [expanded, setExpanded] = useState(false);
  const [tier, setTier] = useState<"all" | "free" | "pro">("all");
  const [kind, setKind] = useState<LibraryKind>(
    pathname.startsWith("/blocks/") ? "block" : pathname.startsWith("/screens/") ? "screen" : "component",
  );

  const visibleItems = libraryItems.filter(
    (item) => tier === "all" || item.tier === tier,
  );

  // 站内跳转时把新页面的分类自动展开，并把当前项滚进侧栏可视区。
  useEffect(() => {
    if (!activeCategory) return;
    setOpenCategories((previous) => {
      if (previous.has(activeCategory)) return previous;
      const next = new Set(previous);
      next.add(activeCategory);
      return next;
    });
  }, [activeCategory]);

  useEffect(() => {
    if (pathname.startsWith("/blocks")) setKind("block");
    else if (pathname.startsWith("/screens")) setKind("screen");
    else if (pathname.startsWith("/components")) setKind("component");
  }, [pathname]);

  useEffect(() => {
    if (!pathname) return;
    const active = sideRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"]',
    );
    active?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  function toggleCategory(category: string) {
    setOpenCategories((previous) => {
      const next = new Set(previous);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  }

  function renderLibrarySection(value: LibraryKind) {
    const meta = KIND_META[value];
    const Icon = meta.icon;
    const items = visibleItems.filter((item) => item.kind === value);
    const groups = CATEGORIES.map((category) => ({
      category,
      items: items.filter((item) => item.category === category),
    })).filter((group) => group.items.length > 0);

    return (
      <section
        className="s-side-section"
        aria-labelledby={`s-side-${value}-title`}
      >
        <h2 id={`s-side-${value}-title`} className="s-side-section-title">
          <Icon aria-hidden="true" size={14} strokeWidth={1.8} />
          <span>{meta.label}</span>
          <span className="s-side-count">{items.length}</span>
        </h2>
        {groups.length > 0 ? (
          <div className="s-side-groups">
            {groups.map((group) => {
              const open = openCategories.has(group.category);
              return (
                <div key={group.category} className="s-side-group">
                  <button
                    type="button"
                    className="s-side-cat"
                    aria-expanded={open}
                    aria-controls={`s-side-${value}-${group.category}`}
                    onClick={() => toggleCategory(group.category)}
                  >
                    <ChevronRight
                      className="s-side-chevron"
                      aria-hidden="true"
                      size={13}
                      strokeWidth={2}
                    />
                    <span>{group.category}</span>
                    <span className="s-side-count">{group.items.length}</span>
                  </button>
                  <ul
                    id={`s-side-${value}-${group.category}`}
                    className="s-side-links"
                    hidden={!open}
                  >
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={itemHref(item)}
                          data-active={current === item.name ? "" : undefined}
                          aria-current={current === item.name ? "page" : undefined}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="s-side-empty">暂无{meta.label}。</p>
        )}
      </section>
    );
  }

  return (
    <aside ref={sideRef} className="s-side" aria-label="站点导航">
      <Tabs
        className="s-side-tabs"
        value={kind}
        onValueChange={(value) => setKind(value as LibraryKind)}
      >
        <div className="s-side-top">
          <div className="s-side-search">
            <CommandMenu className="s-side-search-trigger" hotkey={false} />
          </div>

          <fieldset className="s-side-filters" aria-label="按授权筛选">
            {(
              [
                ["all", "全部"],
                ["free", "免费"],
                ["pro", "Pro"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="s-side-filter"
                data-active={tier === value ? "" : undefined}
                aria-pressed={tier === value}
                onClick={() => setTier(value)}
              >
                {label}
              </button>
            ))}
          </fieldset>

          <Link
            href="/saved"
            className="s-side-saved"
            data-active={pathname === "/saved" ? "" : undefined}
            aria-current={pathname === "/saved" ? "page" : undefined}
          >
            <Bookmark aria-hidden="true" size={15} strokeWidth={1.8} />
            <span>收藏</span>
          </Link>

          <div className="s-side-kind-tabs">
            <TabsList aria-label="内容类型">
              {KIND_ORDER.map((value) => {
                const meta = KIND_META[value];
                const Icon = meta.icon;
                return (
                  <TabsTrigger
                    key={value}
                    value={value}
                    aria-label={meta.label}
                    title={meta.label}
                  >
                    <Icon aria-hidden="true" size={16} strokeWidth={1.7} />
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
        </div>

        <button
          type="button"
          className="s-side-toggle"
          aria-expanded={expanded}
          aria-controls="s-side-body"
          onClick={() => setExpanded((value) => !value)}
        >
          <span>站点导航</span>
          <span className="s-side-count">{libraryItems.length}</span>
          <ChevronDown
            className="s-side-chevron"
            aria-hidden="true"
            size={15}
            strokeWidth={1.8}
          />
        </button>

        <div
          id="s-side-body"
          className="s-side-body"
          data-collapsed={expanded ? "false" : "true"}
        >
          <section className="s-side-section" aria-labelledby="s-side-docs-title">
            <h2 id="s-side-docs-title" className="s-side-section-title">
              <BookOpen aria-hidden="true" size={14} strokeWidth={1.8} />
              <span>文档</span>
            </h2>
            <ul className="s-side-doc-links">
              {DOC_LINKS.map((item) => {
                const active = item.owns(pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      data-active={active ? "" : undefined}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          {KIND_ORDER.map((value) => (
            <TabsContent key={value} value={value} className="s-side-kind-panel">
              {renderLibrarySection(value)}
            </TabsContent>
          ))}
        </div>

        <Link href="/changelog" className="s-side-whats-new">
          <span className="s-side-dot" aria-hidden="true" />
          <span>更新日志</span>
          <span className="s-side-new">{LATEST_CHANGES} 条</span>
          <ChevronRight aria-hidden="true" size={13} strokeWidth={1.8} />
        </Link>
      </Tabs>
    </aside>
  );
}
