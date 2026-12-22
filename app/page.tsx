import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown, MessageSquareText } from "lucide-react";
import { Button } from "@/components/uiora/button/button";
import { CopyButton } from "@/components/uiora/copy-button/copy-button";
import { HomePlayground } from "@/components/site/home-playground";
import { HomeLibrary } from "@/components/site/home-library";
import { McpInstall } from "@/components/site/mcp-install";
import { componentItems, libraryItems } from "@/content/generated/registry";
import { siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description:
    "uiora 是一套通过 shadcn CLI 分发的 React 组件与区块。接上 MCP 后，AI 可以先检索组件、阅读契约，再把源码直接装进你的项目。",
};

const SITE = siteUrl();

const SOFTWARE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "uiora",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  description:
    "一套语义化 token、CSS Modules 与可复制的 React 组件，通过 shadcn registry 分发。AI 可通过 MCP 检索、阅读并安装。",
  url: SITE,
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
};

const byName = new Map(componentItems.map((item) => [item.name, item]));

type ComponentItem = (typeof componentItems)[number];

function requireItem(name: string): ComponentItem {
  const item = byName.get(name);
  if (!item) {
    throw new Error(`首页引用了不存在的组件：${name}`);
  }
  return item;
}

const featured = requireItem("line-chart");

const gallery = [
  ["slider", "controls"],
  ["rating", "controls"],
  ["number-field", "controls"],
  ["sparkline", "data"],
  ["donut-chart", "data"],
  ["bar-chart", "data"],
  ["image-compare", "composition"],
  ["reactions", "composition"],
  ["carousel", "composition"],
] as const;

const galleryItems = gallery.map(([name, group]) => {
  const item = requireItem(name);
  return { name, group, title: item.title };
});

const MCP_PROMPT =
  "用 uiora 做一张访问量折线图，能切换近 7 天和 30 天。请推荐组件并给出安装命令。";

const FAQ = [
  {
    question: "怎么添加一个组件？",
    answer:
      "在组件页复制安装命令，或在 components.json 里登记 registry 后运行 npx shadcn@latest add @uiora/<name>。源码会落到 components/uiora/ 对应目录，随你的仓库一起提交。",
  },
  {
    question: "AI 能直接找到并安装吗？",
    answer:
      "可以。接上 MCP 后，agent 会先检索组件，再读取 Props、可访问性和安装契约，最后生成一条安装命令。MCP、llms.txt 与组件 Markdown 都不需要账号。",
  },
  {
    question: "安装之后还能升级吗？",
    answer:
      "可以。升级是重新执行安装命令并手动合并差异，不会在构建时覆盖你的修改。每个组件的依赖与文件清单都写在 registry 里，先看清楚再合并。",
  },
  {
    question: "这些组件真的全部免费吗？",
    answer:
      "全部组件与区块都以 MIT 许可发布，无需账号。你可以修改源码，保留许可声明后再分发。",
  },
  {
    question: "为什么不用 Tailwind？",
    answer:
      "组件只消费 foundation.css 里的语义 token，样式用 CSS Modules 表达。主题切换只改 html 上的一个属性，深色与八种强调色都不需要在组件里写分支。",
  },
];

export default function HomePage() {
  const blockCount = libraryItems.filter((item) => item.kind === "block").length;
  const componentCount = componentItems.length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_JSON_LD) }}
      />
      <main id="home-main" className="s-home" tabIndex={-1}>
        <section className="s-home-stage" aria-labelledby="home-title">
          <div className="s-home-hero">
            <h1 id="home-title" className="s-home-title">
              让 AI 把界面写进
              <br />
              你的 React 项目
            </h1>
            <p className="s-home-lede">
              {componentCount} 个组件与 {blockCount} 个区块，全部采用 MIT 许可。
              <br />
              用 shadcn CLI 安装，或用 MCP 让 AI 选组件。
            </p>
            <div className="s-home-actions">
              <Button asChild>
                <Link href="/components">浏览组件</Link>
              </Button>
              <Button asChild variant="secondary">
                <a href="#mcp-install">接入 MCP</a>
              </Button>
            </div>
          </div>
          <HomePlayground
            title={featured.title}
            href={`/components/${featured.name}`}
            command={`npx shadcn@latest add https://registry.orabit.net/r/${featured.name}.json`}
          />
        </section>

        <div className="s-home-content">
          <section className="s-home-section">
            <div className="s-home-section-head">
              <h2 className="s-home-h2">精选组件</h2>
              <Link href="/components" className="s-home-link">
                全部 {componentCount} 个组件
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
            <HomeLibrary items={galleryItems} />
          </section>

          <section id="mcp-install" className="s-home-mcp" aria-labelledby="home-mcp-title">
            <div className="s-home-mcp-copy">
              <h2 id="home-mcp-title" className="s-home-h2">
                让 AI 帮你选组件
              </h2>
              <p className="s-home-body">
                接入 uiora MCP 后，AI 可以按需求搜索组件、查阅用法，并生成安装命令。
              </p>
              <Link href="/docs/ai#mcp-install" className="s-home-link">
                查看 MCP 文档
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
            <McpInstall variant="home" />
            <div className="s-home-prompt">
              <div className="s-home-prompt-label">
                <MessageSquareText aria-hidden="true" size={16} strokeWidth={1.8} />
                接入后，试着问 AI
                <CopyButton value={MCP_PROMPT} label="复制提示词" iconOnly variant="plain" />
              </div>
              <p>{MCP_PROMPT}</p>
            </div>
          </section>

          <section className="s-home-public" aria-labelledby="home-public-title">
            <div className="s-home-public-copy">
              <h2 id="home-public-title" className="s-home-h2">
                源码随项目一起维护
              </h2>
              <p className="s-home-body">
                组件、区块、Skill 与 MCP 都无需账号。所有内容以 MIT
                许可发布，安装后可以修改，也可以再分发。
              </p>
            </div>
            <dl className="s-home-public-stats">
              <div>
                <dt>组件</dt>
                <dd>{componentCount}</dd>
              </div>
              <div>
                <dt>区块</dt>
                <dd>{blockCount}</dd>
              </div>
              <div>
                <dt>许可</dt>
                <dd>MIT</dd>
              </div>
            </dl>
          </section>

          <section className="s-home-faq-section" aria-labelledby="home-faq-title">
            <h2 id="home-faq-title" className="s-home-h2">常见问题</h2>
            <div className="s-home-faq">
              {FAQ.map((item) => (
                <details key={item.question} className="s-home-faq-item">
                  <summary>
                    {item.question}
                    <ChevronDown
                      className="s-home-faq-chevron"
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.8}
                    />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="s-home-final" aria-labelledby="home-final-title">
            <div className="s-home-final-glow" aria-hidden="true" />
            <h2 id="home-final-title" className="s-home-final-title">
              选一个组件开始
            </h2>
            <p className="s-home-body">
              浏览预览，复制安装命令，然后在你的项目里继续改。
            </p>
            <div className="s-home-actions">
              <Button asChild>
                <Link href="/components">浏览组件</Link>
              </Button>
              <Button asChild variant="secondary">
                <a href="#mcp-install">接入 MCP</a>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
