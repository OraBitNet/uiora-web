import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "显示在轨道右侧的文字，同时作为可访问名称。",
    },
    {
      name: "checked",
      description: "受控的开关状态。",
      type: "boolean",
    },
    {
      name: "defaultChecked",
      description: "非受控时的初始状态。",
      type: "boolean",
      defaultNote: "false",
    },
    {
      name: "onCheckedChange",
      description: "状态变化时调用。",
      type: "(checked: boolean) => void",
    },
    {
      name: "disabled",
      description: "禁用开关，仍保留可读的当前状态。",
      type: "boolean",
      defaultNote: "false",
    },
    {
      name: "className",
      description: "追加在按钮上的类名。",
      type: "string",
    },
  ],
  a11y: [
    "开关由原生 button 承载 role=\"switch\"，状态通过 aria-checked 表达，读作「开」或「关」。",
    "label 同时是可见文字与可访问名称；没有 label 时必须提供 aria-label。",
    "空格键切换，禁用时不进入 Tab 顺序；滑块与轨道的拉伸只是视觉反馈，不承担状态信息。",
  ],
  en: {
    props: {
      label: "Text shown to the right of the track, also used as the accessible name.",
      checked: "Controlled switch state.",
      defaultChecked: "Initial state when uncontrolled.",
      onCheckedChange: "Called when the state changes.",
      disabled: "Disables the switch while keeping the current state readable.",
      className: "Class name appended to the button.",
    },
    a11y: [
      "The switch is a native button with role=\"switch\"; state is exposed via aria-checked and read as “on” or “off”.",
      "label is both the visible text and the accessible name; without a label you must provide an aria-label.",
      "Space toggles it; when disabled it is skipped in tab order; the knob and track stretch are visual feedback only and carry no state.",
    ],
  },
} satisfies ItemDocs;
