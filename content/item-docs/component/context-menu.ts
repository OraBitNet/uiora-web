import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "必填，被包裹的目标内容；目标本身会成为一个 Tab 停点。",
    },
    {
      name: "items",
      description: "必填，菜单项：{ id, label, icon?, onSelect?, disabled?, destructive?, checked? }。没有图标且 checked 为 true 时显示勾。",
    },
    {
      name: "label",
      description: "目标与菜单共用的可访问名称，例如「文件操作」。",
    },
  ],
  a11y: [
    "目标是可聚焦区域，带 aria-haspopup、aria-expanded 与可读名称；Shift+F10 或菜单键打开。",
    "菜单是 role=\"menu\"，条目是 menuitem，打开后焦点进入第一个可用项，关闭后回到目标。",
    "checked 只显示勾选图标，不向读屏器暴露选中状态；需要时把状态写进标签文案。",
    "目标同时响应轻点，因此不要包住本身需要点击行为的控件。",
  ],
  en: {
    props: {
      children: "Required. The wrapped target content; the target itself becomes a Tab stop.",
      items: "Required. Menu items: { id, label, icon?, onSelect?, disabled?, destructive?, checked? }. A check mark is shown when there is no icon and checked is true.",
      label: "Accessible name shared by the target and the menu, for example “File actions”.",
    },
    a11y: [
      "The target is a focusable region with aria-haspopup, aria-expanded and a readable name; Shift+F10 or the menu key opens it.",
      "The menu is role=\"menu\" and items are menuitem; on open focus enters the first available item, and on close it returns to the target.",
      "checked only shows a check icon and does not expose selection state to screen readers; put the state into the label text when needed.",
      "The target also responds to a tap, so do not wrap controls that already need click behavior.",
    ],
  },
} satisfies ItemDocs;
