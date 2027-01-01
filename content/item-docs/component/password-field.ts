import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，通过 htmlFor 与输入框关联。",
    },
    {
      name: "description",
      description: "字段下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "messages",
      description: "显示与隐藏切换按钮的名称，用于翻译或改写；只传需要覆盖的字段。",
      defaultNote: "{ showPassword: \"Show password\", hidePassword: \"Hide password\" }",
    },
    {
      name: "...props",
      description: "其余属性透传给输入框，包括 ref、value、onChange、name 与 autoComplete。密码框的 type 由组件自己维护。",
    },
  ],
  a11y: [
    "显示与隐藏切换是原生 button，带 aria-pressed，名称在“显示密码”与“隐藏密码”之间切换。",
    "说明通过 aria-describedby 关联，密码框始终保留可见标签。",
    "把 autoComplete 设为 current-password 或 new-password，让密码管理器正常工作。",
    "切换不会移动焦点，键盘用户按 Enter 或 Space 即可操作。",
  ],
  en: {
    props: {
      label: "Required. Visible label, associated with the input via htmlFor.",
      description: "Help text below the field, linked via aria-describedby.",
      messages: "Labels for the show/hide toggle button, for translation or rewording; pass only the fields you need to override.",
      "...props": "Remaining props are forwarded to the input, including ref, value, onChange, name, and autoComplete. The password field's type is managed by the component itself.",
    },
    a11y: [
      "The show/hide toggle is a native button with aria-pressed, whose label switches between “Show password” and “Hide password”.",
      "The description is linked via aria-describedby, and the password field always keeps a visible label.",
      "Set autoComplete to current-password or new-password so password managers work correctly.",
      "Toggling does not move focus; keyboard users can activate it with Enter or Space.",
    ],
  },
} satisfies ItemDocs;
