"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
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
    const current = readSaved();
    const next = current.includes(name)
      ? current.filter((item) => item !== name)
      : [...current, name];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSaved(next.includes(name));
  }

  return (
    <button
      type="button"
      className="s-page-action s-page-action-secondary"
      aria-pressed={saved}
      onClick={toggle}
    >
      {saved ? (
        <BookmarkCheck aria-hidden="true" size={14} strokeWidth={1.75} />
      ) : (
        <Bookmark aria-hidden="true" size={14} strokeWidth={1.75} />
      )}
      {saved ? "已收藏" : "收藏"}
    </button>
  );
}
