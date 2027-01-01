import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "评分项的名称，同时用于星级的可访问描述。",
    },
    {
      name: "value",
      description: "受控的评分值。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始值。",
    },
    {
      name: "onChange",
      description: "提交评分时调用，0 表示已清除。",
    },
    {
      name: "max",
      description: "星星数量。",
    },
    {
      name: "readOnly",
      description: "只读展示，不接收指针与键盘输入。",
    },
    {
      name: "disabled",
      description: "禁用评分。",
    },
    {
      name: "description",
      description: "星星下方的说明文字。",
    },
    {
      name: "size",
      description: "星星尺寸。",
    },
    {
      name: "allowHalf",
      description: "允许半星，指针与方向键都按半星移动。",
    },
    {
      name: "allowClear",
      description: "再次点击当前值或按 Backspace、Delete 清除评分。",
    },
    {
      name: "showValue",
      description: "在星星旁显示当前值的文字说明。",
    },
    {
      name: "valueLabels",
      description: "每个整星对应的词，默认从 Poor 到 Excellent。",
    },
    {
      name: "emptyLabel",
      description: "没有评分时显示在星星旁的文字。",
    },
    {
      name: "name",
      description: "表单字段名，写入隐藏 input。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "可编辑时星星组是带 label 的 role=\"radiogroup\"，只读时转为 role=\"img\" 并读出当前分值。",
    "方向键按步长移动，Backspace 与 Delete 清除，变化通过礼貌区域播报；隐藏 input 让值随表单提交。",
    "星星填充是视觉层，当前值与每颗星的名称由 aria-label 提供，不只靠图形表达。",
  ],
  en: {
    props: {
      label: "Name of the rating item, also used for the stars' accessible description.",
      value: "Controlled rating value.",
      defaultValue: "Initial value when uncontrolled.",
      onChange: "Called when the rating is submitted; 0 means it has been cleared.",
      max: "Number of stars.",
      readOnly: "Read-only display that accepts no pointer or keyboard input.",
      disabled: "Disables rating.",
      description: "Description text below the stars.",
      size: "Star size.",
      allowHalf: "Allows half stars; both the pointer and arrow keys move in half-star steps.",
      allowClear: "Clears the rating by clicking the current value again or pressing Backspace or Delete.",
      showValue: "Shows a text label of the current value next to the stars.",
      valueLabels: "A word for each whole star, defaulting from Poor to Excellent.",
      emptyLabel: "Text shown next to the stars when there is no rating.",
      name: "Form field name, written into a hidden input.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "When editable, the star group is role=\"radiogroup\" with a label; when read-only, it becomes role=\"img\" and reads out the current value.",
      "The arrow keys move by one step, Backspace and Delete clear, and changes are announced through a polite region; a hidden input lets the value submit with the form.",
      "Star fills are a visual layer; the current value and the name of each star are provided via aria-label, not conveyed by graphics alone.",
    ],
  },
} satisfies ItemDocs;
