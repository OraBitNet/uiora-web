import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "方框右侧的标签，点击标签等同于点击方框。",
    },
    {
      name: "description",
      description: "标签下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "checked",
      description: "受控状态，支持半选。",
      type: "boolean | \"indeterminate\"",
    },
    {
      name: "defaultChecked",
      description: "非受控时的初始状态。",
      type: "boolean | \"indeterminate\"",
      defaultNote: "false",
    },
    {
      name: "onCheckedChange",
      description: "状态变化时调用。",
      type: "(checked: boolean | \"indeterminate\") => void",
    },
    {
      name: "disabled",
      description: "禁用勾选，标签与说明仍然可读。",
      type: "boolean",
      defaultNote: "false",
    },
  ],
  a11y: [
    "state 支持 aria-checked=\"mixed\" 半选，勾选与横线的形变只是视觉表达，状态始终由 ARIA 提供。",
    "label 通过 htmlFor 关联控件，description 通过 aria-describedby 关联，读屏器会一起播报。",
    "空格键勾选；方框之外的整个标签区域都可点击，命中区域与视觉尺寸无关。",
  ],
  en: {
    props: {
      label: "Label to the right of the box; clicking the label is equivalent to clicking the box.",
      description: "Description below the label, associated via aria-describedby.",
      checked: "Controlled state, supporting indeterminate.",
      defaultChecked: "Initial state when uncontrolled.",
      onCheckedChange: "Called when the state changes.",
      disabled: "Disables checking, while the label and description remain readable.",
    },
    a11y: [
      "The state supports aria-checked=\"mixed\" for indeterminate; the checkmark and dash morph are visual only, and the state is always conveyed through ARIA.",
      "The label is associated with the control via htmlFor and the description via aria-describedby, so screen readers announce them together.",
      "Space toggles the checkbox; the entire label area outside the box is clickable, and the hit area is independent of the visual size.",
    ],
  },
} satisfies ItemDocs;
