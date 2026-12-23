"use client";

import { Menu, Star, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/uiora/button/button";
import { CommandMenu } from "./command-menu";
import { ThemeToggle } from "./theme-toggle";

type NavItem = {
  href: string;
  label: string;
  /** 高亮判定单独声明：/docs/ai 是独立入口，不能被 /docs 前缀吞掉。 */
  owns: (pathname: string) => boolean;
};

const NAV: NavItem[] = [
  {
    href: "/components",
    label: "组件",
    owns: (pathname) =>
      pathname === "/components" || pathname.startsWith("/components/"),
  },
  {
    href: "/docs",
    label: "文档",
    owns: (pathname) =>
      pathname === "/docs" ||
      (pathname.startsWith("/docs/") && !pathname.startsWith("/docs/ai")),
  },
  {
    href: "/changelog",
    label: "更新日志",
    owns: (pathname) => pathname === "/changelog",
  },
  {
    href: "/docs/ai",
    label: "AI 与 MCP",
    owns: (pathname) =>
      pathname === "/docs/ai" || pathname.startsWith("/docs/ai/"),
  },
];

function GitHubLink() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github-stars", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (Number.isSafeInteger(data?.stars) && data.stars >= 0) {
          setStars(data.stars);
        }
      })
      .catch(() => setStars(null));
    return () => controller.abort();
  }, []);

  return (
    <a
      className="s-github"
      href="https://github.com/OraBitNet/uiora"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={stars === null ? "GitHub 上的 uiora" : `GitHub 上的 uiora，${stars} 个 Star`}
      title="OraBitNet/uiora"
    >
      <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 018 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8Z" />
      </svg>
      <Star aria-hidden="true" size={13} />
      {stars?.toLocaleString("zh-CN") ?? "–"}
    </a>
  );
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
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

  // 安装向导是首次启动页，此时站点还没有可访问的内容；保留导航只会把用户
  // 引回同一个安装页，因此 /setup 使用独立的无导航布局。
  if (pathname.startsWith("/frame/") || pathname === "/setup" || pathname.startsWith("/setup/")) {
    return null;
  }

  function renderLinks(onNavigate?: () => void) {
    return NAV.map((item) => {
      const active = item.owns(pathname);
      return (
        <Link
          key={item.href}
          href={item.href}
          data-active={active ? "" : undefined}
          aria-current={active ? "page" : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      );
    });
  }

  return (
    <>
      {isHome ? (
        <a className="s-skip-link" href="#home-main">
          跳到主要内容
        </a>
      ) : null}

      <header className="s-header">
        <div className="s-header-inner">
          <Link href="/" className="s-brand">
            <span aria-hidden="true" className="s-mark" />
            uiora
          </Link>

          <nav aria-label="主导航" className="s-nav">
            {renderLinks()}
          </nav>

          <div className="s-header-actions">
            <CommandMenu />
            <GitHubLink />
            <ThemeToggle />
            <Button asChild size="sm" className="s-header-cta">
              <Link href="/docs">开始使用</Link>
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className="s-icon-button s-nav-toggle"
              aria-expanded={navOpen}
              aria-controls="s-nav-panel"
              aria-label={navOpen ? "关闭导航" : "打开导航"}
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
            <nav aria-label="主导航" className="s-nav-panel-links">
              {renderLinks(() => setNavOpen(false))}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
