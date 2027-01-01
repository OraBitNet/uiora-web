"use client";

import {
  AppWindow,
  Blocks,
  BookOpen,
  ChevronDown,
  Component,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "use-intl";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button } from "@/components/uiora/button/button";
import { ScrollArea } from "@/components/uiora/scroll-area/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/uiora/tabs/tabs";
import { Tooltip } from "@/components/uiora/tooltip/tooltip";
import { KIND_ORDER, libraryItems, type RegistryKind } from "@/content/generated/registry";
import { itemDocPath } from "@/content/library";
import {
  isLocale,
  localePath,
  stripLocale,
  type Locale,
} from "@/lib/i18n/config";
import { CommandMenu } from "./command-menu";

const SIDEBAR_STORAGE_KEY = "uiora-sidebar-collapsed";
const SECTIONS_STORAGE_KEY = "uiora-sidebar-collapsed-sections";
const SCROLL_KEY = "uiora-sidebar-scroll";
const DESKTOP_QUERY = "(min-width: 901px)";

type DocLink = {
  href: string;
  label: "introduction" | "install" | "theming" | "motion" | "accessibility" | "ai" | "changelog";
  owns: (pathname: string) => boolean;
};

const scrollPositions = new Map<RegistryKind, number>();

// 直达或刷新时，在首帧前定位目录。站内跳转由下方的布局效果处理。
const restoreScrollScript = `{
  const body = document.currentScript.closest("aside").querySelector(".s-side-body");
  const link = body.querySelector('[aria-current="page"]');
  let top = 0;
  try {
    const saved = JSON.parse(sessionStorage.getItem("${SCROLL_KEY}"));
    if (saved?.pathname === location.pathname && Number.isFinite(saved.top)) {
      top = saved.top;
    }
  } catch {}
  if (link && (link.offsetTop < top || link.offsetTop + link.offsetHeight > top + body.clientHeight)) {
    top = link.offsetTop - (body.clientHeight - link.offsetHeight) / 2;
  }
  body.scrollTop = top;
}`;

const KIND_ICONS = {
  component: Component,
  block: Blocks,
  screen: AppWindow,
  ai: Sparkles,
} as const;

function routeKind(pathname: string): RegistryKind | undefined {
  if (pathname.startsWith("/blocks")) return "block";
  if (pathname.startsWith("/screens")) return "screen";
  if (pathname.startsWith("/components")) return "component";
  return undefined;
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      "input, textarea, select, [contenteditable='true'], [role='menu'], [role='dialog']",
    ),
  );
}

function subscribeDesktop(callback: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function useDesktop() {
  return useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, () => true);
}

/** 侧栏先给文档入口，再进组件目录；这里保持同样的阅读顺序。 */
const DOC_LINKS: DocLink[] = [
  {
    href: "/docs/introduction",
    label: "introduction",
    owns: (pathname) => pathname === "/docs/introduction",
  },
  {
    href: "/docs",
    label: "install",
    owns: (pathname) => pathname === "/docs",
  },
  {
    href: "/docs/theming",
    label: "theming",
    owns: (pathname) => pathname.startsWith("/docs/theming"),
  },
  {
    href: "/docs/motion",
    label: "motion",
    owns: (pathname) => pathname.startsWith("/docs/motion"),
  },
  {
    href: "/docs/accessibility",
    label: "accessibility",
    owns: (pathname) => pathname.startsWith("/docs/accessibility"),
  },
  {
    href: "/docs/ai",
    label: "ai",
    owns: (pathname) => pathname.startsWith("/docs/ai"),
  },
  {
    href: "/changelog",
    label: "changelog",
    owns: (pathname) => pathname === "/changelog",
  },
];

export function SideNav() {
  const activeLocale = useLocale();
  const locale: Locale = isLocale(activeLocale) ? activeLocale : "en";
  const t = useTranslations("sidebar");
  const pathname = stripLocale(usePathname() ?? "/");
  const activeItem = libraryItems.find((item) => itemDocPath(item) === pathname);
  const activeDoc = DOC_LINKS.find((item) => item.owns(pathname));
  const currentKind = activeItem?.kind ?? routeKind(pathname);
  const desktop = useDesktop();
  const [collapsed, setCollapsed] = useState(false);
  // 窄屏先显示正文，读者通过导航按钮或类型标签展开目录。
  const [expanded, setExpanded] = useState(false);
  const [kind, setKind] = useState<RegistryKind>(currentKind ?? "component");
  const [collapsedSections, setCollapsedSections] = useState<Record<RegistryKind, boolean>>({
    component: false,
    block: false,
    screen: false,
    ai: false,
  });
  const kindLabel = (value: RegistryKind) =>
    t(value === "ai" ? "kindAi" : value);
  const bodyRef = useRef<HTMLDivElement>(null);
  const collapseButtonRef = useRef<HTMLButtonElement>(null);
  const expandButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  useLayoutEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true");
      const stored = JSON.parse(window.localStorage.getItem(SECTIONS_STORAGE_KEY) ?? "{}");
      const saved: Partial<Record<RegistryKind, boolean>> =
        stored && typeof stored === "object" ? stored : {};
      setCollapsedSections(
        Object.fromEntries(
          KIND_ORDER.map((value) => [value, saved[value] === true]),
        ) as Record<RegistryKind, boolean>,
      );
    } catch {
      // Storage can be unavailable in privacy-restricted browsing contexts.
    }
  }, []);

  useEffect(() => {
    if (currentKind) setKind(currentKind);
  }, [currentKind]);

  useEffect(() => {
    if (!restoreFocusRef.current || !desktop) return;
    const frame = window.requestAnimationFrame(() => {
      (collapsed ? expandButtonRef.current : collapseButtonRef.current)?.focus();
      restoreFocusRef.current = false;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [collapsed, desktop]);

  const updateCollapsed = useCallback((next: boolean, restoreFocus = false) => {
    restoreFocusRef.current = restoreFocus;
    setCollapsed(next);
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
    } catch {
      // The state still applies for this visit when persistence is unavailable.
    }
  }, []);

  function toggleSection(value: RegistryKind) {
    const next = {
      ...collapsedSections,
      [value]: !collapsedSections[value],
    };
    setCollapsedSections(next);
    try {
      window.localStorage.setItem(SECTIONS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The state still applies for this visit when persistence is unavailable.
    }
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.key !== "[" || isTypingTarget(event.target)) {
        return;
      }
      if (!desktop) return;
      event.preventDefault();
      updateCollapsed(!collapsed);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [collapsed, desktop, updateCollapsed]);

  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!body || (desktop ? collapsed : !expanded)) return;

    // 切换页面会重新挂载侧栏，当前链接在视口内时保留原位置。
    const top = scrollPositions.get(kind) ?? body.scrollTop;
    const link = body.querySelector<HTMLElement>('[aria-current="page"]');
    if (link && (link.offsetTop < top || link.offsetTop + link.offsetHeight > top + body.clientHeight)) {
      body.scrollTop = link.offsetTop - (body.clientHeight - link.offsetHeight) / 2;
    } else {
      body.scrollTop = top;
    }
    scrollPositions.set(kind, body.scrollTop);

    const savePosition = () => {
      if (kind !== (currentKind ?? "component")) return;
      try {
        sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ pathname, top: body.scrollTop }));
      } catch {
        // 禁用存储时，站内跳转仍可使用内存中的位置。
      }
    };
    window.addEventListener("pagehide", savePosition);
    return () => window.removeEventListener("pagehide", savePosition);
  }, [collapsed, currentKind, desktop, expanded, kind, pathname]);

  function renderLibrarySection(value: RegistryKind) {
    const label = kindLabel(value);
    const Icon = KIND_ICONS[value];
    const items = libraryItems.filter((item) => item.kind === value);
    const isCollapsed = collapsedSections[value];
    const itemsId = `s-side-${value}-items`;

    return (
      <section
        className="s-side-section"
        aria-labelledby={`s-side-${value}-title`}
        data-side-section={value}
      >
        <h2
          id={`s-side-${value}-title`}
          className="s-side-section-title s-side-section-heading"
        >
          <button
            type="button"
            className="s-side-section-toggle"
            aria-expanded={!isCollapsed}
            aria-controls={itemsId}
            onClick={() => toggleSection(value)}
          >
            <ChevronDown
              className="s-side-section-chevron"
              aria-hidden="true"
              size={13}
              strokeWidth={1.8}
            />
            <Icon aria-hidden="true" size={14} strokeWidth={1.8} />
            <span>{label}</span>
            <span className="s-side-count">{items.length}</span>
          </button>
        </h2>
        {items.length > 0 ? (
          <ul
            id={itemsId}
            className="s-side-links s-side-flat"
            hidden={isCollapsed}
          >
            {items.map((item) => (
              <li key={item.name}>
                <Link
                  href={localePath(locale, itemDocPath(item))}
                  className="s-side-link"
                  data-active={activeItem?.name === item.name ? "" : undefined}
                  data-side-item={item.name}
                  aria-current={activeItem?.name === item.name ? "page" : undefined}
                >
                  <span className="s-side-link-label">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : isCollapsed ? null : (
          <p className="s-side-empty">{t("noItems", { kind: label })}</p>
        )}
      </section>
    );
  }

  if (desktop && collapsed) {
    return (
      <aside
        className="s-side s-side-rail"
        data-collapsed=""
        aria-label={t("siteNavigation")}
      >
        <div className="s-side-rail-top">
          <Tooltip content={t("expand")} side="right">
            <Button
              ref={expandButtonRef}
              type="button"
              className="s-side-rail-action"
              variant="ghost"
              size="sm"
              aria-label={t("expand")}
              aria-expanded={false}
              aria-controls="s-side-body"
              aria-keyshortcuts="["
              onClick={() => updateCollapsed(false, true)}
            >
              <PanelLeftOpen aria-hidden="true" size={17} strokeWidth={1.8} />
            </Button>
          </Tooltip>
          <Tooltip content={t("siteNavigation")} side="right">
            <span className="s-side-rail-search">
              <CommandMenu
                className="s-side-rail-action"
                hotkey={false}
                iconOnly
              />
            </span>
          </Tooltip>
        </div>

        <nav className="s-side-rail-nav" aria-label={t("siteNavigationCatalog")}>
          <Tooltip content={t("docs")} side="right">
            <Link
              href={localePath(locale, "/docs/introduction")}
              className="s-side-rail-link"
              data-active={activeDoc ? "" : undefined}
              aria-current={activeDoc ? "page" : undefined}
              aria-label={t("docs")}
            >
              <BookOpen aria-hidden="true" size={17} strokeWidth={1.8} />
            </Link>
          </Tooltip>

          {KIND_ORDER.map((value) => {
            const labelKind = kindLabel(value);
            const Icon = KIND_ICONS[value];
            const active = currentKind === value;
            const label =
              active && activeItem
                ? `${labelKind} · ${activeItem.title}`
                : labelKind;
            return (
              <Tooltip key={value} content={label} side="right">
                <button
                  type="button"
                  className="s-side-rail-link"
                  data-active={active ? "" : undefined}
                  aria-label={label}
                  aria-controls="s-side-body"
                  aria-expanded={false}
                  onClick={() => {
                    setKind(value);
                    setExpanded(true);
                    updateCollapsed(false, true);
                  }}
                >
                  <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
                </button>
              </Tooltip>
            );
          })}
        </nav>

      </aside>
    );
  }

  return (
    <aside className="s-side" aria-label={t("siteNavigation")}>
      <Tabs
        className="s-side-tabs"
        value={kind}
        onValueChange={(value) => {
          setKind(value as RegistryKind);
          if (!desktop) setExpanded(true);
        }}
      >
        <div className="s-side-top">
          <div className="s-side-top-actions">
            <div className="s-side-search">
              <CommandMenu className="s-side-search-trigger" hotkey={false} />
            </div>
            <Tooltip content={t("collapse")} side="right">
              <Button
                ref={collapseButtonRef}
                type="button"
                className="s-side-collapse"
                variant="ghost"
                size="sm"
                aria-label={t("collapse")}
                aria-expanded
                aria-controls="s-side-body"
                aria-keyshortcuts="["
                onClick={() => updateCollapsed(true, true)}
              >
                <PanelLeftClose aria-hidden="true" size={17} strokeWidth={1.8} />
              </Button>
            </Tooltip>
          </div>

          <div className="s-side-kind-tabs">
            <TabsList aria-label={t("kindsLabel")}>
              {KIND_ORDER.map((value) => {
                const labelKind = kindLabel(value);
                const Icon = KIND_ICONS[value];
                return (
                  <TabsTrigger
                    key={value}
                    value={value}
                    aria-label={labelKind}
                    title={labelKind}
                    onClick={() => {
                      if (!desktop) setExpanded(true);
                    }}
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
          <span>{t("siteNavigation")}</span>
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
          className="s-side-scroll-shell"
          data-collapsed={expanded ? "false" : "true"}
        >
          <ScrollArea
            key={kind}
            className="s-side-scroll"
            viewportClassName="s-side-body"
            viewportRef={bodyRef}
            onScroll={(event) => scrollPositions.set(kind, event.currentTarget.scrollTop)}
            label={t("siteNavigationCatalog")}
            fade={40}
          >
            <section className="s-side-section" aria-labelledby="s-side-docs-title">
              <h2 id="s-side-docs-title" className="s-side-section-title">
                <BookOpen aria-hidden="true" size={14} strokeWidth={1.8} />
                <span>{t("docs")}</span>
              </h2>
              <ul className="s-side-doc-links">
                {DOC_LINKS.map((item) => {
                  const active = item.owns(pathname);
                  return (
                    <li key={item.href}>
                      <Link
                        href={localePath(locale, item.href)}
                        data-active={active ? "" : undefined}
                        aria-current={active ? "page" : undefined}
                      >
                        {t(item.label)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>

            <TabsContent value={kind} forceMount className="s-side-kind-panel">
              {renderLibrarySection(kind)}
            </TabsContent>
          </ScrollArea>
        </div>
      </Tabs>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
      >
        {restoreScrollScript}
      </script>
    </aside>
  );
}
