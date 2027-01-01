import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "主操作标签。标签变化时逐字形变。",
    },
    {
      name: "actions",
      description: "菜单项：{ label, onSelect?, disabled?, destructive?, icon? }。",
    },
    {
      name: "onClick",
      description: "点击主操作时执行。",
    },
    {
      name: "icon",
      description: "主操作左侧图标。不同图标之间会交叉淡入。",
    },
    {
      name: "variant",
      description: "两半的视觉权重。",
    },
    {
      name: "disabled",
      description: "同时禁用主操作与菜单触发器。",
    },
  ],
  a11y: [
    "主操作与菜单触发器是两个可聚焦目标，菜单触发器需要可读名称。",
    "菜单支持上下方向键、Home/End 与 Escape，关闭后焦点回到触发器。",
    "主操作与菜单共用 disabled 状态，禁用时两者都不可操作。",
  ],
  en: {
    props: {
      label: "The primary action label. It morphs character by character when the label changes.",
      actions: "Menu items: { label, onSelect?, disabled?, destructive?, icon? }.",
      onClick: "Runs when the primary action is clicked.",
      icon: "The icon to the left of the primary action. Different icons cross-fade between each other.",
      variant: "The visual weight of the two halves.",
      disabled: "Disables both the primary action and the menu trigger.",
    },
    a11y: [
      "The primary action and the menu trigger are two focusable targets; the menu trigger needs a readable name.",
      "The menu supports Up/Down arrow keys, Home/End and Escape; after closing, focus returns to the trigger.",
      "The primary action and the menu share the disabled state; when disabled, neither can be operated.",
    ],
  },
} satisfies ItemDocs;
