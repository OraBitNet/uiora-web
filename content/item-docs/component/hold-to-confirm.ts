import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "指令与动作，例如“按住删除项目”。",
    },
    {
      name: "onConfirm",
      description: "按住完成时调用一次。",
    },
    {
      name: "confirmedLabel",
      description: "完成后的标签。",
    },
    {
      name: "duration",
      description: "按住时长（毫秒）。",
    },
    {
      name: "icon",
      description: "前置图标，完成后换成绘制的勾。",
    },
    {
      name: "tone",
      description: "填充颜色。",
    },
    {
      name: "confirmed",
      description: "受控的完成状态。设回 false 可重置；不传时由组件自己维护。",
    },
    {
      name: "onHoldChange",
      description: "按住开始与结束时调用，可用于提示“继续按住”。",
    },
    {
      name: "...props",
      description: "其余属性透传给按钮，children 与 onClick 除外。",
    },
  ],
  a11y: [
    "键盘用户通过按住 Space 或 Enter 完成，提前松开回退。",
    "Tab 离开会取消按住；不要用这个组件替代需要阅读说明的确认。",
    "label 要同时说明指令与动作，例如“按住删除项目”。",
  ],
  en: {
    props: {
      label: "The instruction and the action, for example “Hold to delete project”.",
      onConfirm: "Called once when the hold completes.",
      confirmedLabel: "The label shown after completion.",
      duration: "Hold duration in milliseconds.",
      icon: "Leading icon, replaced by a drawn check mark after completion.",
      tone: "Fill color.",
      confirmed: "Controlled completion state. Set it back to false to reset; when omitted, the component manages it internally.",
      onHoldChange: "Called when holding starts and ends; use it to show a “keep holding” hint.",
      "...props": "Remaining attributes are forwarded to the button, except children and onClick.",
    },
    a11y: [
      "Keyboard users complete it by holding Space or Enter, and releasing early rolls the action back.",
      "Leaving with Tab cancels the hold; do not use this component in place of a confirmation that needs to be read.",
      "label must state both the instruction and the action, for example “Hold to delete project”.",
    ],
  },
} satisfies ItemDocs;
