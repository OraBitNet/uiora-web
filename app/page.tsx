import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/uiora/button/button";
import { InstallCommand } from "@/components/site/code-block";
import { componentItems } from "@/content/generated/registry";
import { siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SITE = siteUrl();

const SOFTWARE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "uiora",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  description:
    "一套语义化 token、CSS Modules 与可复制的 React 组件，通过 shadcn registry 分发。",
  url: SITE,
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
};

const byName = new Map(componentItems.map((item) => [item.name, item]));

function pick(names: string[]) {
  return names
    .map((name) => byName.get(name))
    .filter((item): item is (typeof componentItems)[number] => Boolean(item));
}

const FEATURED = pick([
  "button",
  "dialog",
  "select",
  "date-picker",
  "toast-stack",
  "sortable-data-table",
]);

const DATA_ITEMS = pick([
  "line-chart",
  "bar-chart",
  "donut-chart",
  "sparkline",
  "activity-heatmap",
  "usage-meter",
]);

const FAQ = [
  {
    question: "怎么添加一个组件？",
    answer:
      "在组件页复制安装命令，或在 components.json 里登记 registry 后运行 npx shadcn@latest add @uiora/<name>。源码会落到 components/uiora/ 对应目录，随你的仓库一起提交。",
  },
  {
    question: "安装之后还能升级吗？",
    answer:
      "可以。升级是重新执行安装命令并手动合并差异，不会在构建时覆盖你的修改。每个组件的依赖与文件清单都写在 registry 里，先看清楚再合并。",
  },
  {
    question: "免费和 Pro 有什么区别？",
    answer:
      "免费组件以 MIT 许可发布，不需要账号。Pro 组件通过授权令牌按需发放源码，覆盖更复杂的图表、区块与整屏场景；已下载的源码永久可用，退款后停止后续升级与 MCP 访问。",
  },
  {
    question: "为什么不用 Tailwind？",
    answer:
      "组件只消费 foundation.css 里的语义 token，样式用 CSS Modules 表达。主题切换只改 html 上的一个属性，深色与八种强调色都不需要在组件里写分支。",
  },
  {
    question: "AI 工具能直接用吗？",
    answer:
      "可以。站点提供 MCP 服务器（Beta）、llms.txt 索引，以及每个组件页的 Markdown 版本；Claude Code、Cursor、VS Code、Codex 等客户端都能先检索、再阅读、最后一条命令安装。",
  },
];

function Showcase({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: (typeof componentItems)[number][];
}) {
  return (
    <section className="s-home-section">
      <div className="s-home-section-head">
        <div>
          <h2 className="s-h2">{title}</h2>
          <p className="s-body">{description}</p>
        </div>
        <Link href="/components" className="s-home-link">
          全部组件
          <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
        </Link>
      </div>
      <div className="s-home-grid">
        {items.map((item) => (
          <Link
            key={item.name}
            href={`/components/${item.name}`}
            className="s-home-card"
          >
            <span className="s-home-card-tag">{item.category}</span>
            <span className="s-home-card-title">{item.title}</span>
            <span className="s-home-card-desc">
              {item.descriptionZh ?? item.description}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const categoryCount = new Set(componentItems.map((item) => item.category)).size;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_JSON_LD) }}
      />
      <div className="s-wrap">
        <section className="s-home-hero">
          <p className="s-home-eyebrow">React 组件库 · shadcn registry</p>
          <h1 className="s-display s-home-title">
            组件装进你的仓库，
            <br />
            AI 与团队都能直接改
          </h1>
          <p className="s-lede">
            {componentItems.length} 个组件、{categoryCount} 个分类，源码通过 shadcn CLI
            落到项目里。语义 token 决定外观，键盘与减弱动效从一开始就写在组件里。
          </p>
          <InstallCommand command="npx shadcn@latest add @uiora/button" />
          <div className="s-home-actions">
            <Button asChild>
              <Link href="/components">浏览组件</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/docs">阅读文档</Link>
            </Button>
          </div>
          <dl className="s-home-stats">
            <div>
              <dt>组件</dt>
              <dd>{componentItems.length}</dd>
            </div>
            <div>
              <dt>分类</dt>
              <dd>{categoryCount}</dd>
            </div>
            <div>
              <dt>许可</dt>
              <dd>MIT</dd>
            </div>
          </dl>
        </section>

        <Showcase
          title="常用组件，已经打磨完"
          description="按钮、弹层、选择与表格都带完整的键盘行为、加载态与空状态，拿来就能放进真实产品。"
          items={FEATURED}
        />

        <Showcase
          title="图表与数据"
          description="从折线、柱状到热力图与用量表，共享同一套坐标、图例与提示规则，细节不会各自为政。"
          items={DATA_ITEMS}
        />

        <section className="s-home-section">
          <div className="s-home-section-head">
            <div>
              <h2 className="s-h2">从终端，或交给 AI</h2>
              <p className="s-body">
                一条命令把源码装进项目；连上 MCP 服务器后，编码 agent 会先检索、再阅读、最后自己安装。
              </p>
            </div>
            <Link href="/docs/ai" className="s-home-link">
              AI 与 MCP
              <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
            </Link>
          </div>
          <div className="s-home-duo">
            <div className="s-home-panel">
              <h3 className="s-h3">shadcn CLI</h3>
              <p className="s-small">一条命令，源码落在你的仓库。</p>
              <InstallCommand command="npx shadcn@latest add @uiora/button" />
            </div>
            <div className="s-home-panel">
              <h3 className="s-h3">MCP 服务器（Beta）</h3>
              <p className="s-small">
                Cursor 与 VS Code 可一键安装；Claude Code、Codex 用一条命令接入。
              </p>
              <InstallCommand command="claude mcp add --transport http uiora https://ui.orabit.net/api/mcp" />
              <Link href="/docs/ai#mcp-install" className="s-home-link">
                查看全部安装方式
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </section>

        <section className="s-home-section">
          <h2 className="s-h2">免费核心，Pro 按需</h2>
          <p className="s-body">
            日常界面需要的组件保持免费与 MIT 许可；更复杂的图表、区块与整屏场景放在 Pro，授权后按令牌发放源码。
          </p>
          <div className="s-home-duo">
            <div className="s-home-panel">
              <span className="s-home-card-tag">免费</span>
              <h3 className="s-h3">{componentItems.length} 个组件</h3>
              <p className="s-small">
                MIT 许可，不需要账号。安装后代码归你所有，可以任意修改与再分发。
              </p>
              <Link href="/components" className="s-home-link">
                浏览组件
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
            <div className="s-home-panel">
              <span className="s-home-card-tag">Pro</span>
              <h3 className="s-h3">一次性买断</h3>
              <p className="s-small">
                按账户或团队授权，令牌换取源码；退款后停止后续升级与 MCP 访问，
                已下载的源码仍归你所有。
              </p>
              <Link href="/account" className="s-home-link">
                查看套餐与购买
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </section>

        <section className="s-home-section">
          <h2 className="s-h2">常见问题</h2>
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
                <p className="s-small">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="s-home-cta">
          <h2 className="s-h2">从一个组件开始</h2>
          <p className="s-body">在组件页试用，然后一条命令装进项目。</p>
          <div className="s-home-actions">
            <Button asChild>
              <Link href="/components">浏览组件</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/changelog">查看更新日志</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
