import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "分组名称，渲染为 fieldset 的 legend。",
    },
    {
      name: "options",
      description: "按顺序排列的可见选项，说明显示在标签下方。",
    },
    {
      name: "value",
      description: "受控的选中值。",
    },
    {
      name: "onValueChange",
      description: "选择变化时调用。",
    },
    {
      name: "name",
      description: "表单字段名，默认使用组件实例的 id。",
    },
  ],
  a11y: [
    "分组是带 legend 的 fieldset，读屏器会把分组名称与每个选项一起播报。",
    "原生 input[type=radio] 承载语义与键盘行为，方向键在选项之间移动并自动选中。",
    "高亮条只是视觉层，选中状态由 input 的 checked 决定；说明文字属于选项标签的一部分。",
  ],
  en: {
    props: {
      label: "Group name, rendered as the fieldset legend.",
      options: "Visible options in order; the description is shown below the label.",
      value: "Controlled selected value.",
      onValueChange: "Called when the selection changes.",
      name: "Form field name; defaults to the component instance's id.",
    },
    a11y: [
      "The group is a fieldset with a legend, so screen readers announce the group name along with each option.",
      "Native input[type=radio] carries the semantics and keyboard behavior; the arrow keys move between options and select automatically.",
      "The highlight bar is only a visual layer; the selected state is determined by the input's checked value, and the description text is part of the option's label.",
    ],
  },
} satisfies ItemDocs;
