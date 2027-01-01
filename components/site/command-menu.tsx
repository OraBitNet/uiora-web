"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "use-intl";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Kbd } from "@/components/uiora/kbd/kbd";
import { libraryItems } from "@/content/generated/registry";
import { itemDocPath } from "@/content/library";
import type { RegistryPreview } from "@/content/generated/registry";
import { isLocale, localePath } from "@/lib/i18n/config";
import { prefetchPreview } from "./remote-preview";

export function CommandMenu({
  className,
  hotkey = true,
  iconOnly = false,
}: {
  className?: string;
  /** 只有一处实例监听 ⌘K，避免侧栏与顶栏同时打开两个面板。 */
  hotkey?: boolean;
  /** Use the compact trigger shown by the collapsed sidebar rail. */
  iconOnly?: boolean;
}) {
  const activeLocale = useLocale();
  const locale = isLocale(activeLocale) ? activeLocale : "en";
  const t = useTranslations("search");
  const sidebarT = useTranslations("sidebar");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefetchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const router = useRouter();
  const options = useMemo(
    () =>
      libraryItems.map((item) => {
        const description =
          locale === "zh-CN"
            ? (item.descriptionZh ?? item.description)
            : item.description;
        const kindLabel = sidebarT(
          item.kind === "ai" ? "kindAi" : item.kind,
        );
        return {
          name: item.name,
          href: itemDocPath(item),
          title: item.title,
          kind: item.kind,
          description,
          preview: item.preview,
          search: [
            item.name,
            item.title,
            item.kind,
            kindLabel,
            description,
            locale === "zh-CN" ? item.whenToUseZh : item.whenToUse,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase(),
        };
      }),
    [locale, sidebarT],
  );

  function schedulePrefetch(preview: RegistryPreview | undefined) {
    if (!preview) return;
    if (prefetchTimer.current) clearTimeout(prefetchTimer.current);
    prefetchTimer.current = setTimeout(() => {
      prefetchTimer.current = undefined;
      prefetchPreview(preview);
    }, 100);
  }

  useEffect(() => {
    return () => {
      if (prefetchTimer.current) clearTimeout(prefetchTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!hotkey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }
      // 斜杠和 ⌘K 一样是入口；在输入框里打斜杠仍然是输入。
      if (event.key !== "/" || event.metaKey || event.ctrlKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        target?.isContentEditable ||
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT"
      ) {
        return;
      }
      event.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hotkey]);

  const matches = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return options;
    const kind = libraryItems.find((item) => {
      const label = sidebarT(item.kind === "ai" ? "kindAi" : item.kind);
      return keyword === item.kind || keyword === label.toLowerCase();
    })?.kind;
    if (kind) return options.filter((option) => option.kind === kind);
    return options.filter((option) => option.search.includes(keyword));
  }, [options, query, sidebarT]);

  useEffect(() => {
    if (!open || matches.length === 0) return;
    document
      .getElementById(`s-cmdk-option-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, matches.length, open]);

  function close() {
    setOpen(false);
  }

  function openItem(index: number) {
    const option = matches[index];
    if (!option) return;
    prefetchPreview(option.preview);
    close();
    router.push(localePath(locale, option.href));
  }

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (matches.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = (active + step + matches.length) % matches.length;
      setActive(next);
      schedulePrefetch(matches[next]?.preview);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
      schedulePrefetch(matches[0]?.preview);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      setActive(matches.length - 1);
      schedulePrefetch(matches[matches.length - 1]?.preview);
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      openItem(active);
    }
  }

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setQuery("");
          setActive(0);
        }
      }}
    >
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className={className ? `s-search-trigger ${className}` : "s-search-trigger"}
          aria-keyshortcuts="Meta+K Control+K"
          aria-label={iconOnly ? t("trigger") : undefined}
          data-icon-only={iconOnly ? "" : undefined}
        >
          <Search size={15} strokeWidth={1.75} aria-hidden="true" />
          <span className="s-search-trigger-label">{t("triggerShort")}</span>
          <span className="s-search-hint">
            <Kbd keys="mod+k" size="sm" />
          </span>
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="s-cmdk-overlay" />
        <DialogPrimitive.Content
          className="s-cmdk"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
        >
          <DialogPrimitive.Title className="s-cmdk-title">
            {t("title")}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="s-cmdk-description">
            {t("description")}
          </DialogPrimitive.Description>
          <label className="s-cmdk-field">
            <Search size={16} strokeWidth={1.75} aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              className="s-cmdk-input"
              placeholder={t("placeholder")}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKeyDown}
              role="combobox"
              aria-expanded={matches.length > 0}
              aria-controls="s-cmdk-list"
              aria-activedescendant={
                matches.length > 0 ? `s-cmdk-option-${active}` : undefined
              }
              aria-label={t("trigger")}
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <div
            id="s-cmdk-list"
            className="s-cmdk-list"
            role="listbox"
            aria-label={t("listLabel")}
          >
            {matches.map((option, index) => (
              <button
                key={option.name}
                id={`s-cmdk-option-${index}`}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={index === active}
                className="s-cmdk-option"
                onMouseMove={() => {
                  setActive(index);
                  schedulePrefetch(option.preview);
                }}
                onClick={() => openItem(index)}
              >
                <span className="s-cmdk-option-title">
                  {option.title}
                </span>
                <span className="s-cmdk-option-desc">{option.description}</span>
              </button>
            ))}
          </div>
          <p
            className={
              query.trim() && matches.length === 0
                ? "s-cmdk-empty"
                : "s-sr-only"
            }
            role="status"
            aria-live="polite"
          >
            {query.trim()
              ? matches.length > 0
                ? t("count", { count: matches.length })
                : t("empty")
              : ""}
          </p>
          <div className="s-cmdk-hint" aria-hidden="true">
            <span>{t("select")}</span>
            <span>{t("open")}</span>
            <span>{t("close")}</span>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
