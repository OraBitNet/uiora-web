import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "编辑区的可访问名称。",
    },
    {
      name: "placeholder",
      description: "编辑区为空时显示的提示。",
    },
    {
      name: "defaultValue",
      description: "初始纯文本与链接内容。",
    },
    {
      name: "samples",
      description: "演示与离线匹配用的预览数据。",
    },
    {
      name: "resolve",
      description: "从调用方服务解析链接；返回 null 时保留链接并允许重试，必须响应取消信号。",
    },
    {
      name: "autoExpand",
      description: "解析成功后是否自动展开预览卡。",
    },
    {
      name: "autoPlay",
      description: "首次进入视口且用户未操作时是否演示首个示例链接。",
    },
    {
      name: "speed",
      description: "模拟解析和展开动画的速度倍数。",
    },
    {
      name: "paused",
      description: "暂停模拟解析与卡片动画。",
    },
    {
      name: "accent",
      description: "覆盖链接强调色；默认使用 foundation 的 accent token。",
    },
    {
      name: "sendLabel",
      description: "发送按钮的可访问名称。",
    },
    {
      name: "onSend",
      description: "发送最终文本和已解析预览；返回 Promise 时会显示处理中、成功或失败状态。",
    },
    {
      name: "LinkUnfurlPreview / LinkUnfurlMessage",
      description: "预览数据与发送载荷的公开 TypeScript 类型。",
      type: "导出类型",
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
    "编辑区是具名多行 textbox；粘贴只保留纯文本，识别出的链接作为不可拆分片段整体删除。",
    "Enter 发送，Shift+Enter 换行，Alt+Enter 展开或折叠光标处链接；有错误时保留原链接并显示可键盘触发的重试。",
    "每张预览卡的标题是真实链接，折叠与移除按钮都有包含站点或 URL 的可读名称；折叠内容使用 inert 与 aria-hidden。",
    "解析、展开、折叠、移除、失败与发送结果由礼貌 live region 播报；异步请求在取消、移除或卸载时中止。",
  ],
} satisfies ItemDocs;
