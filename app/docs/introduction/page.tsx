import type { Metadata } from "next";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";

export const metadata: Metadata = {
  title: "介绍",
  description:
    "uiora 是什么、组件如何组织，以及一个组件页面该按什么顺序阅读。",
  alternates: { canonical: "/docs/introduction" },
};

const TOC = [
  { id: "what", label: "什么是 uiora" },
  { id: "organization", label: "如何组织" },
  { id: "pages", label: "怎么读一个页面" },
  { id: "start", label: "开始使用" },
];

export default function IntroductionPage() {
  return (
    <DocsShell toc={TOC}>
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
          组件之外，站点还提供 shadcn registry、MCP 服务、llms.txt 与每个组件的
          Markdown 页面，方便 Claude Code、Cursor 等工具直接检索和安装。
        </p>
      </DocSection>

      <DocSection id="organization" title="如何组织">
        <ul className="s-list">
          <li>
            组件按用途分组：按钮、文本输入、选择器、浮层、图表等，每个分组只解决一类问题。
          </li>
          <li>
            区块由多个组件组合成完整流程，数量与分类会随 registry 逐步补充；侧栏会按
            kind 自动分组。
          </li>
          <li>
            Pro 条目通过私有 registry 发放，详情页与免费组件共用同一套阅读结构。
          </li>
        </ul>
      </DocSection>

      <DocSection id="pages" title="怎么读一个页面">
        <p className="s-body">
          每个组件页都按同一顺序展开：预览、何时使用、安装、用法、代码、API
          参考、键盘交互、可访问性、动效、响应式、性能与 AI 说明。右侧目录只列出当前页面实际渲染的章节。
        </p>
        <p className="s-body">
          Pro 条目公开预览，源码、用法与安装命令在获取 Pro 访问后解锁。
        </p>
        <p className="s-small">
          按 <kbd>/</kbd> 或 <kbd>Ctrl K</kbd> 可以在任意页面打开搜索。
        </p>
      </DocSection>

      <DocSection id="start" title="开始使用">
        <p className="s-body">
          第一次接入请从 <Link href="/docs">安装</Link> 开始；想调整品牌色与字体，看
          <Link href="/docs/theming"> 主题</Link>；让 AI 工具直接使用组件，看
          <Link href="/docs/ai"> AI 与 MCP</Link>。
        </p>
      </DocSection>
    </DocsShell>
  );
}
