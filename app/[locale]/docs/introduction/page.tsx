import type { Metadata } from "next";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { SourceLanguage } from "@/components/site/source-language";
import { localePath } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { localeFromPageParams } from "@/lib/i18n/page";
import { translatorFor } from "@/lib/i18n/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  return pageMetadata(locale, "/docs/introduction", {
    title: t("pages.introductionTitle"),
    description: t("pages.introductionDescription"),
  });
}

const TOC = [
  { id: "what", label: "什么是 uiora" },
  { id: "organization", label: "如何组织" },
  { id: "pages", label: "怎么读一个页面" },
  { id: "start", label: "开始使用" },
];

export default async function IntroductionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeFromPageParams(params);
  return (
    <DocsShell toc={TOC}>
      <FallbackNotice locale={locale} />
      <SourceLanguage locale={locale}>
      <div className="s-page-head">
        <h1 className="s-h1">介绍</h1>
        <p className="s-lede">
          uiora 是一套面向 AI 辅助开发的 React 组件库。源码通过 shadcn
          registry 复制进你的项目，从此由你拥有和修改。
        </p>
      </div>

      <DocSection id="what" title="什么是 uiora">
        <p className="s-body">
          uiora 使用 React 19.2+、TypeScript strict、原生 CSS Modules 与 CSS
          变量，不依赖 Tailwind。每个组件只消费语义 token，深色模式与强调色由
          foundation.css 统一控制。
        </p>
        <p className="s-body">
          组件源码由公开 registry 分发。本站提供交互预览、Markdown 文档、只读 MCP 和 Agent Skills，方便你和编码助手查找组件、阅读用法和生成安装命令。
        </p>
      </DocSection>

      <DocSection id="organization" title="如何组织">
        <ul className="s-list">
          <li>侧栏按组件、区块、屏幕、AI 排列，每类按英文安装名升序展示。</li>
          <li>组件提供单个控件，区块组合多个控件，屏幕提供完整页面，AI 用于智能交互界面。</li>
          <li>按用途查找时，可以直接搜索“滑动确认”或“文本效果”等关键词。</li>
          <li>全部条目都通过公开 registry 分发，预览、源码与文档对所有读者一致。</li>
        </ul>
      </DocSection>

      <DocSection id="pages" title="怎么读一个页面">
        <p className="s-body">
          每个组件页都按同一顺序展开：预览、何时使用、安装、用法、代码、API
          参考、键盘交互、可访问性、动效、响应式、性能与 AI 说明。右侧目录只列出当前页面实际渲染的章节。
        </p>
        <p className="s-small">
          按 <kbd>/</kbd> 或 <kbd>Ctrl K</kbd> 可以在任意页面打开搜索。
        </p>
      </DocSection>

      <DocSection id="start" title="开始使用">
        <p className="s-body">
          第一次接入请从 <Link href={localePath(locale, "/docs")}>安装</Link>
          开始；想调整品牌色与字体，看
          <Link href={localePath(locale, "/docs/theming")}> 主题</Link>；让 AI
          工具直接使用组件，看
          <Link href={localePath(locale, "/docs/ai")}> AI 与 MCP</Link>。
        </p>
      </DocSection>
      </SourceLanguage>
    </DocsShell>
  );
}
