import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/uiora/button/button";
import { HomePlayground } from "@/components/site/home-playground";
import { HomeLibrary } from "@/components/site/home-library";
import { componentItems, kindCounts } from "@/content/generated/registry";
import { installCommandFor, siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description:
    "浏览 uiora 的 React 组件、区块、屏幕和 AI 组件，查看交互预览、Props 与代码示例，使用 shadcn CLI 安装源码。",
};

const SITE = siteUrl();

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "uiora",
  description:
    "一套语义化 token、CSS Modules 与可复制的 React 组件，通过 shadcn registry 分发。",
  url: SITE,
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

const FAQ = [
  {
    question: "怎么添加一个组件？",
    answer:
      "先在 components.json 里登记 @uiora，每个项目安装并导入一次 foundation。然后在组件页复制安装命令，源码会放到 components/uiora/ 对应目录。",
  },
  {
    question: "怎么让 AI 查找组件？",
    answer:
      "通过只读 MCP 检索组件、阅读 Props 和接入契约，再让 Agent 生成安装命令。也可以直接读取 llms.txt 中的 Markdown 链接。",
  },
  {
    question: "安装之后还能升级吗？",
    answer:
      "可以。升级是重新执行安装命令并手动合并差异，不会在构建时覆盖你的修改。每个组件的依赖与文件清单都写在 registry 里，先看清楚再合并。",
  },
  {
    question: "可以修改和分发源码吗？",
    answer:
      "可以。全部条目以 MIT 许可发布，分发时请保留版权和许可声明。",
  },
  {
    question: "为什么不用 Tailwind？",
    answer:
      "组件只消费 foundation.css 里的语义 token，样式用 CSS Modules 表达。主题切换只改 html 上的一个属性，深色与八种强调色都不需要在组件里写分支。",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
      />
      <main id="home-main" className="s-home" tabIndex={-1}>
        <section className="s-home-stage" aria-labelledby="home-title">
          <div className="s-home-hero">
            <h1 id="home-title" className="s-home-title">
              uiora 组件文档
            </h1>
            <p className="s-home-lede">
              <span className="s-home-count">
                {kindCounts.component} 个 React 组件
              </span>
              、
              <span className="s-home-count">{kindCounts.block} 个区块</span>、
              <span className="s-home-count">{kindCounts.screen} 个屏幕</span>和{" "}
              <span className="s-home-count">
                {kindCounts.ai} 个 AI 组件
              </span>
              ，附交互预览、Props 和示例代码。
              <br />
              用 shadcn CLI 把源码安装到你的项目。
            </p>
            <div className="s-home-actions">
              <Button asChild>
                <Link href="/components">浏览组件</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/docs">安装指南</Link>
              </Button>
            </div>
          </div>
          <HomePlayground
            title={featured.title}
            href={`/components/${featured.name}`}
            command={installCommandFor(featured.name)}
          />
        </section>

        <div className="s-home-content">
          <section className="s-home-section">
            <div className="s-home-section-head">
              <h2 className="s-home-h2">精选组件</h2>
              <Link href="/components" className="s-home-link">
                全部 {kindCounts.component} 个组件
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
            <HomeLibrary items={galleryItems} />
          </section>

          <section className="s-home-public" aria-labelledby="home-public-title">
            <div className="s-home-public-copy">
              <h2 id="home-public-title" className="s-home-h2">
                源码随项目一起维护
              </h2>
              <p className="s-home-body">
                组件使用 CSS Modules 和语义化 token，安装后可直接修改。通过 MCP 和 Skills，
                编码助手也能查找组件、读取用法并生成安装命令。
              </p>
              <Link href="/docs/ai" className="s-home-link">
                接入 MCP 与 Skills
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
            <dl className="s-home-public-stats">
              <div>
                <dt>组件</dt>
                <dd>{kindCounts.component}</dd>
              </div>
              <div>
                <dt>区块</dt>
                <dd>{kindCounts.block}</dd>
              </div>
              <div>
                <dt>屏幕</dt>
                <dd>{kindCounts.screen}</dd>
              </div>
              <div>
                <dt>AI</dt>
                <dd>{kindCounts.ai}</dd>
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
                <Link href="/docs">安装指南</Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
