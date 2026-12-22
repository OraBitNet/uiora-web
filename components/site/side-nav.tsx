"use client";

import {
  AppWindow,
  Blocks,
  BookOpen,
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

type DocLink = {
  href: string;
  label: string;
  owns: (pathname: string) => boolean;
};

type LibraryKind = "component" | "block" | "screen" | "special";

const KIND_ORDER: LibraryKind[] = ["component", "special", "block", "screen"];

const KIND_META = {
  component: { label: "组件", icon: Component },
  special: { label: "特殊组件", icon: Sparkles },
  block: { label: "区块", icon: Blocks },
  screen: { label: "屏幕", icon: AppWindow },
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
  const [expanded, setExpanded] = useState(false);
  const [tier, setTier] = useState<"all" | "free" | "pro">("all");
  const [kind, setKind] = useState<LibraryKind>(
    pathname.startsWith("/blocks/") ? "block" : pathname.startsWith("/screens/") ? "screen" : "component",
  );

  const visibleItems = libraryItems.filter(
    (item) => tier === "all" || item.tier === tier,
  );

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

  function renderLibrarySection(value: LibraryKind) {
    const meta = KIND_META[value];
    const Icon = meta.icon;
    const items = visibleItems.filter((item) => item.kind === value);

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
        {items.length > 0 ? (
          <ul className="s-side-links s-side-flat">
            {items.map((item) => (
              <li key={item.name}>
                <Link
                  href={itemHref(item)}
                  className="s-side-link"
                  data-active={current === item.name ? "" : undefined}
                  aria-current={current === item.name ? "page" : undefined}
                >
                  <span className="s-side-link-label">{item.title}</span>
                  {item.tier === "pro" ? (
                    <span className="s-side-pro">Pro</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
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
