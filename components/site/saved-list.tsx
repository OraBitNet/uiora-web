"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { componentItems } from "@/content/generated/registry";
import { readSaved } from "./save-button";

export function SavedList() {
  const [names, setNames] = useState<string[]>([]);

  useEffect(() => {
    setNames(readSaved());
  }, []);

  const items = names
    .map((name) => componentItems.find((item) => item.name === name))
    .filter((item): item is (typeof componentItems)[number] => Boolean(item));

  if (items.length === 0) {
    return (
      <p className="s-body">
        还没有收藏。打开任意组件页，点击标题区的「收藏」即可出现在这里。
      </p>
    );
  }

  return (
    <div className="s-catalog-grid">
      {items.map((item) => (
        <Link
          key={item.name}
          href={`/components/${item.name}`}
          className="s-catalog-card"
        >
          <span className="s-catalog-card-head">
            <span className="s-catalog-card-name">{item.title}</span>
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
  );
}
