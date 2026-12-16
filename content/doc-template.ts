/**
 * 文档页区块模板
 * ---------------------------------------------------------------------------
 * 四类 kind（component / special / block / screen）共用同一套 13 区块顺序，
 * 某一块是否有内容由数据决定：有内容才渲染，也才会进入右侧目录。
 * 新增文档区块时只改这里，页面与 Markdown 都按同一顺序输出。
 */
export interface DocBlockContext {
  hasWhenToUse: boolean;
  hasWhenNotToUse: boolean;
  hasUsage: boolean;
  hasExamples: boolean;
  hasCode?: boolean;
  hasApi: boolean;
  hasKeyboard: boolean;
  hasAccessibility: boolean;
  hasMotion: boolean;
  hasResponsive: boolean;
  hasPerformance: boolean;
  hasAi: boolean;
}

export interface DocBlock {
  id: string;
  label: string;
  description?: string;
}

const BLOCKS: Array<DocBlock & { show: (context: DocBlockContext) => boolean }> = [
  {
    id: "preview",
    label: "预览",
    show: () => true,
  },
  {
    id: "when-to-use",
    label: "何时使用",
    show: (context) => context.hasWhenToUse,
  },
  {
    id: "when-not-to-use",
    label: "何时不要使用",
    show: (context) => context.hasWhenNotToUse,
  },
  {
    id: "installation",
    label: "安装",
    description: "一条命令把源码装进项目，文件落点与依赖列在下面。",
    show: () => true,
  },
  {
    id: "usage",
    label: "用法",
    show: (context) => context.hasUsage,
  },
  {
    id: "examples",
    label: "示例",
    show: (context) => context.hasExamples,
  },
  {
    id: "code",
    label: "代码",
    description: "完整可运行示例，包含数据、状态与事件处理。",
    show: (context) => Boolean(context.hasCode),
  },
  {
    id: "api",
    label: "API 参考",
    description: "全部 props、类型与默认值；类型过长时在表格内横向滚动。",
    show: (context) => context.hasApi,
  },
  {
    id: "keyboard",
    label: "键盘交互",
    show: (context) => context.hasKeyboard,
  },
  {
    id: "accessibility",
    label: "可访问性",
    show: (context) => context.hasAccessibility,
  },
  {
    id: "motion",
    label: "动效",
    show: (context) => context.hasMotion,
  },
  {
    id: "responsive",
    label: "响应式",
    show: (context) => context.hasResponsive,
  },
  {
    id: "performance",
    label: "性能",
    show: (context) => context.hasPerformance,
  },
  {
    id: "ai",
    label: "AI 说明",
    show: (context) => context.hasAi,
  },
];

export function docBlocksFor(context: DocBlockContext): DocBlock[] {
  return BLOCKS.filter((block) => block.show(context)).map(({ id, label, description }) => ({
    id,
    label,
    ...(description ? { description } : {}),
  }));
}
