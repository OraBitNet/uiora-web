import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { motionTokens } from "@/components/uiora/lib/motion-tokens";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { SourceLanguage } from "@/components/site/source-language";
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
  return pageMetadata(locale, "/docs/motion", {
    title: t("pages.motionTitle"),
    description: t("pages.motionDescription"),
  });
}

const TOC = [
  { id: "principles", label: "原则" },
  { id: "springs", label: "弹簧预设" },
  { id: "css", label: "时长与缓动" },
  { id: "usage", label: "使用方式" },
  { id: "reduced-motion", label: "减弱动效" },
];

const CSS_TOKENS = [
  { name: "duration-fast", usage: "hover、颜色与小状态变化" },
  { name: "duration-exit", usage: "退出比进入更快" },
  { name: "duration-standard", usage: "面板与菜单" },
  { name: "duration-considered", usage: "少见的入场揭示" },
  { name: "ease-standard", usage: "默认的界面过渡" },
  { name: "ease-enter", usage: "元素进入视口" },
  { name: "ease-spring", usage: "配合 duration-spring 的柔和落位" },
];

const foundationCss = readFileSync(
  path.join(process.cwd(), "components", "uiora", "foundation.css"),
  "utf8",
);

function tokenValue(name: string) {
  const match = foundationCss.match(new RegExp(`--${name}:\\s*([^;]+);`));
  return match?.[1].trim() ?? "—";
}

const motionCode = `import { motion, useReducedMotion } from "motion/react";
import { motionTokens } from "@/components/uiora/lib/motion-tokens";

export function Thumb({ on }: { on: boolean }) {
  const reduce = useReducedMotion();

  return (
    <motion.span
      animate={{ x: on ? 20 : 0 }}
      transition={reduce ? { duration: 0 } : motionTokens.spring.snappy}
    />
  );
}`;

const cssCode = `.card {
  transition: background var(--duration-fast) var(--ease-standard);
}`;

const reducedCode = `@media (prefers-reduced-motion: reduce) {
  .panel {
    transition: opacity var(--duration-fast) var(--ease-standard);
  }
}`;

function springValue(value: unknown) {
  const preset = value as {
    stiffness?: number;
    damping?: number;
    visualDuration?: number;
    bounce?: number;
  };
  if (typeof preset.stiffness === "number") {
    return `stiffness ${preset.stiffness}, damping ${preset.damping}`;
  }
  return `visualDuration ${preset.visualDuration}, bounce ${preset.bounce}`;
}

const SPRING_USAGE: Record<string, string> = {
  snappy: "按压、开关、滑块与小型指示器",
  smooth: "面板、高度变化与布局位移，不过冲",
  morph: "共享高亮、形状变化与跟随内容的宽度",
  responsive: "必须紧跟指针的直接操作",
  gentle: "更大的布局变化，节奏平缓",
  resize: "实测尺寸收敛后的控件，约四分之一秒归位",
  collapse: "高度的展开与收起，临界阻尼不过冲",
  roll: "滚动数字与计数器，较长且平滑落位",
};

export default async function MotionPage({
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
        <h1 className="s-h1">动效</h1>
        <p className="s-lede">
          动效只解释因果关系：什么打开了、什么变了、它从哪里来。弹簧预设与
          CSS token 由 foundation 统一提供，组件不写魔法数字。
        </p>
      </div>

      <DocSection id="principles" title="原则">
        <ul className="s-list">
          <li>动效解释因果：什么打开、什么改变、从哪里来。</li>
          <li>只动画 transform 与 opacity；宽高跟随弹簧，不在单帧内跳变。</li>
          <li>每分钟重复多次的操作，例如键盘导航，不做动画。</li>
          <li>每个动画都能被中断，并且都有 reduced motion 分支。</li>
        </ul>
      </DocSection>

      <DocSection id="springs" title="弹簧预设">
        <p className="s-body">
          预设位于 components/uiora/lib/motion-tokens.ts，随组件一起安装。
          下表由该文件的值直接渲染，修改预设后文档自动跟随。
        </p>
        <div className="s-table-wrap">
          <table className="s-table">
            <thead>
              <tr>
                <th scope="col">预设</th>
                <th scope="col">参数</th>
                <th scope="col">用途</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(motionTokens.spring).map(([name, value]) => (
                <tr key={name}>
                  <td>
                    <code>spring.{name}</code>
                  </td>
                  <td>{springValue(value)}</td>
                  <td>{SPRING_USAGE[name] ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="css" title="时长与缓动">
        <p className="s-body">
          CSS 过渡使用 foundation.css 中与弹簧对应的变量。下表的值从该文件读取，
          不在文档里重复维护。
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
              {CSS_TOKENS.map((token) => (
                <tr key={token.name}>
                  <td>
                    <code>--{token.name}</code>
                  </td>
                  <td>
                    <code>{tokenValue(token.name)}</code>
                  </td>
                  <td>{token.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="usage" title="使用方式">
        <p className="s-body">
          Motion 组件读取 motionTokens；纯 CSS 过渡读取 foundation 的时长与缓动变量。
          两者不要互相替代：需要跟随指针或共享布局时用弹簧，颜色与小状态用 CSS。
        </p>
        <CodeBlock code={motionCode} />
        <CodeBlock code={cssCode} />
      </DocSection>

      <DocSection id="reduced-motion" title="减弱动效">
        <p className="s-body">
          用户要求减弱动效时，保留结束状态、焦点与反馈，去掉位移、循环与视差。
          一次短促的透明度变化是可接受的。
        </p>
        <CodeBlock code={reducedCode} />
      </DocSection>
      </SourceLanguage>
    </DocsShell>
  );
}
