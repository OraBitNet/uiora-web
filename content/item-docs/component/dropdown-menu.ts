import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，触发器文字，同时作为可访问名称。标签变化时逐字形变，触发器宽度随之弹到新宽度。",
    },
    {
      name: "items",
      description: "必填，按顺序排列的菜单项：{ label, onSelect?, disabled?, icon?, destructive?, separatorBefore? }。label 同时作为 key，保持唯一。",
    },
    {
      name: "icon",
      description: "触发器左侧的图标，对读屏器隐藏。",
    },
  ],
  a11y: [
    "触发器是原生 button，Radix 提供 aria-haspopup、aria-expanded 与菜单项的 menuitem 角色。",
    "上下方向键与首尾跳转由 Radix 处理，字母输入可按名称定位；Escape 关闭并把焦点还给触发器。",
    "危险项用 destructive 标色，同时把标签写成会发生的具体结果；禁用项会被键盘跳过。",
    "高亮只做视觉提示，图标对读屏器隐藏，可访问名称始终来自 label。",
  ],
  en: {
    props: {
      label: "Required. Trigger text, also used as the accessible name. When the label changes it morphs glyph by glyph, and the trigger width springs to the new width.",
      items: "Required. Menu items in order: { label, onSelect?, disabled?, icon?, destructive?, separatorBefore? }. label is also used as the key, so keep it unique.",
      icon: "Icon on the left of the trigger, hidden from screen readers.",
    },
    a11y: [
      "The trigger is a native button; Radix provides aria-haspopup, aria-expanded and the menuitem role for items.",
      "Radix handles the arrow keys and the Home/End jumps, and typing a letter jumps to an item by name; Escape closes the menu and returns focus to the trigger.",
      "Destructive items are colored via destructive, and their label should state the concrete outcome; disabled items are skipped by the keyboard.",
      "Highlighting is visual only, icons are hidden from screen readers, and the accessible name always comes from label.",
    ],
  },
} satisfies ItemDocs;
