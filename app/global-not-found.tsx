import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import { Button } from "@/components/uiora/button/button";
import { siteUrl } from "@/lib/config";
import { THEME_SCRIPT } from "@/lib/theme-script";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "404 · uiora",
  description: "Choose a language or return to the uiora documentation.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      data-accent="blue"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <main className="s-wrap" id="content">
          <div className="s-page-head">
            <p className="s-small">404</p>
            <h1 className="s-h1">Page not found · 页面不存在</h1>
            <p className="s-lede">
              This address is not available in a supported language. Choose a
              language to continue.
              <br />
              当前地址没有对应的受支持语言，请选择语言继续。
            </p>
            <div className="s-home-actions">
              <Button asChild>
                <a href="/en">English</a>
              </Button>
              <Button asChild variant="secondary">
                <a href="/zh-CN">简体中文</a>
              </Button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
