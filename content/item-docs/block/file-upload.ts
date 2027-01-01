import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "accept",
      description: "逗号分隔的扩展名或 MIME 类型，支持 image/* 这类通配写法。",
    },
    {
      name: "disabled",
      description: "禁用拖放区与文件选择器。",
    },
    {
      name: "label",
      description: "拖放区的标题，同时作为可访问名称的一部分。",
    },
    {
      name: "description",
      description: "标题下方的帮助文本，通过 aria-describedby 与拖放区关联。",
    },
    {
      name: "multiple",
      description: "允许一次选择多个文件；关闭后新文件会替换原有列表。",
    },
    {
      name: "maxSize",
      description: "单个文件的最大字节数，超出时保留在列表中并显示错误。",
    },
    {
      name: "value",
      description: "受控文件列表；不传时由组件内部维护。",
    },
    {
      name: "onChange",
      description: "文件新增、删除或校验结果变化时调用。",
    },
    {
      name: "onUpload",
      description: "逐文件上传。通过 options.onProgress 回报 0–100，完成后 resolve；remove 或替换时会触发 options.signal 中止。",
    },
  ],
  a11y: [
    "拖放区是 role=\"button\"，Enter 与 Space 都能打开文件选择器；隐藏的 file input 只负责接收文件。",
    "accept 与 maxSize 的校验结果会显示在文件行内，并以 polite 实时状态播报；错误文案不能只靠颜色。",
    "每个文件都有包含文件名的 Remove 与 Retry 可访问名称；删除后焦点移到相邻文件的删除按钮，列表清空后回到拖放区。",
    "上传进度同时显示百分比文本；reduced motion 下进度条与文件行高度即时变化。",
  ],
  en: {
    a11y: [
      "The drop target is role=\"button\"; both Enter and Space open the file picker, while the hidden file input only receives files.",
      "accept and maxSize validation appears on the file row and is announced through a polite status region; errors never rely on color alone.",
      "Every remove and retry button includes the file name in its accessible name; after removal focus moves to the next remove button, or back to the drop target when the list is empty.",
      "Upload progress includes a readable percentage; under reduced motion the progress bar and row heights change instantly.",
    ],
  },
} satisfies ItemDocs;
