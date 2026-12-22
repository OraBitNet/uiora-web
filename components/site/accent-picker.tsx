"use client";

import * as React from "react";

const ACCENTS = [
  { id: "neutral", label: "中性", swatch: "oklch(33% 0 0)" },
  { id: "violet", label: "紫", swatch: "#7747ff" },
  { id: "blue", label: "蓝", swatch: "#0562ef" },
  { id: "green", label: "绿", swatch: "#0db879" },
  { id: "amber", label: "琥珀", swatch: "#f3ad20" },
  { id: "orange", label: "橙", swatch: "#f48120" },
  { id: "coral", label: "珊瑚", swatch: "#f15f55" },
  { id: "rose", label: "玫瑰", swatch: "#ed4e9d" },
];

export function AccentPicker({ compact = false }: { compact?: boolean }) {
  const [accent, setAccent] = React.useState("blue");

  React.useEffect(() => {
    const current = document.documentElement.dataset.accent;
    const stored = localStorage.getItem("uiora-accent");
    const next = [current, stored].find(
      (value): value is string =>
        Boolean(value) && ACCENTS.some((item) => item.id === value),
    );
    const resolved = next ?? "blue";
    setAccent(resolved);
    document.documentElement.dataset.accent = resolved;
  }, []);

  function select(id: string) {
    setAccent(id);
    document.documentElement.dataset.accent = id;
    localStorage.setItem("uiora-accent", id);
  }

  return (
    <fieldset className="s-accent-row" data-compact={compact || undefined} aria-label="强调色">
      {ACCENTS.map((item) => (
        <button
          key={item.id}
          type="button"
          className="s-accent"
          data-selected={accent === item.id ? "" : undefined}
          title={compact ? item.label : undefined}
          aria-pressed={accent === item.id}
          onClick={() => select(item.id)}
        >
          <span
            aria-hidden="true"
            className="s-accent-dot"
            style={{ backgroundColor: item.swatch }}
          />
          <span className={compact ? "s-sr-only" : undefined}>{item.label}</span>
        </button>
      ))}
    </fieldset>
  );
}
