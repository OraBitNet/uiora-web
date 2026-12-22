import type { BlockCodeExample } from "./types.ts";

export const siteFooterExample: BlockCodeExample = {
  filename: "app/(marketing)/layout.tsx",
  summary: "把品牌、链接分栏、社交与订阅表单接入站点页脚，并把导航与订阅交给真实路由和后端。",
  note: "onSubscribe 收到经过校验的邮箱；拒绝 Promise 会在原位显示错误，成功则切换为已订阅状态。onNavigate 收到被点击的链接，可交给路由。",
  usage: `<SiteFooter
  brand={{ name: "Northwind", href: "/" }}
  columns={columns}
  socials={socials}
  newsletter={{ title: "Product updates", onSubscribe: subscribe }}
  onNavigate={(link) => router.push(link.href ?? "/")}
/>`,
  code: `"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SiteFooter } from "@/components/uiora/blocks/site-footer/site-footer";
import type {
  SiteFooterColumn,
  SiteFooterLink,
} from "@/components/uiora/blocks/site-footer/site-footer.data";

const columns: SiteFooterColumn[] = [
  { title: "Product", links: [{ label: "Components", href: "/components" }, { label: "Pricing", href: "/pricing" }] },
  { title: "Resources", links: [{ label: "Docs", href: "/docs" }, { label: "Changelog", href: "/changelog" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Careers", href: "/careers" }] },
];

const socials: SiteFooterLink[] = [
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
];

export default function MarketingLayout({ children }: { children: ReactNode }) {
  const router = useRouter();

  async function subscribe(email: string) {
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!response.ok) throw new Error("subscribe failed");
  }

  return (
    <>
      {children}
      <SiteFooter
        variant="columns"
        brand={{ name: "Northwind", href: "/" }}
        tagline="React components with motion."
        columns={columns}
        socials={socials}
        newsletter={{ title: "Product updates", description: "One email a month.", onSubscribe: subscribe }}
        status={{ label: "All systems normal", href: "/status" }}
        onNavigate={(link) => {
          if (link.href) router.push(link.href);
        }}
      />
    </>
  );
}`,
};
