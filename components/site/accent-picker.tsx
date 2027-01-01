"use client";

import * as React from "react";
import { useTranslations } from "use-intl";

const ACCENTS = [
  { id: "neutral", swatch: "oklch(33% 0 0)" },
  { id: "violet", swatch: "#7747ff" },
  { id: "blue", swatch: "#0562ef" },
  { id: "green", swatch: "#0db879" },
  { id: "amber", swatch: "#f3ad20" },
  { id: "orange", swatch: "#f48120" },
  { id: "coral", swatch: "#f15f55" },
  { id: "rose", swatch: "#ed4e9d" },
];

export function AccentPicker({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("accent");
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
    <fieldset
      className="s-accent-row"
      data-compact={compact || undefined}
      aria-label={t("label")}
    >
      {ACCENTS.map((item) => (
        <button
          key={item.id}
          type="button"
          className="s-accent"
          data-selected={accent === item.id ? "" : undefined}
          title={compact ? t(item.id) : undefined}
          aria-pressed={accent === item.id}
          onClick={() => select(item.id)}
        >
          <span
            aria-hidden="true"
            className="s-accent-dot"
            style={{ backgroundColor: item.swatch }}
          />
          <span className={compact ? "s-sr-only" : undefined}>
            {t(item.id)}
          </span>
        </button>
      ))}
    </fieldset>
  );
}
