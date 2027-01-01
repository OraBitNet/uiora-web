import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，同时用作列表的名称。",
    },
    {
      name: "options",
      description: "按列表顺序排列的选项，每项为 { value, label, disabled? }。",
    },
    {
      name: "value",
      description: "受控的已选值。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始选中值。",
    },
    {
      name: "onValueChange",
      description: "选择变化时调用，传入完整的选中数组。",
    },
    {
      name: "placeholder",
      description: "没有选中项时的文字。",
    },
    {
      name: "description",
      description: "触发器下方的说明文案。",
    },
    {
      name: "maxVisible",
      description: "触发器里最多显示几个 chip，其余收进 +N 计数。",
    },
    {
      name: "disabled",
      description: "禁用触发器并隐藏清空按钮。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "触发器带 aria-haspopup=\"listbox\" 与 aria-expanded，名称由标签与隐藏的已选标签摘要拼接而成。",
    "菜单是 aria-multiselectable 的 listbox，选项带 aria-selected 与 aria-disabled；Enter 切换当前项，菜单保持打开。",
    "清空按钮名称为「Clear selections」；可见 chip 对读屏器隐藏，改由摘要播报，不会逐条重复。",
    "上下方向键在可用项之间循环移动，Escape 关闭菜单，焦点留在触发器上。",
  ],
  en: {
    props: {
      label: "Visible label, also used as the name of the list.",
      options: "Options in list order, each as { value, label, disabled? }.",
      value: "Controlled selected values.",
      defaultValue: "Initial selected values when uncontrolled.",
      onValueChange: "Called when the selection changes, passing the full array of selected values.",
      placeholder: "Text shown when nothing is selected.",
      description: "Description text below the trigger.",
      maxVisible: "Maximum number of chips shown in the trigger; the rest are collapsed into a +N count.",
      disabled: "Disables the trigger and hides the clear button.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The trigger has aria-haspopup=\"listbox\" and aria-expanded; its name is composed from the label and a hidden summary of the selected labels.",
      "The menu is a listbox with aria-multiselectable; options have aria-selected and aria-disabled. Enter toggles the current item and the menu stays open.",
      "The clear button is named “Clear selections”; visible chips are hidden from screen readers and announced through the summary instead, so they aren't repeated one by one.",
      "The up and down arrow keys cycle through available items, and Escape closes the menu while keeping focus on the trigger.",
    ],
  },
} satisfies ItemDocs;
