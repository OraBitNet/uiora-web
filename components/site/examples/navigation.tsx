"use client";

import * as React from "react";
import {
  BookOpen,
  ChevronRight,
  CreditCard,
  FileText,
  Repeat,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

import { Switch } from "@/components/uiora/switch/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/uiora/tabs/tabs";
import { Breadcrumb } from "@/components/uiora/breadcrumb/breadcrumb";
import { Pagination } from "@/components/uiora/pagination/pagination";
import {
  MegaMenuMorph,
  type MegaMenuItem,
} from "@/components/uiora/mega-menu-morph/mega-menu-morph";
import {
  TocProgress,
  type TocProgressItem,
} from "@/components/uiora/toc-progress/toc-progress";


import type { Example } from "./types";

const tabsCode = `<Tabs defaultValue="overview">
  <TabsList aria-label="工作区视图">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="activity">动态</TabsTrigger>
    <TabsTrigger value="settings">设置</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">这个工作区的概况与当前健康状态。</TabsContent>
  <TabsContent value="activity">最近 24 小时的部署、告警与权限变更。</TabsContent>
  <TabsContent value="settings">成员、通知与计费的默认值。</TabsContent>
</Tabs>`;

const breadcrumbCode = `<Breadcrumb
  items={trail.map((label, index) => ({
    label,
    onClick: index < trail.length - 1
      ? () => setTrail(trail.slice(0, index + 1))
      : undefined,
  }))}
/>`;

const paginationCode = `<p>
  显示项目 <span>{range}</span>
</p>
<Pagination page={page} pageCount={5} onPageChange={setPage} label="项目分页" />`;

const megaMenuCode = `<MegaMenuMorph
  items={items}
  brand={{ name: "Northwind", mark: <SiteMark /> }}
  actions={[
    { label: "登录", href: "#sign-in", variant: "quiet" },
    { label: "开始使用", href: "#start", variant: "primary" },
  ]}
  current={current}
  onNavigate={destination => {
    if (destination.section) setCurrent(destination.section);
    setVisit(\`前往 \${destination.label}\`);
  }}
/>`;

const tocProgressCode = `<TocProgress
  items={items}
  scrollContainer={articleRef}
  offset={24}
  readingTime={7}
  title="本页内容"
  formatTimeLeft={minutes => \`还剩 \${minutes} 分钟\`}
  doneLabel="读完了"
/>`;

function TabsDemo() {
  return (
    <div className="s-nav-tabs-preview">
      <Tabs defaultValue="overview">
        <TabsList aria-label="工作区视图">
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="activity">动态</TabsTrigger>
          <TabsTrigger value="settings">设置</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="s-nav-caption">这个工作区的概况与当前健康状态。</p>
        </TabsContent>
        <TabsContent value="activity">
          <p className="s-nav-caption">最近 24 小时的部署、告警与权限变更。</p>
        </TabsContent>
        <TabsContent value="settings">
          <p className="s-nav-caption">成员、通知与计费的默认值。</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const breadcrumbTree: Record<string, string[]> = {
  项目: ["Arc 发布", "增长实验", "计费改版"],
  "Arc 发布": ["设计评审", "发布说明"],
  设计评审: ["动效调整", "终稿文案"],
};

function BreadcrumbDemo() {
  const [trail, setTrail] = React.useState(["项目", "Arc 发布", "设计评审"]);
  const current = trail[trail.length - 1];
  const pages = breadcrumbTree[current] ?? [];
  return (
    <div className="s-nav-breadcrumb">
      <div className="s-nav-bc-frame">
        <div className="s-nav-bc-frame-inner">
          <Breadcrumb
            items={trail.map((label, index) => ({
              label,
              onClick: index < trail.length - 1 ? () => setTrail(trail.slice(0, index + 1)) : undefined,
            }))}
          />
        </div>
      </div>
      <div className="s-nav-bc-pages">
        {pages.length > 0 ? (
          <ul className="s-nav-bc-list" aria-label={`${current}中的页面`}>
            {pages.map((page) => (
              <li key={page}>
                <button type="button" className="s-nav-bc-row" onClick={() => setTrail([...trail, page])}>
                  <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{page}</span>
                  <ChevronRight size={16} strokeWidth={1.75} className="s-nav-bc-chevron" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="s-nav-bc-empty">{current}中没有页面</p>
        )}
      </div>
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(2);
  const pageSize = 10;
  const range = `${(page - 1) * pageSize + 1}–${page * pageSize}`;
  return (
    <div className="s-nav-pager-preview">
      <div className="s-nav-pager-stack">
        <p className="s-nav-pager-muted">
          显示项目{" "}
          <span className="s-nav-pager-range">
            <span className="s-nav-pager-sizer" aria-hidden="true">
              00–00
            </span>
            <motion.span
              key={range}
              initial={{ opacity: 0, filter: "blur(2px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.15 }}
            >
              {range}
            </motion.span>
          </span>
        </p>
        <Pagination page={page} pageCount={5} onPageChange={setPage} label="项目分页" />
      </div>
    </div>
  );
}

function SiteMark() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" rx="5" fill="currentColor" />
      <path d="M6.5 7.5h7M10 7.5v6" stroke="var(--background)" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

const megaMenuItems: MegaMenuItem[] = [
  {
    value: "product",
    label: "产品",
    groups: [
      {
        title: "收款",
        links: [
          { label: "结账", description: "46 种货币的托管页面", icon: <CreditCard size={17} />, href: "#checkout" },
          { label: "订阅", description: "周期计费、用量与发票", icon: <Repeat size={17} />, href: "#billing" },
        ],
      },
      {
        title: "运营",
        links: [{ label: "对账", description: "每日结算与流水", href: "#reports" }],
      },
    ],
    feature: {
      title: "欧盟即时结款",
      description: "卖家现在几秒内到账。",
      cta: "查看公告",
      href: "#payouts",
    },
  },
  {
    value: "solutions",
    label: "方案",
    groups: [
      {
        title: "按行业",
        links: [
          { label: "电商", description: "多店铺收款与分账", href: "#retail" },
          { label: "SaaS", description: "席位与用量混合计费", href: "#saas" },
        ],
      },
    ],
  },
  {
    value: "developers",
    label: "开发者",
    groups: [
      {
        title: "文档",
        links: [
          { label: "快速开始", icon: <Zap size={17} />, href: "#quickstart" },
          { label: "API 参考", icon: <BookOpen size={17} />, href: "#api" },
        ],
      },
    ],
    footer: (
      <span className="s-mm-status">
        <i aria-hidden="true" />
        所有系统运行正常
        <span className="s-mm-status-meta">更新于 2 分钟前</span>
      </span>
    ),
  },
  { value: "pricing", label: "定价", href: "#pricing" },
];

function MegaMenuDemo() {
  const [current, setCurrent] = React.useState("product");
  const [visit, setVisit] = React.useState("选择页头中的任意目的地");
  const [safeArea, setSafeArea] = React.useState(false);
  return (
    <div className="s-mm-demo">
      <div className="s-mm-window">
        <MegaMenuMorph
          items={megaMenuItems}
          brand={{ name: "Northwind", mark: <SiteMark /> }}
          actions={[
            { label: "登录", href: "#sign-in", variant: "quiet" },
            { label: "开始使用", href: "#start", variant: "primary" },
          ]}
          current={current}
          showSafeArea={safeArea}
          onNavigate={(destination) => {
            if (destination.section) setCurrent(destination.section);
            setVisit(`前往 ${destination.label}`);
          }}
        />
        <div className="s-mm-page">
          <h3 className="s-mm-title">用 46 种货币收款，按你的货币结算</h3>
          <p className="s-mm-lead">结账、订阅与分账共用一套集成，风控评分与对账开箱可用。</p>
          <p className="s-mm-visit" aria-live="polite">
            <motion.span
              key={visit}
              className="s-mm-visit-text"
              initial={{ opacity: 0, filter: "blur(2px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.15 }}
            >
              {visit}
            </motion.span>
          </p>
        </div>
      </div>
      <div className="s-mm-controls">
        <Switch checked={safeArea} onCheckedChange={setSafeArea} label="显示安全三角" />
        <span className="s-mm-hint">斜着从菜单移向链接，或用 Tab 进入后以方向键操作</span>
      </div>
    </div>
  );
}

const tocItems: TocProgressItem[] = [
  { id: "toc-why", label: "为什么关注冷启动" },
  { id: "toc-measure", label: "测量启动过程" },
  { id: "toc-trace", label: "追踪每个阶段", level: 2 },
  { id: "toc-phases", label: "时间花在哪里", level: 2 },
  { id: "toc-resolve", label: "模块解析", level: 3 },
  { id: "toc-lazy", label: "按需加载" },
  { id: "toc-split", label: "拆分产物", level: 2 },
  { id: "toc-result", label: "结果" },
];

const tocSections: { id: string; level: 1 | 2 | 3; title: string; body: string[]; code?: string }[] = [
  {
    id: "toc-why",
    level: 1,
    title: "为什么关注冷启动",
    body: [
      "每次结账都会在支付面板出现前运行一次定价函数。热实例上它 38 毫秒就返回，冷实例在第 95 百分位要 1.9 秒，而三月里有九分之一的请求落在冷实例上。",
      "慢请求并不是均匀分布的。它们集中在一次发布后的第一次结账，以及夜间休眠的区域，恰好是商家最可能在看着的时候。",
    ],
  },
  {
    id: "toc-measure",
    level: 1,
    title: "测量启动过程",
    body: [
      "看不见就修不好，所以第一周全部用来加追踪。每个实例现在上报四个时间点：进程启动、运行时就绪、首个 import 解析完成、首个响应写出。",
      "我们对每一个冷请求采样，三天就拿到了四万次启动，足够按区域、发布与内存规格拆分。",
    ],
  },
  {
    id: "toc-trace",
    level: 2,
    title: "追踪每个阶段",
    body: ["时间点写进已有的请求日志，而不是新开管道。这样改动只有四十行，还能在同一条查询里对比冷热请求。"],
  },
  {
    id: "toc-phases",
    level: 2,
    title: "时间花在哪里",
    body: [
      "运行时启动只占 180 毫秒。其余几乎都在我们自己的代码运行之前：解析并求值 1400 个模块，大多是被两个只调用一次就再没用过的 SDK 拖进来的。",
      "内存规格几乎不重要。翻倍只换来 90 毫秒，说明启动在等文件系统而不是处理器。",
    ],
  },
  {
    id: "toc-resolve",
    level: 3,
    title: "模块解析",
    body: ["仅解析就花了 610 毫秒，因为每次 import 都要向上翻六层目录找包清单。把函数打成单文件后这段路彻底消失。"],
    code: `boot.mark("runtime-ready");
const pricing = await import("./pricing");
boot.mark("first-import");`,
  },
  {
    id: "toc-lazy",
    level: 1,
    title: "按需加载",
    body: ["打包解决了查找，但求值仍然慢。答案是不要在请求可能用不到的地方做求值。"],
  },
  {
    id: "toc-split",
    level: 2,
    title: "拆分产物",
    body: ["入口从 2.3 MB 降到 190 KB，税务、汇率与风控拆成三个分块，五次结账里只有一次会用到。"],
  },
  {
    id: "toc-result",
    level: 1,
    title: "结果",
    body: [
      "冷启动在第 95 百分位从 1.9 秒降到 740 毫秒，减少 61%，冷实例承担的请求从九分之一降到四十分之一，热请求的延迟没有变化。",
      "发布后首次请求的结账放弃率在一个月里从 6.1% 降到 4.4%。",
    ],
  },
];

function TocProgressDemo() {
  const articleRef = React.useRef<HTMLElement>(null);
  return (
    <div className="s-toc-demo">
      <section className="s-toc-article" ref={articleRef} aria-label="文章">
        <article className="s-toc-content">
          <header className="s-toc-header">
            <h3 className="s-toc-title">我们把结账冷启动缩短了 61%</h3>
            <p className="s-toc-byline">平台团队 · 2026 年 9 月 18 日</p>
          </header>
          {tocSections.map((section) => (
            <section key={section.id} className="s-toc-section" data-level={section.level}>
              {section.level === 1 ? (
                <h4 id={section.id} className="s-toc-heading">
                  {section.title}
                </h4>
              ) : section.level === 2 ? (
                <h5 id={section.id} className="s-toc-heading">
                  {section.title}
                </h5>
              ) : (
                <h6 id={section.id} className="s-toc-heading">
                  {section.title}
                </h6>
              )}
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.code ? (
                <pre className="s-toc-code">
                  <code>{section.code}</code>
                </pre>
              ) : null}
            </section>
          ))}
        </article>
      </section>
      <aside className="s-toc-aside">
        <TocProgress
          items={tocItems}
          scrollContainer={articleRef}
          offset={24}
          readingTime={7}
          title="本页内容"
          formatTimeLeft={(minutes) => `还剩 ${minutes} 分钟`}
          doneLabel="读完了"
        />
      </aside>
    </div>
  );
}

export const navigationExamples: Record<string, Example[]> = {
  tabs: [
    {
      title: "项目设置",
      code: tabsCode,
      node: <TabsDemo />,
    },
  ],

  breadcrumb: [
    {
      title: "项目层级",
      code: breadcrumbCode,
      node: <BreadcrumbDemo />,
    },
  ],

  pagination: [
    {
      title: "项目分页",
      code: paginationCode,
      node: <PaginationDemo />,
    },
  ],

  "mega-menu-morph": [
    {
      title: "站点页头",
      code: megaMenuCode,
      node: <MegaMenuDemo />,
      block: true,
    },
  ],

  "toc-progress": [
    {
      title: "文章目录",
      code: tocProgressCode,
      node: <TocProgressDemo />,
      block: true,
    },
  ],

};
