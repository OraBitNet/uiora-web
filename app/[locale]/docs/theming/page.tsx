import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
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
  return pageMetadata(locale, "/docs/theming", {
    title: t("pages.themingTitle"),
    description: t("pages.themingDescription"),
  });
}

const TOC = [
  { id: "switches", label: "两个开关" },
  { id: "colors", label: "颜色角色" },
  { id: "dark-mode", label: "深色模式" },
  { id: "typography", label: "字体与排版" },
  { id: "scale", label: "间距、圆角与动效" },
  { id: "override", label: "覆盖方式" },
];

const themeSnippet = `<html lang="zh-CN" data-theme="light" data-accent="neutral">`;

const overrideSnippet = `:root {
  /* 自定义强调色：四个角色一起覆盖 */
  --accent: #7747ff;
  --accent-strong: #5528ce;
  --accent-subtle: rgb(119 71 255 / 0.13);
  --accent-foreground: var(--background);
}`;

const importSnippet = `/* 先加载你自己的 theme，再加载 foundation，语义角色才会生效 */
@import "./theme.css";
@import "@/components/uiora/foundation.css";`;

const themeScriptSnippet = `const themeScript = \`try {
  const saved = localStorage.getItem("uiora-theme");
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
} catch {}\`;`;

const darkOverrideSnippet = `:root[data-theme="dark"] {
  --accent: #7dd3fc;
  --accent-strong: #bae6fd;
  --accent-subtle: rgb(125 211 252 / 0.16);
}`;

const COLORS = [
  { name: "--background", note: "页面底色" },
  { name: "--surface", note: "卡片、输入框" },
  { name: "--surface-raised", note: "浮层、菜单" },
  { name: "--surface-muted", note: "次级区域与 hover" },
  { name: "--foreground", note: "主要文字" },
  { name: "--text-secondary", note: "说明文字" },
  { name: "--text-muted", note: "占位与辅助" },
  { name: "--border", note: "默认分割线" },
  { name: "--border-strong", note: "输入框边框" },
  { name: "--accent", note: "强调与主操作" },
  { name: "--accent-strong", note: "强调的按下与 hover" },
  { name: "--accent-subtle", note: "强调底色" },
  { name: "--success", note: "成功" },
  { name: "--warning", note: "需要关注" },
  { name: "--danger", note: "失败与破坏性操作" },
];

const foundationCss = readFileSync(
  path.join(process.cwd(), "components", "uiora", "foundation.css"),
  "utf8",
);

function tokenValue(name: string) {
  const match = foundationCss.match(new RegExp(`--${name}:\\s*([^;]+);`));
  return match?.[1].trim() ?? "—";
}

const SCALE_TOKENS = [
  { name: "radius-sm", note: "小标签与紧凑控件" },
  { name: "radius-control", note: "输入框与控件" },
  { name: "radius-panel", note: "浮层与面板" },
  { name: "radius-surface", note: "卡片与大容器" },
  { name: "duration-fast", note: "hover、颜色与小状态变化" },
  { name: "duration-standard", note: "面板与菜单" },
  { name: "duration-considered", note: "少见的入场揭示" },
];

export default async function ThemingPage({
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
        <h1 className="s-h1">主题与 token</h1>
        <p className="s-lede">
          组件里没有一处十六进制颜色。颜色、字体、间距、圆角与动效都是
          foundation.css 里的语义角色，主题只是同一组角色的另一次赋值。
        </p>
      </div>

      <DocSection id="switches" title="两个开关">
        <p className="s-body">
          data-theme 控制浅色与深色，data-accent 控制强调色。八个强调色：
          neutral、violet、blue、green、amber、orange、coral、rose；不设置
          data-accent 时默认使用 blue。
        </p>
        <CodeBlock code={themeSnippet} />
        <p className="s-small">
          深色值是为深色单独调过的，不是把浅色反相。运行时切换只需要改 html 上的属性，
          不需要重新挂载组件。
        </p>
      </DocSection>

      <DocSection id="colors" title="颜色角色">
        <p className="s-body">
          组件只引用角色名。要改颜色，改角色，不要覆盖组件内部的类名。
          下方色块直接读取当前主题的变量值，切换深浅色会同步变化。
        </p>
        <div className="s-swatches">
          {COLORS.map((token) => (
            <div className="s-swatch" key={token.name}>
              <span
                className="s-swatch-chip"
                style={{ background: `var(${token.name})` }}
                aria-hidden="true"
              />
              <span className="s-swatch-name">{token.name}</span>
              <span className="s-small">{token.note}</span>
            </div>
          ))}
        </div>
        <div className="s-table-wrap">
          <table className="s-table">
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">用途</th>
              </tr>
            </thead>
            <tbody>
              {COLORS.map((token) => (
                <tr key={token.name}>
                  <td>
                    <code>{token.name}</code>
                  </td>
                  <td>{token.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="dark-mode" title="深色模式">
        <p className="s-body">
          深色不是把浅色反相，而是为深色单独调过的一组值。把 data-theme 写在 html
          上，并在首次绘制前执行主题脚本，避免先闪一帧白色再切换。
        </p>
        <CodeBlock code={themeScriptSnippet} />
        <p className="s-small">
          自定义品牌色时，深色值必须单独声明；只改浅色会让深色模式回落到默认强调色。
        </p>
        <CodeBlock code={darkOverrideSnippet} />
      </DocSection>

      <DocSection id="typography" title="字体与排版">
        <div className="s-stack">
          <p className="s-body">
            --font-body 用于正文，--font-display 用于标题，--font-mono 用于代码。
            前两者优先读取 --font-inter 与 --font-geist，缺失时退回系统字体。
          </p>
          <p className="s-body">
            字号从 --text-xs 到 --text-5xl，行高用 --leading-*，字距用 --tracking-*。
            不要在业务样式里写 13px 这样的固定字号。
          </p>
        </div>
      </DocSection>

      <DocSection id="scale" title="间距、圆角与动效">
        <div className="s-stack">
          <p className="s-body">
            间距是 4px 网格：--space-1 到 --space-16。控件高度分
            --control-height-xs / sm / md / lg 四档。
          </p>
          <p className="s-body">
            圆角按同心关系分四档：--radius-sm、--radius-control、--radius-panel、
            --radius-surface。下表数值直接读取 foundation.css，不在文档里重复维护。
          </p>
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">Token</th>
                  <th scope="col">当前值</th>
                  <th scope="col">用途</th>
                </tr>
              </thead>
              <tbody>
                {SCALE_TOKENS.map((token) => (
                  <tr key={token.name}>
                    <td>
                      <code>--{token.name}</code>
                    </td>
                    <td>
                      <code>{tokenValue(token.name)}</code>
                    </td>
                    <td>{token.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="s-body">
            动效过渡以 --duration-fast、--duration-standard、--duration-considered
            为主，缓动用 --ease-standard / --ease-enter / --ease-exit；按钮族另外使用
            --duration-spring 与 --ease-spring。所有动画都必须有
            prefers-reduced-motion 分支。
          </p>
        </div>
      </DocSection>

      <DocSection id="override" title="覆盖方式">
        <p className="s-body">
          在自己的主题样式里覆盖 token，并确保 foundation.css 在它之后加载。
          只改角色值，不改组件文件。
        </p>
        <CodeBlock code={overrideSnippet} />
        <p className="s-body">
          强调色由 data-accent 提供八种预设；需要自定义时，同时覆盖 --accent、
          --accent-strong、--accent-subtle 与 --accent-foreground 四个角色。
        </p>
        <CodeBlock code={importSnippet} />
        <p className="s-small">
          想看每个 token 的实际效果：
          <Link href={localePath(locale, "/design")}>打开设计页</Link>。
        </p>
      </DocSection>
      </SourceLanguage>
    </DocsShell>
  );
}
