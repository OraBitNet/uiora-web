import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "动作列表：{ id, label, icon, onSelect?, doneLabel?, tone?, disabled? }。onSelect 可返回 false 或 Promise。",
    },
    {
      name: "label",
      description: "工具条的可访问名称，例如“消息操作”。",
    },
    {
      name: "size",
      description: "按钮高度 28 或 36px，图标 14 或 16px。",
    },
    {
      name: "defaultExpanded",
      description: "静止时显示标签的动作 id。指针与焦点离开后回到这个动作。",
    },
    {
      name: "onAction",
      description: "动作执行时调用，早于项目自身的 onSelect。",
    },
    {
      name: "confirmDuration",
      description: "成功确认停留的毫秒数。",
    },
    {
      name: "className / style",
      description: "作用在工具条外层的类名与内联样式。",
      type: "string / CSSProperties",
    },
  ],
  a11y: [
    "label 始终是可访问名称，展开只是视觉变化，不改变读屏器名称。",
    "左右方向键与 Home/End 在动作之间移动，Enter/Space 执行。",
    "doneLabel 用于原位确认；不要让确认状态成为唯一的结果说明。",
  ],
  en: {
    props: {
      items: "The list of actions: { id, label, icon, onSelect?, doneLabel?, tone?, disabled? }. onSelect may return false or a Promise.",
      label: "The toolbar's accessible name, for example “Message actions”.",
      size: "Button height of 28 or 36px, icon 14 or 16px.",
      defaultExpanded: "The id of the action whose label is shown at rest. After the pointer and focus leave, it returns to this action.",
      onAction: "Called when an action runs, before the item's own onSelect.",
      confirmDuration: "Milliseconds the success confirmation stays.",
      "className / style": "Class name and inline styles applied to the toolbar's outer wrapper.",
    },
    a11y: [
      "label is always the accessible name; expanding is only a visual change and does not change the screen reader name.",
      "Left/Right arrow keys and Home/End move between actions, and Enter/Space executes.",
      "doneLabel is for in-place confirmation; don't let the confirmation state be the only result description.",
    ],
  },
} satisfies ItemDocs;
