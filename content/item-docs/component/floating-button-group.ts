import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "按顺序排列的按钮：{ id, label, icon?, iconOnly?, onSelect?, disabled?, pressed?, shortcut?, reserveLabels? }，或一条分隔线。",
    },
    {
      name: "label",
      description: "工具条的可访问名称，例如“画布操作”。",
    },
    {
      name: "variant",
      description: "muted 安静地落在页面上；floating 抬起托盘，适合选区或画布工具条。",
    },
    {
      name: "size",
      description: "按钮高度 30 或 36px，托盘内边距与圆角随之匹配。",
    },
    {
      name: "orientation",
      description: "水平或垂直排列，方向键跟随方向。",
    },
    {
      name: "iconOnly",
      description: "所有带图标的项目只显示图标，标签进入 Tooltip。",
      defaultNote: "false",
    },
    {
      name: "tooltipSide",
      description: "Tooltip 的打开方向。默认行用 top，列用 right。",
    },
    {
      name: "onAction",
      description: "在项目自身的 onSelect 之后调用，统一处理所有动作。",
    },
    {
      name: "className / style",
      description: "作用在托盘外层的类名与内联样式。",
      type: "string / CSSProperties",
    },
  ],
  a11y: [
    "label 是工具条的可访问名称；方向键跟随排列方向移动焦点。",
    "只显示图标的项目必须保留可读标签，Tooltip 只作为补充信息。",
    "pressed 状态用 aria-pressed 表达，不要只靠底色变化。",
  ],
  en: {
    props: {
      items: "Buttons in order: { id, label, icon?, iconOnly?, onSelect?, disabled?, pressed?, shortcut?, reserveLabels? }, or a separator line.",
      label: "The toolbar's accessible name, for example “Canvas actions”.",
      variant: "muted sits quietly on the page; floating raises the tray, suited to selection or canvas toolbars.",
      size: "Button height of 30 or 36px, with tray padding and corner radius matching accordingly.",
      orientation: "Horizontal or vertical arrangement; arrow keys follow the direction.",
      iconOnly: "All items with icons show only the icon, with the label moved into a Tooltip.",
      tooltipSide: "The opening direction of the Tooltip. Defaults to top for rows and right for columns.",
      onAction: "Called after the item's own onSelect, to handle all actions centrally.",
      "className / style": "Class name and inline styles applied to the tray's outer wrapper.",
    },
    a11y: [
      "label is the toolbar's accessible name; arrow keys move focus following the arrangement direction.",
      "Icon-only items must keep a readable label; the Tooltip serves only as supplementary information.",
      "Express the pressed state with aria-pressed; don't rely on a background color change alone.",
    ],
  },
} satisfies ItemDocs;
