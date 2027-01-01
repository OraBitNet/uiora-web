import type { ItemDocs } from "../types";

export default {
  a11y: [
    "每一步的标题是 h3，进度列表用有序列表并标出当前步骤；步骤内容中的字段沿用各自组件的 label 与错误语义。",
    "提交按钮是原生 button，Enter 在表单内提交当前步骤；上一步按钮在第一步禁用。",
    "步骤切换后焦点移到新步骤标题，读屏器知道当前步骤；错误保留在当前步骤内并关联到字段。",
    "reduced motion 下步骤直接切换，高度不做弹簧动画。",
  ],
} satisfies ItemDocs;
