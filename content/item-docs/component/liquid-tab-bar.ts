import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "tabs",
      description: "每项包含 value、label、icon。透镜默认填实图标，也可传入 activeIcon 保留内部细节。badge 为右上角逐位滚动的数量，badgeLabel 为读屏说明。",
    },
    {
      name: "value",
      description: "受控的当前标签值。",
    },
    {
      name: "defaultValue",
      description: "非受控初始标签值；省略时选第一项。",
    },
    {
      name: "onValueChange",
      description: "选择变化时回调。",
    },
    {
      name: "labels",
      description: "仅显示当前标签、始终显示全部标签或完全隐藏文字。",
    },
    {
      name: "label",
      description: "tablist 的可访问名称。",
    },
    {
      name: "id",
      description: "用于生成 tab 与 tabpanel id 的前缀；省略时自动生成。",
    },
    {
      name: "liquidTabId / liquidPanelId",
      description: "生成 tab 与对应 tabpanel 的稳定 id。",
      type: "导出函数",
    },
    {
      name: "className",
      description: "根节点附加 class。",
      type: "string",
    },
    {
      name: "style",
      description: "根节点内联样式。",
      type: "CSSProperties",
    },
  ],
  a11y: [
    "标签容器是带名称的 tablist，每个标签带 aria-selected、aria-controls 与 roving tabindex；方向键循环，Home/End 跳到首尾。",
    "徽标视觉副本对读屏器隐藏，可访问名称使用 badgeLabel 或明确的条目数量。",
    "透镜中的图标副本全部装饰，只有真实标签按钮进入阅读顺序；拖动不会阻断页面纵向滚动。",
    "reduced motion 下取消位移、倾斜与滚动，直接选择目标标签。",
  ],
} satisfies ItemDocs;
