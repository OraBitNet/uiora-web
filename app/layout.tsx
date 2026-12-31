import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import { PreviewPrefetch } from "@/components/site/preview-prefetch";
import { SiteHeader } from "@/components/site/site-header";
import { siteUrl } from "@/lib/config";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE = siteUrl();

const DESCRIPTION =
  "一套语义化 token、CSS Modules 与可复制的 React 组件。通过 shadcn registry 分发，代码属于你。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "uiora：开源 React 组件库",
    template: "%s · uiora",
  },
  description: DESCRIPTION,
  applicationName: "uiora",
  openGraph: {
    type: "website",
    siteName: "uiora",
    locale: "zh_CN",
    url: "/",
    title: "uiora：开源 React 组件库",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "uiora：开源 React 组件库",
    description: DESCRIPTION,
  },
};

const themeScript = `try {
  var root = document.documentElement;
  if (location.pathname.startsWith("/frame/") && parent !== window && parent.location.origin === location.origin) {
    for (var key of ["theme", "accent"]) {
      var value = parent.document.documentElement.dataset[key];
      if (value) root.dataset[key] = value;
      else delete root.dataset[key];
    }
  } else {
    var theme = localStorage.getItem("uiora-theme");
    var dark = theme === "dark" || theme === "light" ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "dark" : "light";
    var accent = localStorage.getItem("uiora-accent");
    if (accent) root.dataset.accent = accent;
  }
} catch {}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-CN"
      data-accent="blue"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <PreviewPrefetch />
        <SiteHeader />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
