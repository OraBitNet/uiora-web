import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "actions",
      description: "快捷操作列表，每项包含 id、标签、图标、可选快捷键与表单字段。",
    },
    {
      name: "label",
      description: "悬浮按钮的静止标签。",
    },
    {
      name: "onSubmit",
      description: "内联表单提交时调用，返回 Promise 时显示处理中。",
    },
    {
      name: "corner",
      description: "按钮锚定的水平角落。",
    },
    {
      name: "resetAfter",
      description: "成功后返回静止状态的毫秒数，0 表示不自动返回。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "按钮可用 Enter/Space 打开菜单并聚焦第一项；上下方向键在动作间移动，Escape 逐步返回。",
    "表单字段都有可见标签，提交结果通过 aria-busy 与礼貌播报表达，焦点随形态移动。",
    "reduced motion 下取消弹簧与滑动，只保留必要的淡入淡出。",
  ],
} satisfies ItemDocs;
