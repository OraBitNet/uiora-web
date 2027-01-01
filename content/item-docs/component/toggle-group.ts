import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "type",
      description: "单选时按压态独占，多选时各项独立开关。",
      defaultNote: "\"single\"",
    },
    {
      name: "value",
      description: "受控的按下列表，单选时是字符串。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始按下列表。",
    },
    {
      name: "onValueChange",
      description: "按下状态变化时调用，类型跟随 type。",
    },
    {
      name: "label",
      description: "分组的可访问名称。",
    },
    {
      name: "size",
      description: "选项高度。",
    },
    {
      name: "disabled",
      description: "禁用整组开关。",
    },
    {
      name: "ToggleGroupItem",
      description: "单个开关：value、label、children 与 disabled。只显示图标时必须提供 label。",
      type: "ToggleGroupItemProps",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "分组是带 label 的 role=\"radiogroup\"（单选）或 role=\"group\"（多选），组内只有一个 Tab 停点。",
    "单选时选项是 role=\"radio\" 并用 aria-checked，多选时是 button 并用 aria-pressed。",
    "方向键、Home 与 End 在选项之间移动，空格或 Enter 切换；只显示图标的选项必须提供 label。",
  ],
  en: {
    props: {
      type: "In single mode the pressed state is exclusive; in multiple mode each item toggles independently.",
      value: "Controlled list of pressed values; a string in single mode.",
      defaultValue: "Initial list of pressed values when uncontrolled.",
      onValueChange: "Called when the pressed state changes; the type follows type.",
      label: "Accessible name of the group.",
      size: "Option height.",
      disabled: "Disables the entire toggle group.",
      ToggleGroupItem: "A single toggle: value, label, children, and disabled. A label is required when showing only an icon.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The group is role=\"radiogroup\" (single) or role=\"group\" (multiple) with a label, and there is a single Tab stop within the group.",
      "In single mode options are role=\"radio\" with aria-checked; in multiple mode they are buttons with aria-pressed.",
      "The arrow keys, Home, and End move between options, and Space or Enter toggles; options showing only an icon must provide a label.",
    ],
  },
} satisfies ItemDocs;
