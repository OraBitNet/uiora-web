import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，通过 htmlFor 与输入框关联。",
    },
    {
      name: "description",
      description: "字段下方的说明，通过 aria-describedby 关联；文案里的数字会按增减方向滚动。",
    },
    {
      name: "error",
      description: "错误文案，设置 aria-invalid 并以 role=\"alert\" 的行展示；为空时不占高度。",
    },
    {
      name: "...props",
      description: "其余属性透传给原生 input，包括 ref、type、value、onChange、placeholder 与 disabled。",
    },
  ],
  a11y: [
    "label 与输入框通过 htmlFor 关联，description 与 error 的 id 合并进 aria-describedby，读屏器一次读到说明与错误。",
    "error 非空时设置 aria-invalid，并用 role=\"alert\" 立即播报。",
    "滚动更新的辅助文案对读屏器隐藏，另提供视觉隐藏的纯文本，避免重复朗读。",
    "键盘焦点由 foundation 的 :focus-visible 统一提供，字段只用边框颜色表达焦点，不额外画环。",
  ],
  en: {
    props: {
      label: "Required visible label, associated with the input via htmlFor.",
      description: "Helper text below the field, associated via aria-describedby; digits in the text roll in the direction of the change.",
      error: "Error text that sets aria-invalid and renders as a row with role=\"alert\"; takes no height when empty.",
      "...props": "Remaining attributes pass through to the native input, including ref, type, value, onChange, placeholder, and disabled.",
    },
    a11y: [
      "label and input are associated via htmlFor; the ids of description and error merge into aria-describedby so a screen reader reads the hint and error at once.",
      "When error is non-empty, set aria-invalid and announce immediately with role=\"alert\".",
      "Animated helper text is hidden from screen readers, with a visually hidden plain-text version to avoid double reading.",
      "Keyboard focus comes from foundation's :focus-visible; the field shows focus with border color only and draws no extra ring.",
    ],
  },
} satisfies ItemDocs;
