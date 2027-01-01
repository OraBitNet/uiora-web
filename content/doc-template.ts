/**
 * 文档页区块模板
 * ---------------------------------------------------------------------------
 * 四类 kind（component / ai / block / screen）共用同一套区块顺序。
 * component / ai 固定渲染全部标准区块，缺失内容由 docFallbacks 兜底；
 * block / screen 仍按各自数据决定渲染哪些区块。
 */
export interface DocBlockContext {
  hasWhenToUse: boolean;
  hasWhenNotToUse: boolean;
  hasUsage: boolean;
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

export const defaultApiTitle = BLOCKS.find((block) => block.id === "api")?.label ?? "API";

export const docFallbacks = {
  usage: "按安装后的组件 API 直接使用；完整示例见上方预览的 Code 标签。",
  whenNotToUse:
    "暂无额外的禁用场景。若需求不符合上方“何时使用”，请选择其中列出的替代组件。",
  api: "该组件没有公开 Props。",
  keyboard:
    "暂无额外的组件级键盘说明；默认遵循原生 HTML 元素与父级应用的焦点行为。",
  accessibility:
    "暂无额外的可访问性说明；组件沿用原生语义、焦点顺序与 foundation.css 的焦点样式。",
  motion:
    "暂无额外的组件级动效说明；状态变化遵循全局动效 token 与减弱动效设置。",
  responsive: "暂无额外的响应式说明；组件宽度默认跟随父容器。",
  performance:
    "暂无额外的性能说明；未声明后台任务、观察器或异步监听。",
  notesForAi:
    "按上方“何时使用”和 API 参考接入。不要为未声明的状态或行为自行发明 Props。",
} as const;

export function docBlocksFor(context: DocBlockContext): DocBlock[] {
  return BLOCKS.filter((block) => block.show(context)).map(({ id, label, description }) => ({
    id,
    label,
    ...(description ? { description } : {}),
  }));
}
