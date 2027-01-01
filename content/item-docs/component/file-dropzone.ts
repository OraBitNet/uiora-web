import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "accept",
      description: "与原生 accept 写法一致的类型限制，例如 \".pdf,image/*\"，不符合的文件会被拒绝并给出原因。",
    },
    {
      name: "multiple",
      description: "是否允许一次添加多个文件。",
    },
    {
      name: "maxFiles",
      description: "列表最多容纳的文件数。",
    },
    {
      name: "onFilesChange",
      description: "列表变化时回传当前的 File 对象。",
    },
    {
      name: "label",
      description: "投放区的主提示。",
    },
    {
      name: "description",
      description: "投放区的次提示。",
    },
    {
      name: "defaultItems",
      description: "挂载时已存在的行，例如之前的上传记录，不播放入场动画。",
    },
    {
      name: "onUpload",
      description: "逐个上传新文件。用 onProgress 汇报进度，成功时 resolve，失败时 reject 一个 Error，其 message 会成为该行的失败原因；移除行会 abort signal。",
    },
    {
      name: "maxSize",
      description: "字节数上限。超过的文件直接失败并给出大小原因，不会上传。",
    },
    {
      name: "listPlacement",
      description: "文件列表渲染在投放区下方还是嵌入其边缘。",
    },
    {
      name: "note",
      description: "替换描述下方的小字，默认根据类型与大小上限生成。",
    },
    {
      name: "dropLabel",
      description: "文件悬停在投放区时替换主提示的文案。",
    },
    {
      name: "compactAt",
      description: "列表达到该数量后，投放区折叠成一条细栏。",
    },
    {
      name: "className",
      description: "根节点上的类名。",
    },
  ],
  a11y: [
    "投放区是原生 button，Enter 与空格打开系统选择框，隐藏的 file input 移出 Tab 序列。",
    "上传中的行用 role=\"progressbar\" 与 aria-valuenow 表达进度，移除与重试按钮的名称带上文件名。",
    "新增、完成与失败经 role=\"status\" 礼貌播报，类型与大小等拒绝原因用 role=\"alert\"。",
    "列表内 ↑↓ 在相邻行的同一动作间移动焦点，Delete 与 Backspace 移除当前行，移除后焦点落到相邻行而不是页面顶部。",
  ],
  en: {
    props: {
      accept: "Type restriction in the same format as the native accept, for example “.pdf,image/*”; files that do not match are rejected with a reason.",
      multiple: "Whether several files can be added at once.",
      maxFiles: "Maximum number of files the list can hold.",
      onFilesChange: "Returns the current File objects when the list changes.",
      label: "Primary prompt of the drop area.",
      description: "Secondary prompt of the drop area.",
      defaultItems: "Rows that already exist on mount, such as earlier uploads; they do not animate in.",
      onUpload: "Uploads new files one by one. Report progress with onProgress, resolve on success, or reject an Error whose message becomes the failure reason for that row; removing a row aborts the signal.",
      maxSize: "Byte limit. Files that exceed it fail immediately with a size reason and are never uploaded.",
      listPlacement: "Whether the file list renders below the drop area or inside its edge.",
      note: "Small text that replaces the description, generated from the type and size limits by default.",
      dropLabel: "Copy that replaces the primary prompt while a file hovers over the drop area.",
      compactAt: "Once the list reaches this count, the drop area collapses into a slim bar.",
      className: "Class name applied to the root node.",
    },
    a11y: [
      "The drop area is a native button; Enter and Space open the system picker, and the hidden file input is removed from the tab order.",
      "Rows that are uploading express progress with role=\"progressbar\" and aria-valuenow, and the names of the remove and retry buttons include the file name.",
      "Adds, completions and failures are announced politely through role=\"status\"; rejection reasons such as type and size use role=\"alert\".",
      "Within the list, ↑↓ move focus between the same action on adjacent rows, Delete and Backspace remove the current row, and after removal focus lands on the adjacent row rather than the top of the page.",
    ],
  },
} satisfies ItemDocs;
