import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell, DocSection } from "@/components/site/docs-shell";
import { InstallCommand } from "@/components/site/code-block";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { REGISTRY_TEMPLATE, installCommandFor, registryItemUrl } from "@/lib/config";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/uiora/tabs/tabs";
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
  return pageMetadata(locale, "/docs", {
    title: t("pages.docsTitle"),
    description: t("pages.docsDescription"),
  });
}

const TOC = [
  { id: "requirements", label: "环境要求" },
  { id: "next", label: "Next.js" },
  { id: "vite", label: "Vite" },
  { id: "registry", label: "登记 registry" },
  { id: "foundation", label: "安装 foundation" },
  { id: "install", label: "安装组件（CLI / Manual）" },
  { id: "theme", label: "切换主题" },
  { id: "fonts", label: "字体（可选）" },
  { id: "conventions", label: "约定" },
];

const nextSnippet = `pnpm create next-app@latest my-app
# 已有项目跳过这一步；保留默认的 @/* import alias`;

const registrySnippet = `{
  "registries": {
    "@uiora": "${REGISTRY_TEMPLATE}"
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

export default async function DocsPage({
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
        <h1 className="s-h1">安装</h1>
        <p className="s-lede">
          uiora 通过 shadcn registry 分发：命令把组件源码复制进你的项目，
          之后它就是你自己的代码。支持 Next.js App Router 与 Vite。
        </p>
      </div>

      <DocSection id="requirements" title="环境要求">
        <ul className="s-list">
          <li>React 19.2+ 与 TypeScript，推荐开启 strict。</li>
          <li>Node.js 24 或更高版本，shadcn CLI 需要 Node 运行环境。</li>
          <li>
            项目配置了 <code>@/*</code> 路径别名；Next.js 默认提供，Vite 按下文配置。
          </li>
          <li>
            <strong>不需要 Tailwind。</strong>uiora 使用 CSS Modules 与 CSS
            变量，任何 React 项目都可以接入。
          </li>
        </ul>
      </DocSection>

      <DocSection id="next" title="Next.js">
        <p className="s-body">
          新建项目时保留默认的 <code>@/*</code> import alias；已有项目跳过创建，
          直接确认 tsconfig 的别名配置即可。
        </p>
        <CodeBlock code={nextSnippet} language="bash" />
      </DocSection>

      <DocSection id="vite" title="Vite">
        <p className="s-body">
          Vite 需要让 TypeScript 与打包器都认识 <code>@/*</code> 别名。下面的配置假设
          源码在 src/ 下，如果项目没有 src/，把路径改成项目根目录。
        </p>
        <CodeBlock code={tsconfigSnippet} language="json" />
        <CodeBlock code={viteSnippet} language="ts" />
      </DocSection>

      <DocSection id="registry" title="登记 registry">
        <p className="s-body">
          在项目根目录的 <code>components.json</code> 中登记 <code>@uiora</code>。
          shadcn CLI 会用这个地址查找条目和它依赖的其他组件。
        </p>
        <CodeBlock code={registrySnippet} language="json" filename="components.json" />
      </DocSection>

      <DocSection
        id="foundation"
        title="安装 foundation"
        description="每个项目只装一次 token 层；后续安装组件不会覆盖你改过的 token。"
      >
        <p className="s-body">
          foundation.css 提供全部语义 token、基础排版与键盘焦点环，然后在根布局或
          全局样式里导入一次。
        </p>
        <InstallCommand command={installCommandFor("foundation")} />
        <CodeBlock code={foundationSnippet} language="tsx" />
      </DocSection>

      <DocSection
        id="install"
        title="安装组件"
        description="同一件事的两种做法：CLI 自动处理落点与依赖，Manual 让你逐文件复制。"
      >
        <p className="s-body">
          每个组件落在 components/uiora/ 下自己的目录里，源码与样式同名相邻，
          导入时带上目录名。CLI 会按条目声明安装 npm 包和其他注册表依赖。
        </p>
        <Tabs defaultValue="cli">
          <TabsList aria-label="安装方式">
            <TabsTrigger value="cli">CLI</TabsTrigger>
            <TabsTrigger value="manual">Manual</TabsTrigger>
          </TabsList>
          <TabsContent value="cli">
            <p className="s-body">用 shadcn CLI 一次安装一个或多个组件：</p>
            <InstallCommand command={installCommandFor("button", "action-button", "dropdown-menu")} />
            <CodeBlock code={componentSnippet} language="tsx" />
          </TabsContent>
          <TabsContent value="manual">
            <p className="s-body">
              打开详情页的「查看源码」获取条目 JSON，例如 <a href={registryItemUrl("button")}>button.json</a>。
              把每个 <code>files[].content</code> 写到 <code>files[].target</code>，
              用包管理器安装 <code>dependencies</code> 中的 npm 包。
            </p>
            <p className="s-body">
              对 <code>registryDependencies</code> 中的每个 <code>@uiora/&lt;name&gt;</code>，
              将安装名代入 <code>{REGISTRY_TEMPLATE}</code>，递归复制文件并安装依赖。
              最后在根布局导入一次 <a href={registryItemUrl("foundation")}>foundation</a> 的 CSS。
            </p>
          </TabsContent>
        </Tabs>
      </DocSection>

      <DocSection id="theme" title="切换主题">
        <p className="s-body">
          data-theme 控制深浅，data-accent 控制强调色，八个可选值：neutral、
          violet、blue、green、amber、orange、coral、rose。
        </p>
        <CodeBlock code={themeSnippet} language="html" />
      </DocSection>

      <DocSection id="fonts" title="字体（可选）">
        <p className="s-body">
          foundation.css 直接使用 --font-geist 与 --font-inter，缺失时会退回系统字体。
          用 next/font 注入这两个变量就能拿到设计稿里的字形；Vite 项目可以用
          @fontsource 或在全局 CSS 里声明同名的字体变量。
        </p>
        <CodeBlock code={fontSnippet} language="tsx" />
      </DocSection>

      <DocSection id="conventions" title="约定">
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
          下一步：<Link href={localePath(locale, "/components")}>挑一个组件</Link>
          ，看
          <Link href={localePath(locale, "/docs/theming")}> 主题与 token</Link>
          ，或
          <Link href={localePath(locale, "/docs/accessibility")}>
            {" "}
            可访问性约定
          </Link>
          。从 shadcn/ui 迁移过来，直接看
          <Link href={localePath(locale, "/docs/ai#migration-skill")}>
            {" "}
            迁移 Skill
          </Link>
          。
        </p>
      </DocSection>
      </SourceLanguage>
    </DocsShell>
  );
}
