import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "options",
      description: "必填，面板提供的全部回应，例如 { id, label, icon }。icon 传 Lucide 组件而不是元素。",
    },
    {
      name: "value",
      description: "受控值，胶囊顺序与它一致；计数归零的回应会离开回应条。",
    },
    {
      name: "defaultValue",
      description: "非受控初值。",
    },
    {
      name: "onValueChange",
      description: "返回下一份回应列表，以及产生这次变化的那一项。",
    },
    {
      name: "label",
      description: "回应条的可访问名称。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "回应条是 role=\"group\"，每个胶囊是带 aria-pressed 的按钮，名称包含计数与“包含你”。",
    "计数变化由 role=\"status\" 播报；胶囊消失时焦点交接给相邻胶囊或加号。",
    "面板是 role=\"toolbar\"，方向键与 Home/End 移动，Escape 关闭并回到加号。",
  ],
  en: {
    props: {
      options: "Required. All reactions offered by the panel, for example { id, label, icon }. Pass a Lucide component rather than an element for icon.",
      value: "Controlled value; the pills follow its order, and reactions whose count drops to zero leave the bar.",
      defaultValue: "Initial value for uncontrolled usage.",
      onValueChange: "Returns the next list of reactions plus the item that produced this change.",
      label: "Accessible name of the reaction bar.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The reaction bar is role=\"group\" and each pill is a button with aria-pressed whose name includes the count and “includes you”.",
      "Count changes are announced through role=\"status\"; when a pill disappears, focus moves to the adjacent pill or the add button.",
      "The panel is role=\"toolbar\"; arrow keys and Home/End move, and Escape closes it and returns focus to the add button.",
    ],
  },
} satisfies ItemDocs;
