import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，同时用作列表的名称。",
    },
    {
      name: "options",
      description: "选项列表，每项为 { value, label, disabled?, keywords? }；keywords 也参与匹配。",
    },
    {
      name: "value",
      description: "受控的选中值，空字符串表示未选中。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      description: "选中或清空时调用，清空传空字符串。",
    },
    {
      name: "description",
      description: "输入框下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "placeholder",
      description: "没有选中值时的占位文字；输入筛选期间占位仍是它。",
    },
    {
      name: "emptyMessage",
      description: "筛选无结果时状态行的文案。",
    },
    {
      name: "className",
      description: "追加在控件外层容器上的类名。",
    },
    {
      name: "...props",
      description: "透传给输入框，包括 ref、id、name、disabled 与 onFocus。",
    },
  ],
  a11y: [
    "输入框是 role=\"combobox\"，带 aria-expanded、aria-controls、aria-autocomplete=\"list\" 与 aria-activedescendant。",
    "选项是 role=\"option\"，带 aria-selected 与 aria-disabled，列表名称为「<标签> options」。",
    "无结果时用 role=\"status\" 的状态行播报，清空按钮名称为「Clear selection」。",
    "上下方向键在可用项之间循环移动，Enter 选中，Escape 关闭并丢弃当前关键字。",
  ],
  en: {
    props: {
      label: "Visible label, also used as the name of the list.",
      options: "List of options, each as { value, label, disabled?, keywords? }; keywords also participate in matching.",
      value: "Controlled selected value; an empty string means nothing is selected.",
      defaultValue: "Initial value when uncontrolled.",
      onValueChange: "Called when selecting or clearing; clearing passes an empty string.",
      description: "Description below the input, associated via aria-describedby.",
      placeholder: "Placeholder text shown when no value is selected; it stays the same while filtering.",
      emptyMessage: "Text for the status row when filtering yields no results.",
      className: "Class name appended to the control's outer container.",
      "...props": "Forwarded to the input, including ref, id, name, disabled, and onFocus.",
    },
    a11y: [
      "The input is role=\"combobox\" with aria-expanded, aria-controls, aria-autocomplete=\"list\", and aria-activedescendant.",
      "Options are role=\"option\" with aria-selected and aria-disabled; the list is named “<label> options”.",
      "When there are no results, a status row with role=\"status\" announces it; the clear button is named “Clear selection”.",
      "The up and down arrow keys cycle through available items, Enter selects, and Escape closes and discards the current keyword.",
    ],
  },
} satisfies ItemDocs;
