import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "必填，已保存的值；非编辑状态下外部传入的新值会替换当前文本。",
    },
    {
      name: "onSave",
      description: "必填，保存新值。返回 Promise 时展示保存中，reject 时回滚并允许重试。",
    },
    {
      name: "label",
      description: "必填，可访问名称，例如“项目名称”。",
    },
    {
      name: "validate",
      description: "返回错误文案时阻止保存，并把错误挂在字段上。",
    },
    {
      name: "placeholder",
      description: "值为空时显示的占位文案。",
    },
    {
      name: "multiline",
      description: "换行并随内容增高；Enter 仍然保存，Shift+Enter 插入换行。",
    },
    {
      name: "variant",
      description: "字号风格：title 用于名称与标题，body 用于描述。",
    },
    {
      name: "as",
      description: "承载文本的元素，让标题在页面结构里仍然是标题。",
      defaultNote: "\"span\"",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "静止文本是原生按钮，名称为“标签: 值”，可聚焦并被读屏器识别为可编辑。",
    "编辑框带 aria-label 与 aria-invalid，校验与保存错误进入礼貌播报区域并通过 aria-describedby 关联。",
    "保存进度与结果通过 role=\"status\" 播报，保存与取消按钮都有可读名称。",
    "Enter 或 Space 开始编辑，Enter 保存，Escape 取消，Tab 离开时保存。",
  ],
  en: {
    props: {
      value: "Required. The saved value; when not editing, a new value passed in from outside replaces the current text.",
      onSave: "Required. Saves the new value. Returning a Promise shows a saving state; on reject it rolls back and allows retrying.",
      label: "Required. The accessible name, e.g. “Project name”.",
      validate: "Returning an error message prevents saving and attaches the error to the field.",
      placeholder: "The placeholder shown when the value is empty.",
      multiline: "Wraps and grows with the content; Enter still saves and Shift+Enter inserts a line break.",
      variant: "Type scale: title for names and headings, body for descriptions.",
      as: "The element that carries the text, so a heading remains a heading in the page structure.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The rest-state text is a native button named “label: value”, focusable and recognized by screen readers as editable.",
      "The edit box has aria-label and aria-invalid; validation and save errors go into a polite live region and are linked via aria-describedby.",
      "Save progress and results are announced through role=\"status\", and both the save and cancel buttons have readable names.",
      "Enter or Space starts editing, Enter saves, Escape cancels, and tabbing away saves.",
    ],
  },
} satisfies ItemDocs;
