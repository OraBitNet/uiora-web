import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "收起状态的 pill 文案，同时作为按钮名称。",
    },
    {
      name: "title",
      description: "面板顶部的标题。",
    },
    {
      name: "moods",
      description: "情绪选项数组：value、label、icon、prompt。",
    },
    {
      name: "placeholder",
      description: "未选择情绪时的输入提示。",
    },
    {
      name: "maxLength",
      description: "备注最大字符数。",
    },
    {
      name: "successLabel",
      description: "提交成功后的 pill 文案。",
    },
    {
      name: "onSubmit",
      description: "提交回调；返回 Promise 时保持发送状态，拒绝时保留面板与草稿。",
    },
    {
      name: "resetAfter",
      description: "成功 pill 停留多久后收回按钮（毫秒）。",
    },
    {
      name: "side",
      description: "面板向下或向上展开。",
    },
    {
      name: "align",
      description: "面板相对按钮的水平锚点。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "触发器带 aria-haspopup=dialog 与 aria-expanded；面板是带标题的 role=dialog。",
    "情绪选项是 radiogroup 中的 radio，使用 roving tabindex；方向键、Home 与 End 移动并选择。",
    "Cmd/Ctrl+Enter 发送，Escape 收起并保留草稿；发送、错误与成功通过礼貌状态播报。",
    "reduced motion 下面板、标签与情绪高亮即时切换。",
  ],
} satisfies ItemDocs;
