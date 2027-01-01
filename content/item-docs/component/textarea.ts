import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，通过 htmlFor 与多行输入框关联。",
    },
    {
      name: "description",
      description: "字段下方的说明，通过 aria-describedby 关联，适合放实时字数；其中的数字会滚动更新。",
    },
    {
      name: "error",
      description: "错误文案，设置 aria-invalid 并以 role=\"alert\" 的行展示。",
    },
    {
      name: "...props",
      description: "其余属性透传给原生 textarea，包括 ref、rows、value、onChange 与 maxLength。",
    },
  ],
  a11y: [
    "原生 textarea 配真实 label，说明与错误 id 合并进 aria-describedby。",
    "错误设置 aria-invalid，并通过 role=\"alert\" 行播报。",
    "动画文案对读屏器隐藏，同时提供隐藏的纯文本版本。",
    "高度由 rows 与用户拖动决定，不做自动增高，避免与键盘操作抢布局。",
  ],
  en: {
    props: {
      label: "Required. Visible label, associated with the multiline input via htmlFor.",
      description: "Help text below the field, linked via aria-describedby; a good place for a live character count, whose numbers animate as they update.",
      error: "Error message; sets aria-invalid and is displayed in a role=\"alert\" row.",
      "...props": "Remaining props are forwarded to the native textarea, including ref, rows, value, onChange, and maxLength.",
    },
    a11y: [
      "A native textarea paired with a real label; the description and error ids are merged into aria-describedby.",
      "Errors set aria-invalid and are announced through a role=\"alert\" row.",
      "The animated text is hidden from screen readers, with a hidden plain-text version provided instead.",
      "Height is governed by rows and user resizing, with no auto-grow, so it never competes with keyboard interaction for layout.",
    ],
  },
} satisfies ItemDocs;
