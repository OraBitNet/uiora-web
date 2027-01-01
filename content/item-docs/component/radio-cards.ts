import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "options",
      description: "选项卡片 { value, label, description?, meta?, icon?, disabled?, disabledReason? }。",
    },
    {
      name: "value",
      description: "受控的选中值。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始选中值。",
    },
    {
      name: "onValueChange",
      description: "选择变化时调用。",
    },
    {
      name: "layout",
      description: "网格排列或整行列表。",
    },
    {
      name: "minColumnWidth",
      description: "网格列的最小宽度，低于它就减少一列。",
    },
    {
      name: "name",
      description: "表单字段名，写入隐藏 input。",
    },
    {
      name: "required",
      description: "标记隐藏 input 为必填。",
      defaultNote: "false",
    },
    {
      name: "disabled",
      description: "禁用整组卡片。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
      type: "string",
    },
  ],
  a11y: [
    "容器是 role=\"radiogroup\"，卡片是 role=\"radio\" 并带 aria-checked 与 aria-disabled，只有一个 Tab 停点。",
    "方向键移动并选中，空格或 Enter 选中当前卡片；禁用卡片会被跳过，disabledReason 说明原因。",
    "选中的描边环与圆点对读屏器隐藏，名称与价格等文本通过 aria-labelledby / aria-describedby 关联。",
  ],
  en: {
    props: {
      options: "Option cards { value, label, description?, meta?, icon?, disabled?, disabledReason? }.",
      value: "Controlled selected value.",
      defaultValue: "Initial selected value when uncontrolled.",
      onValueChange: "Called when the selection changes.",
      layout: "Grid layout or full-width list.",
      minColumnWidth: "Minimum width of a grid column; below it, one column is dropped.",
      name: "Form field name, written into a hidden input.",
      required: "Marks the hidden input as required.",
      disabled: "Disables the entire set of cards.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The container is role=\"radiogroup\"; cards are role=\"radio\" with aria-checked and aria-disabled, with a single Tab stop.",
      "The arrow keys move and select, and Space or Enter selects the current card; disabled cards are skipped, and disabledReason explains why.",
      "The selected outline ring and dot are hidden from screen readers; text such as the name and price is associated via aria-labelledby / aria-describedby.",
    ],
  },
} satisfies ItemDocs;
