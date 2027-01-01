import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "trigger",
      description: "打开面板的控件；关闭后焦点返回它。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      description: "受控或非受控的开合状态。",
      type: "boolean / boolean / (open: boolean) => void",
      defaultNote: "false",
    },
    {
      name: "title / description",
      description: "面板标题与副文案；标题同时作为可访问名称。",
      type: "string / string",
    },
    {
      name: "detents",
      description: "静止高度，按视口高度的比例给出；面板不会超过其中最高的档位。",
    },
    {
      name: "initialDetent",
      description: "打开时停靠的档位索引，默认最小档。",
    },
    {
      name: "onDetentChange",
      description: "档位变化时回调。",
    },
    {
      name: "closeLabel",
      description: "关闭按钮的可访问名称。",
    },
    {
      name: "...props",
      description: "面板类名与内容。",
      type: "className / children",
    },
  ],
  a11y: [
    "面板由 Radix Dialog 承载，提供标题与说明作为可访问名称，焦点在打开时移入并在面板内循环。",
    "拖动手柄是可聚焦的滑块：方向键在档位之间切换，Home/End 跳到最低与最高档，aria-valuetext 播报当前高度。",
    "Escape 与关闭按钮行为一致；reduced motion 下停靠与回弹改为即时到位。",
  ],
  en: {
    props: {
      trigger: "The control that opens the panel; focus returns to it after closing.",
      "open / defaultOpen / onOpenChange": "Controlled or uncontrolled open state.",
      "title / description": "Panel title and supporting copy; the title also serves as the accessible name.",
      detents: "Resting heights given as fractions of the viewport height; the panel never exceeds the highest detent.",
      initialDetent: "Index of the detent to rest at on open; defaults to the smallest detent.",
      onDetentChange: "Called when the detent changes.",
      closeLabel: "Accessible name for the close button.",
      "...props": "Class name and content of the panel.",
    },
    a11y: [
      "The panel is backed by Radix Dialog, with a title and description providing the accessible name; focus moves in on open and cycles within the panel.",
      "The drag handle is a focusable slider: arrow keys switch between detents, Home/End jump to the lowest and highest detent, and aria-valuetext announces the current height.",
      "Escape behaves the same as the close button; under reduced motion the snapping and bounce are replaced with immediate positioning.",
    ],
  },
} satisfies ItemDocs;
