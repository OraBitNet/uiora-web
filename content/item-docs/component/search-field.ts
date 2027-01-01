import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，通过 htmlFor 与搜索框关联。",
    },
    {
      name: "value",
      description: "必填，当前搜索词。组件始终受控。",
    },
    {
      name: "onValueChange",
      description: "每次输入与清空时调用；清空会传入空字符串并把焦点交还输入框。",
    },
    {
      name: "...props",
      description: "其余属性透传给输入框，包括 ref、placeholder、name 与 disabled。",
    },
  ],
  a11y: [
    "原生 type=\"search\" 输入配真实 label。",
    "清空按钮名称为“清空搜索”，点击后把焦点交还输入框。",
    "搜索图标对读屏器隐藏；清空按钮占固定槽位，出现时不会改变输入宽度。",
  ],
  en: {
    props: {
      label: "Required. Visible label, associated with the search box via htmlFor.",
      value: "Required. The current search term. The component is always controlled.",
      onValueChange: "Called on every input and on clearing; clearing passes an empty string and returns focus to the input.",
      "...props": "Remaining props are forwarded to the input, including ref, placeholder, name, and disabled.",
    },
    a11y: [
      "A native type=\"search\" input paired with a real label.",
      "The clear button is named “Clear search”, and returns focus to the input when clicked.",
      "The search icon is hidden from screen readers; the clear button occupies a fixed slot, so its appearance does not change the input width.",
    ],
  },
} satisfies ItemDocs;
