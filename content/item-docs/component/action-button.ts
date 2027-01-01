import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "空闲状态的标签，同时作为可访问名称。",
    },
    {
      name: "onAction",
      description: "按下时执行。返回 Promise 时，pending 状态持续到 settle。",
    },
    {
      name: "pendingLabel",
      description: "执行中的标签。",
    },
    {
      name: "successLabel",
      description: "执行成功后的标签。",
    },
    {
      name: "resetAfterMs",
      description: "成功后回到空闲的延迟。设为 0 时保留成功状态。",
    },
    {
      name: "onActionError",
      description: "执行失败时调用，按钮回到空闲状态。",
    },
    {
      name: "...props",
      description: "其余属性透传给按钮，onClick 除外。",
    },
  ],
  a11y: [
    "label 同时是可见标签与可访问名称，保持简短并说明动作结果。",
    "异步执行期间按钮保留焦点，用 aria-busy 标记；成功后标签在原位更新。",
    "失败时回到空闲状态，并调用 onActionError 让页面给出可读的失败说明。",
  ],
  en: {
    props: {
      label: "The idle-state label, which also serves as the accessible name.",
      onAction: "Runs when pressed. If it returns a Promise, the pending state lasts until it settles.",
      pendingLabel: "The label while the action is running.",
      successLabel: "The label after the action succeeds.",
      resetAfterMs: "Delay before returning to idle after success. Set to 0 to keep the success state.",
      onActionError: "Called when the action fails; the button returns to the idle state.",
      "...props": "Remaining props are forwarded to the button, except onClick.",
    },
    a11y: [
      "label is both the visible label and the accessible name; keep it short and describe the outcome of the action.",
      "During async execution the button keeps focus and is marked with aria-busy; on success the label updates in place.",
      "On failure it returns to the idle state and calls onActionError so the page can provide a readable failure message.",
    ],
  },
} satisfies ItemDocs;
