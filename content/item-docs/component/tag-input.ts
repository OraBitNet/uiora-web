import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，与内部的文本输入关联。",
    },
    {
      name: "value",
      description: "受控标签列表。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始标签。",
    },
    {
      name: "onValueChange",
      description: "每次增删后返回完整列表。",
    },
    {
      name: "placeholder",
      description: "没有标签时的占位文案。",
    },
    {
      name: "description",
      description: "字段下方的说明文案。",
    },
    {
      name: "id",
      description: "输入框 id，省略时自动生成。",
    },
  ],
  a11y: [
    "每个标签的删除按钮名称为「移除 <标签>」；添加、删除、挑选与重复都经礼貌播报区域播出。",
    "退格在输入开头先选中最后一个标签，再按一次删除；左右方向键在标签与输入框之间移动挑选。",
    "输入框失焦时会把尚未提交的草稿变成标签，避免文字丢失。",
    "标签之间可键盘挑选，选中态用环与 aria 状态同时表达，不依赖颜色。",
  ],
  en: {
    props: {
      label: "Required. The visible label, associated with the inner text input.",
      value: "Controlled tag list.",
      defaultValue: "Initial tags when uncontrolled.",
      onValueChange: "Returns the full list after each add or remove.",
      placeholder: "Placeholder text when there are no tags.",
      description: "Descriptive text below the field.",
      id: "Input id; generated automatically when omitted.",
    },
    a11y: [
      "Each tag's remove button is named “Remove <tag>”; adding, removing, selecting, and duplicates are all announced through a polite live region.",
      "Backspace at the start of the input first selects the last tag, then deletes it on the next press; the left and right arrow keys move selection between tags and the input.",
      "When the input loses focus, any uncommitted draft becomes a tag so no text is lost.",
      "Tags can be selected with the keyboard; the selected state is conveyed by both a ring and an aria state, without relying on color.",
    ],
  },
} satisfies ItemDocs;
