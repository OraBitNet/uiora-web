"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { previews } from "./home-previews";

const filters = [
  { id: "all", label: "全部" },
  { id: "controls", label: "控件" },
  { id: "data", label: "数据" },
  { id: "composition", label: "组合" },
] as const;

type Filter = (typeof filters)[number]["id"];

interface GalleryItem {
  group: Exclude<Filter, "all">;
  name: keyof typeof previews;
  title: string;
}

export function HomeLibrary({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = items.filter((item) => filter === "all" || item.group === filter);

  return (
    <div className="s-home-gallery" data-preview-prefetch="off">
      <fieldset className="s-home-gallery-filters" aria-label="筛选组件">
        {filters.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
          >
            {option.label}
          </button>
        ))}
      </fieldset>
      <p className="s-sr-only" role="status">显示 {visible.length} 个组件</p>
      <div className="s-home-gallery-grid">
        {visible.map(({ name, title }) => {
          const Preview = previews[name];
          return (
            <article key={name} className="s-home-gallery-card" data-name={name}>
              <div className="s-home-gallery-preview">
                <Preview />
              </div>
              <h3 className="s-home-gallery-card-title">
                <Link href={`/components/${name}`} prefetch={false}>
                  {title}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              </h3>
            </article>
          );
        })}
      </div>
    </div>
  );
}
