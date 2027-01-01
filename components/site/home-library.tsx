"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "use-intl";
import { isLocale, localePath } from "@/lib/i18n/config";
import { previews } from "./home-previews";

const filters = [
  { id: "all", label: "all" },
  { id: "controls", label: "controls" },
  { id: "data", label: "data" },
  { id: "composition", label: "composition" },
] as const;

type Filter = (typeof filters)[number]["id"];

interface GalleryItem {
  group: Exclude<Filter, "all">;
  name: keyof typeof previews;
  title: string;
}

export function HomeLibrary({ items }: { items: GalleryItem[] }) {
  const activeLocale = useLocale();
  const locale = isLocale(activeLocale) ? activeLocale : "en";
  const t = useTranslations("gallery");
  const [filter, setFilter] = useState<Filter>("all");
  const visible = items.filter((item) => filter === "all" || item.group === filter);

  return (
    <div className="s-home-gallery" data-preview-prefetch="off">
      <fieldset className="s-home-gallery-filters" aria-label={t("filterLabel")}>
        {filters.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
          >
            {t(option.label)}
          </button>
        ))}
      </fieldset>
      <p className="s-sr-only" role="status">
        {t("visible", { count: visible.length })}
      </p>
      <div className="s-home-gallery-grid">
        {visible.map(({ name, title }) => {
          const Preview = previews[name];
          return (
            <article key={name} className="s-home-gallery-card" data-name={name}>
              <div className="s-home-gallery-preview">
                <Preview />
              </div>
              <h3 className="s-home-gallery-card-title">
                <Link
                  href={localePath(locale, `/components/${name}`)}
                  prefetch={false}
                >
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
