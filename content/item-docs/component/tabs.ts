import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "受控的当前标签值。",
      type: "string",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始标签值。",
      type: "string",
    },
    {
      name: "onValueChange",
      description: "标签变化时回调；同时更新内部方向，决定面板滑入的方向。",
      type: "(value: string) => void",
    },
    {
      name: "...props",
      description: "其余属性透传给底层 Root，例如 activationMode 与 className。",
    },
    {
      name: "TabsList · ...props",
      description: "标签条属性，包含 aria-label 与 loop；溢出时自动出现左右滚动按钮。",
      type: "TabsListProps",
    },
    {
      name: "TabsTrigger · value",
      description: "必填，与对应 TabsContent 的 value 一致。",
      type: "string",
    },
    {
      name: "TabsContent · value",
      description: "必填，与对应 TabsTrigger 的 value 一致。",
      type: "string",
    },
    {
      name: "TabsContent · forceMount",
      description: "保持面板挂载并跳过进出场动画。",
      type: "boolean",
    },
  ],
  a11y: [
    "标签条、标签与面板分别带 role=\"tablist\"、role=\"tab\"、role=\"tabpanel\"，选中态用 aria-selected 表达，面板与标签通过 aria-controls 关联。",
    "左右方向键在标签之间移动并激活，Home/End 跳到首尾，Tab 从标签条进入当前面板；标签溢出时两侧出现可读名称为「向左滚动标签」「向右滚动标签」的按钮。",
    "TabsList 必须提供 aria-label 说明这组视图属于什么对象，否则读屏器只会读出「标签条」。",
    "切换过程中离场面板设为 inert，不会抢走焦点；减少动效时只保留交叉淡入，高度不做动画。",
  ],
  en: {
    props: {
      value: "Controlled current tab value.",
      defaultValue: "Initial tab value when uncontrolled.",
      onValueChange: "Called when the tab changes; it also updates the internal direction that decides which way the panel slides in.",
      "...props": "Remaining props are forwarded to the underlying Root, such as activationMode and className.",
      "TabsList · ...props": "Tab list props, including aria-label and loop; left and right scroll buttons appear automatically when overflowing.",
      "TabsTrigger · value": "Required, matching the value of the corresponding TabsContent.",
      "TabsContent · value": "Required, matching the value of the corresponding TabsTrigger.",
      "TabsContent · forceMount": "Keeps the panel mounted and skips the enter and exit animations.",
    },
    a11y: [
      "The tab list, tabs and panels carry role=\"tablist\", role=\"tab\" and role=\"tabpanel\"; the selected state uses aria-selected, and panels are linked to tabs through aria-controls.",
      "Left and right arrow keys move between tabs and activate them, Home/End jump to the first and last, and Tab moves from the tab list into the current panel; when tabs overflow, buttons named “Scroll tabs left” and “Scroll tabs right” appear on either side.",
      "TabsList must provide an aria-label describing what object this set of views belongs to, otherwise screen readers only announce “tab list”.",
      "During a switch the leaving panel is set to inert so it cannot steal focus; with reduced motion only a cross fade remains and the height is not animated.",
    ],
  },
} satisfies ItemDocs;
