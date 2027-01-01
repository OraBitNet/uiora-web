import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "states",
      description: "按顺序排列的状态：{ id, label, icon?, tone?, pendingLabel?, holdFor? }。至少两个。",
    },
    {
      name: "value / defaultValue",
      description: "受控或非受控的当前状态 id，默认第一个。",
      type: "string",
    },
    {
      name: "onValueChange",
      description: "提交到新状态时调用。",
    },
    {
      name: "onAction",
      description: "按下时执行。返回 Promise 时显示 working；reject 显示 failureLabel 并保持原状态。",
    },
    {
      name: "failureLabel",
      description: "失败后 1.8 秒内显示的标签。",
    },
    {
      name: "size",
      description: "高度与内边距。",
    },
    {
      name: "...props",
      description: "其余属性透传给按钮，children、onClick、onChange 与 value 除外。",
    },
  ],
  a11y: [
    "Enter/Space 推进到下一个状态，新状态通过标签变化被读屏器感知。",
    "异步失败时显示 failureLabel 并保持原状态，避免界面假装成功。",
    "只用于会长期保留的状态切换；单次提交结果用 action-button。",
  ],
  en: {
    props: {
      states: "States in order: { id, label, icon?, tone?, pendingLabel?, holdFor? }. At least two.",
      "value / defaultValue": "The controlled or uncontrolled id of the current state; defaults to the first.",
      onValueChange: "Called when committed to a new state.",
      onAction: "Runs when pressed. If it returns a Promise, working is shown; a rejection shows failureLabel and keeps the original state.",
      failureLabel: "The label shown within 1.8 seconds after a failure.",
      size: "Height and padding.",
      "...props": "Remaining props are forwarded to the button, except children, onClick, onChange and value.",
    },
    a11y: [
      "Enter/Space advances to the next state; the new state is perceived by screen readers through the label change.",
      "On async failure it shows failureLabel and keeps the original state, avoiding the interface pretending success.",
      "Use only for state switches that persist long-term; use action-button for one-off submission results.",
    ],
  },
} satisfies ItemDocs;
