import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "分享对象的名称。",
    },
    {
      name: "link",
      description: "显示和复制的完整链接。",
    },
    {
      name: "people",
      description: "最近联系人，每项包含 id、name 和可选 avatar。",
    },
    {
      name: "access",
      description: "链接权限列表，每项包含 value、label、description 和可选 icon。",
    },
    {
      name: "channels",
      description: "分享渠道，每项包含 id、label 以及可选 icon 和 doneLabel。",
    },
    {
      name: "defaultAccess",
      description: "初始权限值，默认取首项。",
    },
    {
      name: "onSend",
      description: "提交选中联系人和权限值。返回 Promise 可驱动等待和失败重试状态。",
    },
    {
      name: "onChannel",
      description: "按渠道 ID 调用分享动作，每个渠道独立反馈。",
    },
    {
      name: "onCopy",
      description: "链接成功复制时返回所选权限值。",
    },
    {
      name: "label",
      description: "触发按钮文案。",
    },
    {
      name: "align",
      description: "面板相对按钮的展开锚点。",
    },
    {
      name: "sheetOnPhones",
      description: "宽度不超过 520px 时改为可下拉关闭的底部面板。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
  ],
  a11y: [
    "面板由标题标记，打开聚焦复制按钮，成功后聚焦 Done。权限列表用方向键选择。",
    "联系人以 aria-pressed 表示选中，移除按钮包含姓名，失败后保留选择。",
  ],
} satisfies ItemDocs;
