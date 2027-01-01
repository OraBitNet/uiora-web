import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "按顺序排列的分段：{ id, label, reserve?, icon?, iconOnly?, content?, onSelect?, href?, disabled? }。",
    },
    {
      name: "label",
      description: "整组的可访问名称，例如“文档操作”。",
    },
    {
      name: "menu",
      description: "在末尾追加一个下拉分段。label 是触发器的可访问名称，菜单项包含 id、label、icon、onSelect、href、disabled、destructive。",
    },
    {
      name: "variant",
      description: "outline 使用表面与细边框；solid 使用前景色填充。",
    },
    {
      name: "size",
      description: "对应小号与中号按钮高度。",
    },
    {
      name: "orientation",
      description: "垂直排列时，上下方向键在分段之间移动。",
    },
    {
      name: "collapseLabels",
      description: "水平空间不足时，带图标的分段收起文字，只保留图标与可访问名称。",
    },
    {
      name: "disabled",
      description: "禁用所有分段与菜单。",
    },
    {
      name: "className / style",
      description: "作用在整组外层的类名与内联样式。",
      type: "string / CSSProperties",
    },
  ],
  a11y: [
    "整组需要 label 作为可访问名称；每个分段都是独立 Tab 停点。",
    "水平组用左右方向键，垂直组用上下方向键，Home/End 跳到首尾。",
    "只显示图标的分段必须把标签移到 aria-label，不能只靠 tooltip。",
  ],
  en: {
    props: {
      items: "Segments in order: { id, label, reserve?, icon?, iconOnly?, content?, onSelect?, href?, disabled? }.",
      label: "The accessible name for the whole group, for example “Document actions”.",
      menu: "Appends a dropdown segment at the end. label is the trigger's accessible name; menu items include id, label, icon, onSelect, href, disabled, destructive.",
      variant: "outline uses the surface with a thin border; solid fills with the foreground color.",
      size: "Corresponds to the small and medium button heights.",
      orientation: "When vertical, the Up/Down arrow keys move between segments.",
      collapseLabels: "When horizontal space is insufficient, segments with icons collapse their text, keeping only the icon and accessible name.",
      disabled: "Disables all segments and the menu.",
      "className / style": "Class name and inline styles applied to the group's outer wrapper.",
    },
    a11y: [
      "The whole group needs label as its accessible name; each segment is an independent Tab stop.",
      "Horizontal groups use Left/Right arrow keys, vertical groups use Up/Down, and Home/End jump to the first and last.",
      "Icon-only segments must move the label into aria-label; don't rely on the tooltip alone.",
    ],
  },
} satisfies ItemDocs;
