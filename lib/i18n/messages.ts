import { LOCALES, SOURCE_LOCALE, type Locale } from "./config.ts";

const zhCNMessages = {
  common: {
    skipToContent: "跳到主要内容",
    openNavigation: "打开导航",
    closeNavigation: "关闭导航",
    primaryNavigation: "主导航",
    github: "GitHub 上的 uiora",
    start: "开始使用",
    language: "语言",
    switchLanguage: "切换语言",
    currentLanguage: "当前语言：{language}",
    breadcrumb: "面包屑",
    copyPage: "复制页面",
    viewSource: "查看源码",
  },
  nav: {
    components: "组件",
    docs: "文档",
    changelog: "更新日志",
    ai: "AI 与 MCP",
  },
  search: {
    trigger: "搜索组件",
    triggerShort: "搜索组件",
    title: "搜索组件",
    description: "按名称、类型或用途查找条目。",
    placeholder: "输入名称、类型或用途",
    listLabel: "组件",
    count: "找到 {count} 个条目",
    empty: "没有匹配的条目",
    select: "↑↓ 选择",
    open: "Enter 打开",
    close: "Esc 关闭",
  },
  theme: {
    light: "切换到浅色模式",
    dark: "切换到深色模式",
    system: "跟随系统",
  },
  sidebar: {
    introduction: "介绍",
    install: "安装",
    theming: "主题",
    motion: "动效",
    accessibility: "可访问性",
    ai: "AI 与 MCP",
    changelog: "更新日志",
    component: "组件",
    block: "区块",
    screen: "屏幕",
    kindAi: "AI",
    siteNavigation: "站点导航",
    siteNavigationCatalog: "站点导航目录",
    expand: "展开侧栏",
    collapse: "收起侧栏",
    docs: "文档",
    noItems: "暂无{kind}。",
    kindsLabel: "条目类型",
    navigation: "文档导航",
    open: "打开目录",
    close: "收起目录",
    sections: "组件分类",
  },
  toc: {
    label: "本页目录",
    title: "本页目录",
    markdown: "查看 Markdown",
  },
  fallback: {
    title: "此页正文尚未提供当前语言的完整适配",
    description:
      "下面保留 {language} 原文。界面、导航和共享事实仍使用当前语言，避免以过期译文替代最新内容。",
  },
  notFound: {
    title: "页面不存在",
    description: "当前地址没有对应页面，可以从文档或组件总览重新进入。",
    eyebrow: "404",
    heading: "这个地址没有内容",
    body: "页面可能已经改名、翻译尚未发布，或地址有误。",
    docs: "阅读文档",
    components: "浏览组件",
  },
  error: {
    eyebrow: "出错了",
    heading: "页面暂时无法渲染",
    body: "可以重试一次；如果问题持续，请稍后再访问或返回文档。",
    retry: "重试",
    docs: "阅读文档",
  },
  footer: {
    summary: "通过 shadcn registry 分发，代码归你所有",
    install: "安装",
    motion: "动效",
    theming: "主题",
    accessibility: "可访问性",
    ai: "AI 与 MCP",
    changelog: "更新日志",
    design: "设计规范",
    components: "组件",
  },
  pages: {
    homeTitle: "uiora：开源 React 组件库",
    homeDescription:
      "浏览 uiora 的 React 组件、区块、屏幕和 AI 组件，查看交互预览、Props 与代码示例，使用 shadcn CLI 安装源码。",
    componentsTitle: "组件",
    componentsDescription: "浏览可按源码安装的 React 组件，查看交互预览、Props 与使用约定。",
    blocksTitle: "区块",
    blocksDescription: "由组件组合而成的完整界面区块，可直接接入现有项目。",
    screensTitle: "屏幕",
    screensDescription: "覆盖完整任务流程的页面级界面，展示组件在真实布局中的组合方式。",
    designTitle: "设计规范",
    designDescription: "查看 uiora 的颜色、间距、排版、圆角与动效 token。",
    docsTitle: "安装",
    docsDescription: "在 Next.js 或其他 React 项目中配置 @uiora 与 foundation，并安装组件源码。",
    introductionTitle: "介绍",
    introductionDescription: "了解 uiora 的分发方式、组件结构和站点约定。",
    themingTitle: "主题",
    themingDescription: "通过语义化 token 定制颜色、强调色和深浅主题。",
    motionTitle: "动效",
    motionDescription: "查看组件动效使用的时长、弹簧与 reduced motion 约定。",
    accessibilityTitle: "可访问性",
    accessibilityDescription: "了解组件键盘交互、朗读语义与减弱动效行为。",
    aiTitle: "AI 与 MCP",
    aiDescription: "使用只读 MCP、Agent Skill 与 Markdown 上下文读取和安装 uiora 组件。",
    changelogTitle: "更新日志",
    changelogDescription: "查看 uiora 组件源码、文档和分发产物的发布日期与变更内容。",
  },
  catalog: {
    count: "{count} 个{kind}",
    empty: "第一批{kind}正在整理中。",
    statusPrefix: "状态：{status}",
    componentsLede:
      "全部以源码形式安装进你的项目。详情页包含预览、可用的属性，以及什么时候不该使用该组件。",
  },
  changelog: {
    all: "全部更新",
    markdown: "Markdown",
    feed: "RSS",
    noHistory: "该条目还没有变更记录。",
    viewAll: "查看全部 {count} 条变更",
    actionNone: "无需操作",
    actionReinstall: "建议重装",
    actionManual: "需要手工合并",
    actionBreaking: "必须处理",
    typeAdded: "新增",
    typeFixed: "修复",
    typeChanged: "变更",
    typeDeps: "依赖",
    typeBreaking: "不兼容",
    typeDocs: "文档",
    kindPlatform: "分发",
    releases: "{count} 个版本",
    changes: "{count} 条变更",
    lede: "每次变更都挂在具体条目上，并标注它是否影响已经安装的代码。需要重装的条目可以直接复制安装命令。",
    empty: "还没有更新记录。下一次 registry 发布后，这里会显示按日期分组的变更。",
    releaseLede: "该次更新的变更记录。",
    releaseNav: "更新切换",
    releaseTitle: "{id} 更新日志",
    releaseDescription: "uiora {id} 的完整变更记录。",
    componentTitle: "{name} 更新日志",
    componentDescription: "{name} 在 uiora 各次更新中的变更记录。",
    componentLede: "只列出挂在该组件上的变更，按日期从新到旧排列。",
    componentEmpty: "该组件还没有变更记录。下一次 registry 发布后，这里会显示它涉及的更新。",
  },
  home: {
    title: "uiora 组件文档",
    intro:
      "{components, plural, other {# 个 React 组件}}、{blocks, plural, other {# 个区块}}、{screens, plural, other {# 个屏幕}}和 {ai, plural, other {# 个 AI 组件}}，附交互预览、Props 和示例代码。",
    installLine: "用 shadcn CLI 把源码安装到你的项目。",
    browse: "浏览组件",
    install: "安装指南",
    featured: "精选组件",
    allComponents: "全部 {count} 个组件",
    sourceTitle: "源码随项目一起维护",
    sourceBody:
      "组件使用 CSS Modules 和语义化 token，安装后可直接修改。通过 MCP 和 Skills，编码助手也能查找组件、读取用法并生成安装命令。",
    aiLink: "接入 MCP 与 Skills",
    faqTitle: "常见问题",
    faqQ1: "怎么添加一个组件？",
    faqA1:
      "先在 components.json 里登记 @uiora，每个项目安装并导入一次 foundation。然后在组件页复制安装命令，源码会放到 components/uiora/ 对应目录。",
    faqQ2: "怎么让 AI 查找组件？",
    faqA2:
      "通过只读 MCP 检索组件、阅读 Props 和接入契约，再让 Agent 生成安装命令。也可以直接读取 llms.txt 中的 Markdown 链接。",
    faqQ3: "安装之后还能升级吗？",
    faqA3:
      "可以。升级是重新执行安装命令并手动合并差异，不会在构建时覆盖你的修改。每个组件的依赖与文件清单都写在 registry 里，先看清楚再合并。",
    faqQ4: "可以修改和分发源码吗？",
    faqA4: "可以。全部条目以 MIT 许可发布，分发时请保留版权和许可声明。",
    faqQ5: "为什么不用 Tailwind？",
    faqA5:
      "组件只消费 foundation.css 里的语义 token，样式用 CSS Modules 表达。主题切换只改 html 上的一个属性，深色与八种强调色都不需要在组件里写分支。",
    finalTitle: "选一个组件开始",
    finalBody: "浏览预览，复制安装命令，然后在你的项目里继续改。",
  },
  gallery: {
    filterLabel: "筛选组件",
    all: "全部",
    controls: "控件",
    data: "数据",
    composition: "组合",
    visible: "显示 {count} 个组件",
    fixtureNote: "预览中的示例数据和展示源码属于固定示例，可能保留其原始语言。",
  },
  playground: {
    previewLabel: "折线图交互预览",
    visits: "访问量",
    period: "统计周期",
    dailyVisits: "每日访问量",
    date: "日期",
    days: "{days} 天",
    curve: "曲线",
    smooth: "平滑",
    linear: "折线",
    area: "区域填充",
    accent: "全站强调色",
  },
  copy: {
    copy: "复制",
    copied: "已复制",
  },
  accent: {
    label: "强调色",
    neutral: "中性",
    violet: "紫",
    blue: "蓝",
    green: "绿",
    amber: "琥珀",
    orange: "橙",
    coral: "珊瑚",
    rose: "玫瑰",
  },
  preview: {
    loading: "正在加载预览…",
    failed: "预览加载失败，请重试。",
    timeout: "预览超时",
    missingDemo: "找不到演示“{demo}”，请检查链接。",
    missingEntry: "缺少预览入口",
    retry: "重试",
    iframeFailed: "预览页面加载失败",
    preview: "预览",
    code: "代码",
    liveKeyboard: "实时 · 支持键盘",
    previewSize: "预览尺寸",
    desktop: "桌面",
    fit: "适应",
    mobile: "移动端",
    fullscreen: "全屏预览",
    fullscreenTitle: "{title} 全屏预览",
    closeFullscreen: "关闭全屏",
    fullExample: "完整示例见上方预览的代码标签。",
  },
  status: {
    stableDescription: "无障碍和键盘测试已覆盖",
    betaDescription: "可用，测试与文档覆盖仍在补齐",
    experimentalDescription: "接口可能调整，采用前先评估",
  },
  docBlocks: {
    preview: "预览",
    whenToUse: "何时使用",
    whenNotToUse: "何时不要使用",
    installation: "安装",
    installationDescription: "一条命令把源码装进项目，文件落点与依赖列在下面。",
    usage: "用法",
    api: "API 参考",
    apiDescription: "全部 props、类型与默认值；类型过长时在表格内横向滚动。",
    keyboard: "键盘交互",
    accessibility: "可访问性",
    motion: "动效",
    responsive: "响应式",
    performance: "性能",
    ai: "AI 说明",
    contract: "接入契约",
    contractDescription:
      "契约说明回调签名、状态归属与失败默认行为；接入前按这里的约定实现，不要从截图推断。",
    sampleData: "初始数据",
    sampleDataDescription:
      "安装后附带以下初始数据，保证区块首次渲染不是空白：",
    history: "更新历史",
    relatedComponent: "相关组件",
    relatedItem: "相关条目",
    noRelatedComponents: "暂无同类组件。",
  },
} as const;

type MessageShape<T> = {
  [Key in keyof T]: T[Key] extends string ? string : MessageShape<T[Key]>;
};

type PartialMessageShape<T> = {
  [Key in keyof T]?: T[Key] extends string ? string : PartialMessageShape<T[Key]>;
};

interface MessageRecord {
  [key: string]: string | MessageRecord;
}

const enMessages = {
  common: {
    skipToContent: "Skip to main content",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    primaryNavigation: "Primary navigation",
    github: "uiora on GitHub",
    start: "Get started",
    language: "Language",
    switchLanguage: "Switch language",
    currentLanguage: "Current language: {language}",
    breadcrumb: "Breadcrumb",
    copyPage: "Copy page",
    viewSource: "View source",
  },
  nav: {
    components: "Components",
    docs: "Docs",
    changelog: "Changelog",
    ai: "AI and MCP",
  },
  search: {
    trigger: "Search components",
    triggerShort: "Search",
    title: "Search components",
    description: "Find items by name, kind, or purpose.",
    placeholder: "Enter a name, kind, or purpose",
    listLabel: "Components",
    count: "{count, plural, one {# item found} other {# items found}}",
    empty: "No matching items",
    select: "↑↓ Select",
    open: "Enter to open",
    close: "Esc to close",
  },
  theme: {
    light: "Switch to light mode",
    dark: "Switch to dark mode",
    system: "Use system theme",
  },
  sidebar: {
    introduction: "Introduction",
    install: "Installation",
    theming: "Theming",
    motion: "Motion",
    accessibility: "Accessibility",
    ai: "AI and MCP",
    changelog: "Changelog",
    component: "Components",
    block: "Blocks",
    screen: "Screens",
    kindAi: "AI",
    siteNavigation: "Site navigation",
    siteNavigationCatalog: "Site navigation catalog",
    expand: "Expand sidebar",
    collapse: "Collapse sidebar",
    docs: "Docs",
    noItems: "No {kind} yet.",
    kindsLabel: "Item kinds",
    navigation: "Documentation navigation",
    open: "Open navigation",
    close: "Collapse navigation",
    sections: "Component sections",
  },
  toc: {
    label: "On this page",
    title: "On this page",
    markdown: "View as Markdown",
  },
  fallback: {
    title: "The main content on this page has not yet been fully adapted",
    description:
      "The original source-language content is kept below. Navigation, interface copy, and shared facts remain in the current language so outdated wording never replaces current information.",
  },
  notFound: {
    title: "Page not found",
    description: "There is no page at this address. Continue from the documentation or component catalog.",
    eyebrow: "404",
    heading: "This address has no content",
    body: "The page may have moved, its translation may not be published yet, or the address may be incorrect.",
    docs: "Read the docs",
    components: "Browse components",
  },
  error: {
    eyebrow: "Something went wrong",
    heading: "This page could not be rendered",
    body: "Try once more. If the problem continues, return later or go back to the documentation.",
    retry: "Try again",
    docs: "Read the docs",
  },
  footer: {
    summary: "Distributed through a shadcn registry. The code is yours.",
    install: "Installation",
    motion: "Motion",
    theming: "Theming",
    accessibility: "Accessibility",
    ai: "AI and MCP",
    changelog: "Changelog",
    design: "Design system",
    components: "Components",
  },
  pages: {
    homeTitle: "uiora: open-source React components",
    homeDescription:
      "Browse React components, blocks, screens, and AI interfaces from uiora. Explore interactive previews, props, and source examples, then install through the shadcn CLI.",
    componentsTitle: "Components",
    componentsDescription: "Browse React components installed as source, with interactive previews, props, and usage contracts.",
    blocksTitle: "Blocks",
    blocksDescription: "Complete interface sections assembled from components and ready to integrate into an existing project.",
    screensTitle: "Screens",
    screensDescription: "Page-level interfaces for complete workflows, showing how components fit into real layouts.",
    designTitle: "Design system",
    designDescription: "Inspect uiora color, spacing, typography, radius, and motion tokens.",
    docsTitle: "Installation",
    docsDescription: "Configure @uiora and foundation in Next.js or another React project, then install component source.",
    introductionTitle: "Introduction",
    introductionDescription: "Learn how uiora distributes code and organizes components, documentation, and site conventions.",
    themingTitle: "Theming",
    themingDescription: "Customize color, accent, and light or dark themes through semantic tokens.",
    motionTitle: "Motion",
    motionDescription: "Review timing, spring, and reduced-motion conventions used by components.",
    accessibilityTitle: "Accessibility",
    accessibilityDescription: "Review keyboard interaction, announced semantics, and reduced-motion behavior.",
    aiTitle: "AI and MCP",
    aiDescription: "Read and install uiora components through the read-only MCP server, Agent Skills, and Markdown context.",
    changelogTitle: "Changelog",
    changelogDescription: "Review release dates and changes across component source, documentation, and distribution artifacts.",
  },
  catalog: {
    count: "{count, plural, one {# {kind}} other {# {kind}}}",
    empty: "No {kind} are available yet.",
    statusPrefix: "Status: {status}",
    componentsLede:
      "Every component is installed as source in your project. Detail pages cover previews, available props, and when not to use the component.",
  },
  changelog: {
    all: "All updates",
    markdown: "Markdown",
    feed: "RSS",
    noHistory: "This item has no recorded changes yet.",
    viewAll: "View all {count} changes",
    actionNone: "No action needed",
    actionReinstall: "Reinstall recommended",
    actionManual: "Manual merge needed",
    actionBreaking: "Action required",
    typeAdded: "Added",
    typeFixed: "Fixed",
    typeChanged: "Changed",
    typeDeps: "Dependencies",
    typeBreaking: "Breaking",
    typeDocs: "Docs",
    kindPlatform: "Distribution",
    releases: "{count, plural, one {# release} other {# releases}}",
    changes: "{count, plural, one {# change} other {# changes}}",
    lede: "Every change belongs to a specific item and states whether installed code is affected. Items that need to be reinstalled include a ready-to-copy install command.",
    empty: "No releases have been recorded yet. Date-grouped changes will appear here after the next registry publication.",
    releaseLede: "Changes included in this release.",
    releaseNav: "Release navigation",
    releaseTitle: "{id} changelog",
    releaseDescription: "The complete uiora changelog for version {id}.",
    componentTitle: "{name} changelog",
    componentDescription: "Changes for {name} across uiora releases.",
    componentLede: "Only changes attached to this component are shown, newest first.",
    componentEmpty: "This component has no recorded changes yet. Updates that affect it will appear after the next registry publication.",
  },
  home: {
    title: "uiora component documentation",
    intro:
      "{components, plural, one {# React component} other {# React components}}, {blocks, plural, one {# block} other {# blocks}}, {screens, plural, one {# screen} other {# screens}}, and {ai, plural, one {# AI component} other {# AI components}}, with interactive previews, props, and source examples.",
    installLine: "Install the source into your project with the shadcn CLI.",
    browse: "Browse components",
    install: "Installation guide",
    featured: "Featured components",
    allComponents: "All {count} components",
    sourceTitle: "Source you maintain with your project",
    sourceBody:
      "Components use CSS Modules and semantic tokens, so you can edit them after installation. Through MCP and Skills, coding assistants can also find components, read usage contracts, and generate install commands.",
    aiLink: "Use MCP and Skills",
    faqTitle: "Frequently asked questions",
    faqQ1: "How do I add a component?",
    faqA1:
      "Register @uiora in components.json, then install and import foundation once per project. Copy the install command from a component page; source files are placed in the matching directory under components/uiora/.",
    faqQ2: "How can an AI assistant find components?",
    faqA2:
      "Use the read-only MCP server to search components, read props and integration contracts, and generate install commands. You can also read the Markdown links in llms.txt directly.",
    faqQ3: "Can components be upgraded after installation?",
    faqA3:
      "Yes. Upgrading means running the install command again and merging differences manually. Builds never overwrite your edits. Each component declares its dependencies and files in the registry so you can inspect them before merging.",
    faqQ4: "Can I modify and redistribute the source?",
    faqA4:
      "Yes. Every item is released under the MIT license. Keep the copyright and license notice when redistributing.",
    faqQ5: "Why not Tailwind?",
    faqA5:
      "Components consume only the semantic tokens in foundation.css and express styles with CSS Modules. Theme changes update attributes on the html element, so dark mode and all eight accents need no component-level branches.",
    finalTitle: "Start with one component",
    finalBody:
      "Explore a preview, copy its install command, and continue editing it in your project.",
  },
  gallery: {
    filterLabel: "Filter components",
    all: "All",
    controls: "Controls",
    data: "Data",
    composition: "Composition",
    visible: "{count, plural, one {Showing # component} other {Showing # components}}",
    fixtureNote: "Preview data and source fixtures are fixed examples and may retain their original language.",
  },
  playground: {
    previewLabel: "Interactive line chart preview",
    visits: "Visits",
    period: "Time range",
    dailyVisits: "Daily visits",
    date: "Date",
    days: "{days, plural, one {# day} other {# days}}",
    curve: "Curve",
    smooth: "Smooth",
    linear: "Linear",
    area: "Area fill",
    accent: "Site accent",
  },
  copy: {
    copy: "Copy",
    copied: "Copied",
  },
  accent: {
    label: "Accent",
    neutral: "Neutral",
    violet: "Violet",
    blue: "Blue",
    green: "Green",
    amber: "Amber",
    orange: "Orange",
    coral: "Coral",
    rose: "Rose",
  },
  preview: {
    loading: "Loading preview…",
    failed: "The preview could not be loaded. Try again.",
    timeout: "The preview timed out",
    missingDemo: "Demo “{demo}” was not found. Check the link.",
    missingEntry: "The preview entry is missing",
    retry: "Try again",
    iframeFailed: "The preview page could not be loaded",
    preview: "Preview",
    code: "Code",
    liveKeyboard: "Live · keyboard ready",
    previewSize: "Preview size",
    desktop: "Desktop",
    fit: "Fit",
    mobile: "Mobile",
    fullscreen: "Fullscreen preview",
    fullscreenTitle: "{title} fullscreen preview",
    closeFullscreen: "Close fullscreen",
    fullExample: "See the Code tab in the preview above for the complete example.",
  },
  status: {
    stableDescription: "Accessibility and keyboard test coverage is in place",
    betaDescription: "Usable, with test and documentation coverage still expanding",
    experimentalDescription: "The API may change; evaluate it before adoption",
  },
  docBlocks: {
    preview: "Preview",
    whenToUse: "When to use",
    whenNotToUse: "When not to use",
    installation: "Installation",
    installationDescription:
      "Install the source with one command; file locations and dependencies are listed below.",
    usage: "Usage",
    api: "API reference",
    apiDescription:
      "All props, types, and defaults; long types scroll horizontally inside the table.",
    keyboard: "Keyboard",
    accessibility: "Accessibility",
    motion: "Motion",
    responsive: "Responsive",
    performance: "Performance",
    ai: "AI notes",
    contract: "Integration contract",
    contractDescription:
      "The contract documents callback signatures, state ownership, and default failure behavior. Follow it instead of inferring behavior from screenshots.",
    sampleData: "Initial data",
    sampleDataDescription:
      "The following sample data ships with the installation so the block is not empty on first render:",
    history: "History",
    relatedComponent: "Related components",
    relatedItem: "Related items",
    noRelatedComponents: "No related components yet.",
  },
} satisfies PartialMessageShape<typeof zhCNMessages>;

export type Messages = MessageShape<typeof zhCNMessages>;

const MESSAGES: Record<Locale, MessageRecord> = {
  "zh-CN": zhCNMessages as MessageRecord,
  en: enMessages as MessageRecord,
};

function mergeMessages(source: MessageRecord, target: MessageRecord): MessageRecord {
  const result: MessageRecord = { ...source };
  for (const [key, value] of Object.entries(target)) {
    const fallback = source[key];
    result[key] =
      typeof value === "string"
        ? value || (typeof fallback === "string" ? fallback : value)
        : mergeMessages(
            fallback && typeof fallback === "object" ? fallback : {},
            value,
          );
  }
  return result;
}

export function messagesFor(locale: Locale): Messages {
  if (locale === SOURCE_LOCALE) return MESSAGES[SOURCE_LOCALE] as Messages;
  return mergeMessages(MESSAGES[SOURCE_LOCALE], MESSAGES[locale]) as Messages;
}

export function messageCoverage(locale: Locale) {
  let translated = 0;
  let total = 0;

  function visit(source: MessageRecord, target: MessageRecord) {
    for (const [key, value] of Object.entries(source)) {
      if (typeof value === "string") {
        total += 1;
        if (typeof target[key] === "string" && target[key]) translated += 1;
      } else {
        const next = target[key];
        visit(value, next && typeof next === "object" ? next : {});
      }
    }
  }

  visit(MESSAGES[SOURCE_LOCALE], MESSAGES[locale]);
  return { translated, total, ratio: total === 0 ? 1 : translated / total };
}

export { MESSAGES, LOCALES };
