import type { Metadata } from "next";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { CodeBlock, InstallCommand } from "@/components/site/code-block";

export const metadata: Metadata = {
  title: "安装",
  description:
    "把 uiora 接入 Next.js 或 Vite：登记 registry、安装组件、导入 foundation.css。",
};

const TOC = [
  { id: "prerequisites", label: "前置条件" },
  { id: "registry", label: "登记 registry" },
  { id: "install", label: "安装组件" },
  { id: "foundation", label: "foundation.css" },
  { id: "vite", label: "Vite 项目" },
  { id: "fonts", label: "字体（可选）" },
  { id: "theme", label: "切换主题" },
  { id: "manual", label: "手动安装与约定" },
];

const registrySnippet = `{
  "registries": {
    "@uiora": "https://registry.orabit.net/r/{name}.json"
  }
}`;

const componentSnippet = `import { Button } from "@/components/uiora/button/button";`;

const foundationSnippet = `import "@/components/uiora/foundation.css";`;

const tsconfigSnippet = `{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}`;

const viteSnippet = `import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});`;

const fontSnippet = `import { Geist, Inter } from "next/font/google";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });`;

const themeSnippet = `<html lang="zh-CN" data-theme="dark" data-accent="violet">`;

export default function DocsPage() {
  return (
    <DocsShell toc={TOC}>
      <div className="s-page-head">
        <h1 className="s-h1">安装</h1>
        <p className="s-lede">
          uiora 通过 shadcn registry 分发：命令把组件源码复制进你的项目，
          之后它就是你自己的代码。支持 Next.js App Router 与 Vite。
        </p>
      </div>

      <DocSection id="prerequisites" title="前置条件">
        <p className="s-body">
          需要一个 React 19 + TypeScript 项目，并配置了 @/* 路径别名。uiora
          使用 CSS Modules 与 CSS 变量，不依赖 Tailwind。
        </p>
      </DocSection>

      <DocSection id="registry" title="1. 登记 registry">
        <p className="s-body">
          在项目根目录的 components.json 里加一条 registry 配置。公开地址是
          registry.orabit.net；本地开发时可换成 http://localhost:3000/r/&#123;name&#125;.json。
        </p>
        <CodeBlock code={registrySnippet} />
        <p className="s-small">
          分发产物由 registry.orabit.net 静态托管；文档站作为消费端，不保存组件源码副本。
        </p>
      </DocSection>

      <DocSection id="install" title="2. 安装组件">
        <p className="s-body">
          每个组件落在 components/uiora/ 下自己的目录里，源码与样式同名相邻，
          导入时带上目录名。安装只会带上它自己的文件与 cx 工具，不会触碰
          foundation.css，所以你调过的 token 不会被后续安装覆盖。
        </p>
        <InstallCommand command="npx shadcn@latest add @uiora/button @uiora/action-button @uiora/dropdown-menu" />
        <CodeBlock code={componentSnippet} />
      </DocSection>

      <DocSection id="foundation" title="3. 安装并导入 foundation.css">
        <p className="s-body">
          每个项目装一次 token 层，然后在根布局或全局样式里导入。
          它提供全部语义 token、基础排版与键盘焦点环。
        </p>
        <InstallCommand command="npx shadcn@latest add @uiora/foundation" />
        <CodeBlock code={foundationSnippet} />
      </DocSection>

      <DocSection id="vite" title="4. 在 Vite 中使用">
        <p className="s-body">
          Vite 需要让 TypeScript 与打包器都认识 @/* 别名。下面的配置假设源码在
          src/ 下，如果项目没有 src/，把路径改成项目根目录。
        </p>
        <CodeBlock code={tsconfigSnippet} />
        <CodeBlock code={viteSnippet} />
      </DocSection>

      <DocSection id="fonts" title="5. 字体（可选）">
        <p className="s-body">
          foundation.css 直接使用 --font-geist 与 --font-inter，缺失时会退回系统字体。
          用 next/font 注入这两个变量就能拿到设计稿里的字形；Vite 项目可以用
          @fontsource 或在全局 CSS 里声明同名的字体变量。
        </p>
        <CodeBlock code={fontSnippet} />
      </DocSection>

      <DocSection id="theme" title="6. 切换主题">
        <p className="s-body">
          data-theme 控制深浅，data-accent 控制强调色，八个可选值：neutral、
          violet、blue、green、amber、orange、coral、rose。
        </p>
        <CodeBlock code={themeSnippet} />
      </DocSection>

      <DocSection id="manual" title="手动安装">
        <div className="s-stack">
          <p className="s-body">
            不使用 CLI 时，按组件页 Installation 的 Manual 标签逐项复制：先安装该页列出的
            npm 依赖，再把 foundation.css 与 lib 文件放到项目里，最后复制组件源码与样式。
          </p>
          <p className="s-small">
            手动安装的文件保留仓库布局，组件之间的相对 import 不变；CLI 安装会自动改写落点。
          </p>
          <CodeBlock code={`# 1. 安装该组件页列出的依赖\nnpm install motion lucide-react\n\n# 2. 复制 foundation.css 与 lib/ 到 components/uiora/\n# 3. 复制组件目录，保持相对 import\n# 4. 在根布局导入 foundation.css`} />
        </div>
      </DocSection>

      <DocSection id="conventions" title="约定">
        <div className="s-stack">
          <p className="s-body">
            组件内部不使用十六进制颜色、不写任意字号、不做渐变。改样式请改 token，
            而不是覆盖组件内部的类名。
          </p>
          <p className="s-body">
            一个界面只保留一个 primary 按钮。成功、警告、失败三种颜色只在对应的语义
            出现时使用，不拿来表示强调。
          </p>
          <p className="s-body">
            每个状态都要有设计：空、加载、成功、错误、禁用、超长内容、390px 宽度、深色模式。
          </p>
          <p className="s-small">
            下一步：<Link href="/components">挑一个组件</Link>，看
            <Link href="/docs/theming"> 主题与 token</Link>，或
            <Link href="/docs/accessibility"> 可访问性约定</Link>。
          </p>
        </div>
      </DocSection>
    </DocsShell>
  );
}
