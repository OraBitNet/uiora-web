"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { componentItems } from "@/content/generated/registry";
import { CommandMenu } from "./command-menu";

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

export function SideNav() {
  const pathname = usePathname() ?? "";
  const current = pathname.startsWith("/components/")
    ? pathname.slice("/components/".length)
    : null;
  const activeCategory = componentItems.find(
    (item) => item.name === current,
  )?.category;

  const [openCategories, setOpenCategories] = useState<Set<string>>(
    () => new Set(activeCategory ? [activeCategory] : []),
  );
  const [expanded, setExpanded] = useState(false);

  function toggleCategory(category: string) {
    setOpenCategories((previous) => {
      const next = new Set(previous);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  }

  return (
    <aside className="s-side" aria-label="组件导航">
      <div className="s-side-search">
        <CommandMenu className="s-side-search-trigger" hotkey={false} />
      </div>

      <button
        type="button"
        className="s-side-toggle"
        aria-expanded={expanded}
        aria-controls="s-side-body"
        onClick={() => setExpanded((value) => !value)}
      >
        <span>组件导航</span>
        <span className="s-side-count">{componentItems.length}</span>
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
        {CATEGORIES.map((category) => {
          const items = componentItems.filter(
            (item) => item.category === category,
          );
          if (items.length === 0) return null;
          const open = openCategories.has(category);

          return (
            <div key={category} className="s-side-group">
              <button
                type="button"
                className="s-side-cat"
                aria-expanded={open}
                aria-controls={`s-side-${category}`}
                onClick={() => toggleCategory(category)}
              >
                <ChevronRight
                  className="s-side-chevron"
                  aria-hidden="true"
                  size={13}
                  strokeWidth={2}
                />
                <span>{category}</span>
                <span className="s-side-count">{items.length}</span>
              </button>
              <ul
                id={`s-side-${category}`}
                className="s-side-links"
                hidden={!open}
              >
                {items.map((item) => {
                  const href = `/components/${item.name}`;
                  return (
                    <li key={item.name}>
                      <Link
                        href={href}
                        data-active={current === item.name ? "" : undefined}
                        aria-current={current === item.name ? "page" : undefined}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </aside>
  );
}