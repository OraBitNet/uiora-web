"use client";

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

export const navigationExamples: Record<string, Example[]> = {
  tabs: [
    {
      title: "项目设置",
      code: tabsCode,
      demo: "WorkspaceTabs",
    },
  ],

  breadcrumb: [
    {
      title: "项目层级",
      code: breadcrumbCode,
      demo: "ProjectBreadcrumb",
    },
  ],

  pagination: [
    {
      title: "项目分页",
      code: paginationCode,
      demo: "ProjectPagination",
    },
  ],

  "mega-menu-morph": [
    {
      title: "站点页头",
      code: megaMenuCode,
      demo: "SiteHeader",
      block: true,
    },
  ],

  "toc-progress": [
    {
      title: "文章目录",
      code: tocProgressCode,
      demo: "ArticleToc",
      block: true,
    },
  ],
};
