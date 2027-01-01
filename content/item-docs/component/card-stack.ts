import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "卡堆里的条目，泛型 T 是条目形状；按传入顺序从顶层开始决策。",
    },
    {
      name: "getKey",
      description: "条目的唯一键，用于卡片定位与动画。",
    },
    {
      name: "getLabel",
      description: "条目的短名称，用在卡片的可访问名称与播报里，例如「Lisbon」。",
    },
    {
      name: "renderCard",
      description: "渲染一张卡片的内容。",
    },
    {
      name: "onDecide",
      description: "卡片被甩出或按钮决策后回调，decision 为 left 或 right。",
    },
    {
      name: "onUndo",
      description: "撤销上一张决策时回调。",
    },
    {
      name: "onReset",
      description: "整堆重置时回调。",
    },
    {
      name: "labels",
      description: "两侧动作名称，同时用于按钮与拖动时出现的印章。",
    },
    {
      name: "outcomes",
      description: "播报时使用的过去式，例如「skipped」与「shortlisted」。",
      defaultNote: "{ left: \"passed\", right: \"kept\" }",
    },
    {
      name: "label",
      description: "整堆卡片的可访问名称。",
    },
    {
      name: "renderEmpty",
      description: "全部决策完后的空态；参数是能把所有卡片放回来的函数。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "舞台是 role=\"group\"，带 aria-roledescription=\"card stack\" 与 label，并由隐藏说明描述拖拽、方向键与撤销；整个堆栈只占一个 Tab 停点。",
    "左右方向键等于 Pass 与 Keep，Backspace 或 ⌘、Ctrl + Z 撤销上一步；顶部卡片是可读名称的 role=\"group\"，名称来自 getLabel。",
    "三个操作按钮用 aria-disabled 表达堆栈耗尽与无历史可撤销，焦点留在按钮上；结果、撤销与空态提示写入 role=\"status\"。",
    "印章、阴影、倾斜与卡片位移对读屏隐藏；空态由 renderEmpty 渲染，含把全部卡片放回的按钮。",
    "reduced motion 下甩出改为淡出、撤销与回位不做旋转，按键与按钮路径不变。",
  ],
  en: {
    props: {
      items: "Items in the stack; the generic T is the item shape, and decisions start from the top in the order given.",
      getKey: "Unique key for an item, used for card positioning and animation.",
      getLabel: "Short name for an item, used in the card accessible name and announcements, for example “Lisbon”.",
      renderCard: "Renders the content of one card.",
      onDecide: "Called after a card is swiped away or a decision button is pressed; decision is left or right.",
      onUndo: "Called when the previous decision is undone.",
      onReset: "Called when the whole stack is reset.",
      labels: "Action names for each side, used for the buttons and the stamps shown while dragging.",
      outcomes: "Past-tense forms used in announcements, for example “skipped” and “shortlisted”.",
      label: "Accessible name for the whole stack of cards.",
      renderEmpty: "Empty state after every card is decided; the argument is a function that puts all cards back.",
      className: "Class name appended to the root element.",
    },
    a11y: [
      "The stage is role=\"group\" with aria-roledescription=\"card stack\" and the label, and hidden instructions describe dragging, arrow keys, and undo; the whole stack takes up a single Tab stop.",
      "Left and Right arrows match Pass and Keep, and Backspace or ⌘, Ctrl + Z undoes the last step; the top card is a role=\"group\" with a readable name taken from getLabel.",
      "The three action buttons use aria-disabled when the stack is exhausted or there is no history to undo, and focus stays on the button; results, undo, and empty state messages are written into role=\"status\".",
      "Stamps, shadows, tilt, and card offset are hidden from screen readers; the empty state is rendered by renderEmpty and includes a button that puts all cards back.",
      "Under reduced motion swiping becomes a fade, and undo and return skip rotation, while the key and button paths stay the same.",
    ],
  },
} satisfies ItemDocs;
