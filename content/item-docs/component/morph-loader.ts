import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "variant",
      description: "加载时四条笔画组成的形态。",
    },
    {
      name: "status",
      description: "循环加载、折叠为勾或折叠为叉。",
    },
    {
      name: "size",
      description: "渲染尺寸（px）；内部使用 24 单位网格。",
    },
    {
      name: "strokeWidth",
      description: "轮廓与结果笔画的粗细。",
    },
    {
      name: "tone",
      description: "结果状态是否使用 success 与 danger 语义色。",
    },
    {
      name: "label",
      description: "加载状态的可访问文案。",
    },
    {
      name: "successLabel",
      description: "成功状态的可访问文案。",
    },
    {
      name: "errorLabel",
      description: "失败状态的可访问文案。",
    },
    {
      name: "decorative",
      description: "移除状态角色与文字，用于外层控件已说明状态的场景。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
      type: "string",
    },
    {
      name: "style",
      description: "根节点内联样式。",
      type: "CSSProperties",
    },
  ],
  a11y: [
    "默认根节点是 role=status，图形本身隐藏；加载、成功与失败分别使用 label、successLabel 和 errorLabel。",
    "decorative 用于外层按钮或状态已经说明结果的场景，此时不输出状态角色与重复文字。",
    "尺寸始终保持 size × size，形态和结果切换不会使周围布局移动。",
    "reduced motion 下每种形态与结果静态呈现并即时切换。",
  ],
} satisfies ItemDocs;
