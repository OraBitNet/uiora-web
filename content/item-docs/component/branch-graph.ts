import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "commits",
      description: "提交记录，按从新到旧排列；可附带增删行数与文件数用于悬停详情。",
    },
    {
      name: "branches",
      description: "分支名称与可选车道颜色。",
    },
    {
      name: "pullRequest",
      description: "拉取请求的标题信息。",
    },
    {
      name: "strategy",
      description: "受控的合并策略。",
    },
    {
      name: "defaultStrategy",
      description: "非受控初始策略。",
    },
    {
      name: "onStrategyChange",
      description: "策略变化回调。",
    },
    {
      name: "strategies",
      description: "可选的策略集合。",
    },
    {
      name: "title",
      description: "面板标题。",
    },
    {
      name: "ahead",
      description: "覆盖页脚的领先提交数。",
    },
    {
      name: "behind",
      description: "覆盖页脚的落后提交数。",
    },
    {
      name: "autoplay",
      description: "自动轮流预览各策略。",
    },
    {
      name: "speed",
      description: "动画速度倍率。",
    },
    {
      name: "paused",
      description: "暂停所有动画。",
    },
    {
      name: "accent",
      description: "强调色。",
    },
    {
      name: "label",
      description: "图表可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "策略选择器是真实 radio 组成的 radiogroup，使用 roving tab 与方向键、Home/End 选择。",
    "提交按视觉顺序组成 listbox，上下方向键、Home/End 移动并使用 aria-activedescendant 报告当前提交。",
    "分支颜色不是唯一信息：提交行同时给出分支名称，策略结果提供文字说明。",
    "reduced motion 下图形变化以淡入淡出完成，不做位移动画。",
  ],
} satisfies ItemDocs;
