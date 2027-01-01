import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "signer",
      description: "印在基线下方、基线之外的签名人姓名。",
    },
    {
      name: "hint",
      description: "落笔前显示在基线上的提示。",
    },
    {
      name: "defaultColor",
      description: "初始墨水颜色，颜色本身取自主题 token。",
    },
    {
      name: "defaultWidth",
      description: "初始笔触粗细。",
    },
    {
      name: "onChange",
      description: "每次变化后回传笔画，包括撤销、重做与清除。",
    },
    {
      name: "fileName",
      description: "导出文件名的前缀，不含扩展名。",
    },
    {
      name: "label",
      description: "绘制区域的可访问名称。",
    },
    {
      name: "className",
      description: "根节点上的类名。",
    },
  ],
  a11y: [
    "绘制区域是可聚焦的 role=\"img\"，aria-roledescription 为签名板，名称包含当前笔画数，快捷键通过 aria-describedby 关联视觉隐藏说明。",
    "墨水颜色与笔画粗细是两套 radiogroup，方向键在组内切换，选中项保留唯一 Tab 停点。",
    "撤销、重做、回放、清除与导出都是带 aria-label 的按钮，禁用状态用原生 disabled 表达；清除与回放都可通过撤销恢复。",
    "添加、撤销、重做、清除、导出与回放结果经 aria-live=\"polite\" 播报。",
  ],
  en: {
    props: {
      signer: "Name of the signer printed below and outside the baseline.",
      hint: "Hint shown on the baseline before the first stroke.",
      defaultColor: "Initial ink color; the colors themselves come from theme tokens.",
      defaultWidth: "Initial stroke width.",
      onChange: "Returns the strokes after every change, including undo, redo and clear.",
      fileName: "Prefix of the exported file name, without the extension.",
      label: "Accessible name of the drawing area.",
      className: "Class name applied to the root node.",
    },
    a11y: [
      "The drawing area is a focusable role=\"img\" whose aria-roledescription is signature pad; its name includes the current stroke count, and the shortcuts are linked through aria-describedby to visually hidden instructions.",
      "Ink color and stroke width are two radiogroups; arrow keys switch within a group, and the selected option keeps the single tab stop.",
      "Undo, redo, replay, clear and export are buttons with aria-label, and the disabled state uses the native disabled attribute; both clear and replay can be restored with undo.",
      "Add, undo, redo, clear, export and replay results are announced through aria-live=\"polite\".",
    ],
  },
} satisfies ItemDocs;
