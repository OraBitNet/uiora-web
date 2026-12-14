"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/uiora/button/button";
import { CommandMenu } from "./command-menu";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { href: "/components", label: "组件" },
  { href: "/docs", label: "文档" },
  { href: "/changelog", label: "更新日志" },
  { href: "/docs/ai", label: "AI 与 MCP" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="s-header">
      <div className="s-header-inner">
        <Link href="/" className="s-brand">
          <span aria-hidden="true" className="s-mark" />
          uiora
        </Link>

        <nav aria-label="主导航" className="s-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={isActive(pathname, item.href) ? "" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="s-header-actions">
          <CommandMenu />
          <ThemeToggle />
          <Button asChild size="sm">
            <Link href="/docs">开始使用</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}