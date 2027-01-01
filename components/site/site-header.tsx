"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "use-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/uiora/button/button";
import { isLocale, localePath, stripLocale } from "@/lib/i18n/config";
import { CommandMenu } from "./command-menu";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";

type NavItem = {
  href: string;
  label: "components" | "docs" | "changelog" | "ai";
  /** 高亮判定单独声明：/docs/ai 是独立入口，不能被 /docs 前缀吞掉。 */
  owns: (pathname: string) => boolean;
};

const NAV: NavItem[] = [
  {
    href: "/components",
    label: "components",
    owns: (pathname) =>
      pathname === "/components" || pathname.startsWith("/components/"),
  },
  {
    href: "/docs",
    label: "docs",
    owns: (pathname) =>
      pathname === "/docs" ||
      (pathname.startsWith("/docs/") && !pathname.startsWith("/docs/ai")),
  },
  {
    href: "/changelog",
    label: "changelog",
    owns: (pathname) => pathname === "/changelog",
  },
  {
    href: "/docs/ai",
    label: "ai",
    owns: (pathname) =>
      pathname === "/docs/ai" || pathname.startsWith("/docs/ai/"),
  },
];

function GitHubLink({ label }: { label: string }) {
  return (
    <a
      className="s-icon-button s-header-github"
      href="https://github.com/OraBitNet/uiora"
      target="_blank"
      rel="noopener noreferrer"
      title="OraBitNet/uiora"
    >
      <span className="s-sr-only">{label}</span>
      <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 018 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    </a>
  );
}

export function SiteHeader() {
  const activeLocale = useLocale();
  const t = useTranslations();
  const rawPathname = usePathname() || "/";
  const locale = isLocale(activeLocale) ? activeLocale : "en";
  const pathname = stripLocale(rawPathname);
  const [navOpen, setNavOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";

  // 路由变化后折叠面板自行收起，避免在小屏留下一块悬着的菜单。
  useEffect(() => {
    if (pathname) setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setNavOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  // 视口回到桌面宽度后收起折叠面板，避免状态被带到下一次小屏访问。
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 861px)");
    const onChange = () => {
      if (desktop.matches) setNavOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  if (pathname.startsWith("/frame/")) {
    return null;
  }

  function renderLinks(onNavigate?: () => void) {
    return NAV.map((item) => {
      const active = item.owns(pathname);
      return (
        <Link
          key={item.href}
          href={localePath(locale, item.href)}
          data-active={active ? "" : undefined}
          aria-current={active ? "page" : undefined}
          onClick={onNavigate}
        >
          {t(`nav.${item.label}`)}
        </Link>
      );
    });
  }

  return (
    <>
      {isHome ? (
        <a className="s-skip-link" href="#home-main">
          {t("common.skipToContent")}
        </a>
      ) : null}

      <header className="s-header">
        <div className="s-header-inner">
          <Link href={localePath(locale, "/")} className="s-brand">
            <span aria-hidden="true" className="s-mark" />
            uiora
          </Link>

          <nav aria-label={t("common.primaryNavigation")} className="s-nav">
            {renderLinks()}
          </nav>

          <div className="s-header-actions">
            <CommandMenu />
            <GitHubLink label={t("common.github")} />
            <LocaleSwitcher />
            <ThemeToggle />
            <Button asChild size="sm" className="s-header-cta">
              <Link href={localePath(locale, "/docs")}>{t("common.start")}</Link>
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className="s-icon-button s-nav-toggle"
              aria-expanded={navOpen}
              aria-controls="s-nav-panel"
              aria-label={
                navOpen ? t("common.closeNavigation") : t("common.openNavigation")
              }
              onClick={() => setNavOpen((value) => !value)}
            >
              {navOpen ? (
                <X aria-hidden="true" size={17} strokeWidth={1.75} />
              ) : (
                <Menu aria-hidden="true" size={17} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <div
          id="s-nav-panel"
          className="s-nav-panel"
          data-open={navOpen ? "true" : "false"}
        >
          <div className="s-nav-panel-inner">
            <nav
              aria-label={t("common.primaryNavigation")}
              className="s-nav-panel-links"
            >
              {renderLinks(() => setNavOpen(false))}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
