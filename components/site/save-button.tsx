"use client";

import { Bookmark } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "uiora-saved";

export function readSaved(): string[] {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function SaveButton({ name }: { name: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(readSaved().includes(name));
  }, [name]);

  function toggle() {
    const nextSaved = !saved;
    const current = readSaved();
    const next = nextSaved
      ? current.includes(name)
        ? current
        : [...current, name]
      : current.filter((item) => item !== name);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // 浏览器禁用存储时仍要切换按钮状态，避免点击看起来没有反应。
    }
    setSaved(nextSaved);
  }

  return (
    <button
      type="button"
      className="s-page-action s-page-action-secondary"
      aria-pressed={saved}
      data-saved={saved ? "true" : undefined}
      title={saved ? "取消收藏" : "收藏"}
      onClick={toggle}
    >
      <Bookmark
        aria-hidden="true"
        size={14}
        strokeWidth={1.75}
        fill={saved ? "currentColor" : "none"}
      />
      {saved ? "已收藏" : "收藏"}
    </button>
  );
}
