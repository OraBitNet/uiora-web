import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "组的可访问名称。",
    },
    {
      name: "children",
      description: "按顺序排列的面板；每个面板用下面的 ResizablePanel 属性配置。",
    },
    {
      name: "onLayoutChange",
      description: "拖动、折叠与重置时实时回调各面板的百分比份额。",
    },
    {
      name: "className",
      description: "根节点类名。",
    },
    {
      name: "ResizablePanel.id",
      description: "面板的稳定 id，同时用于分隔条的 aria-controls。",
      type: "string",
    },
    {
      name: "ResizablePanel.label",
      description: "面板名称，用于分隔条的可访问名称。",
      type: "string",
    },
    {
      name: "ResizablePanel.defaultSize",
      description: "初始份额，按相对比例分配，无需合计为 100。",
      type: "number",
    },
    {
      name: "ResizablePanel.minSize",
      description: "开始阻力的宽度（px），低于它内容改为裁剪并淡出而不是重排。",
      type: "number",
    },
    {
      name: "ResizablePanel.maxSize",
      description: "面板的最大宽度（px）。",
      type: "number",
    },
    {
      name: "ResizablePanel.collapsible",
      description: "允许拖过最小值或快速甩动时收起，分隔条随即显示恢复标签。",
      type: "boolean",
    },
    {
      name: "ResizablePanel.defaultCollapsed",
      description: "初始是否收起。",
      type: "boolean",
    },
    {
      name: "ResizablePanel.className",
      description: "面板节点类名。",
      type: "string",
    },
  ],
  a11y: [
    "组是带 label 的 group；每个分隔条是可聚焦的 separator，带 aria-orientation、aria-valuenow/min/max 与 aria-controls 指向相邻面板。",
    "方向键调整宽度，Home/End 跳到极限，Enter 收起或恢复可折叠面板，双击重置布局。",
    "尺寸百分比通过 aria-valuetext 播报，折叠时提示可按 Enter 恢复。",
  ],
  en: {
    props: {
      label: "Accessible name for the group.",
      children: "Panels arranged in order; each panel is configured with the ResizablePanel props below.",
      onLayoutChange: "Real-time callback with each panel's percentage share during drag, collapse, and reset.",
      className: "Root node class name.",
      "ResizablePanel.id": "Stable id of the panel, also used for the separator's aria-controls.",
      "ResizablePanel.label": "Panel name, used as the separator's accessible name.",
      "ResizablePanel.defaultSize": "Initial share allocated by relative ratio; the values need not sum to 100.",
      "ResizablePanel.minSize": "Width (px) at which resistance begins; below it, content is clipped and fades out instead of reflowing.",
      "ResizablePanel.maxSize": "Maximum width (px) of the panel.",
      "ResizablePanel.collapsible": "Allow the panel to collapse when dragged past the minimum or flicked quickly; the separator then shows a restore label.",
      "ResizablePanel.defaultCollapsed": "Whether it is initially collapsed.",
      "ResizablePanel.className": "Class name for the panel node.",
    },
    a11y: [
      "The group is a group with a label; each separator is a focusable separator with aria-orientation, aria-valuenow/min/max, and aria-controls pointing to the adjacent panels.",
      "Arrow keys adjust width, Home/End jump to the extremes, Enter collapses or restores a collapsible panel, and double-click resets the layout.",
      "Size percentages are announced via aria-valuetext; when collapsed, it hints that Enter restores the panel.",
    ],
  },
} satisfies ItemDocs;
