"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [navOpen, setNavOpen] = useState(false);

  // 路由变化后折叠面板自行收起，避免在小屏留下一块悬着的菜单。
  useEffect(() => {
    if (pathname) setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  // 安装向导是首次启动页，此时站点还没有可访问的内容；保留导航只会把用户
  // 引回同一个安装页，因此 /setup 使用独立的无导航布局。
  if (pathname === "/setup" || pathname.startsWith("/setup/")) {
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
          <ThemeToggle />
          <Button asChild size="sm" className="s-header-cta">
            <Link href="/docs">开始使用</Link>
          </Button>
          <button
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
        <div className="s-wrap s-nav-panel-inner">
          <nav aria-label="主导航" className="s-nav-panel-links">
            {renderLinks(() => setNavOpen(false))}
          </nav>
        </div>
      </div>
    </header>
  );
}
