import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "轨道中央的操作说明和可访问名称。",
    },
    {
      name: "confirmedLabel",
      description: "完成后与勾号一同显示的文案。",
    },
    {
      name: "pendingLabel",
      description: "等待异步操作的状态文案。",
    },
    {
      name: "errorLabel",
      description: "失败后显示在轨道中的重试提示。",
    },
    {
      name: "onConfirm",
      description: "确认时调用一次。返回 Promise 可驱动等待、成功与重试。",
    },
    {
      name: "threshold",
      description: "松手确认所需的行程比例，范围 0 至 1。",
    },
    {
      name: "resetAfter",
      description: "成功后自动复位的等待毫秒数，省略时保持完成。",
    },
    {
      name: "hint",
      description: "首次操作前轻移滑块提示手势。",
    },
    {
      name: "disabled",
      description: "禁用拖动及键盘操作。",
    },
    {
      name: "accent",
      description: "液体填充和滑块图标颜色。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
    {
      name: "style",
      description: "根元素内联样式。",
    },
  ],
  a11y: [
    "滑块具有可访问名称、操作说明、当前百分比和状态播报。",
    "等待和成功期间保留焦点并禁止重复确认，失败后可重新滑动。",
  ],
} satisfies ItemDocs;
