import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "events",
      description: "按时间先后排列的活动。包含 id、name、action，可传 meta、time、avatar、logo 和 verified。",
    },
    {
      name: "interval",
      description: "通知间隔毫秒数，暂停时保存剩余时间。",
    },
    {
      name: "initialDelay",
      description: "首条通知出现前的等待毫秒数。",
    },
    {
      name: "maxVisible",
      description: "同时显示的通知上限。",
    },
    {
      name: "prefill",
      description: "初始已显示的条数。",
    },
    {
      name: "position",
      description: "在文档流内或视口四角放置堆栈。",
    },
    {
      name: "expandOnHover",
      description: "悬停或聚焦时展开覆盖的通知。",
    },
    {
      name: "loop",
      description: "播放完毕后从头循环。",
    },
    {
      name: "limit",
      description: "本次挂载最多展示的条数。",
    },
    {
      name: "paused",
      description: "由外部控制暂停和继续。",
    },
    {
      name: "onShow",
      description: "新通知出现时回传事件。",
    },
    {
      name: "onDismiss",
      description: "手动关闭时回传事件。",
    },
    {
      name: "onSelect",
      description: "提供后可点击通知主体选择事件。",
    },
    {
      name: "label",
      description: "通知区域可访问名称。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
  ],
  a11y: [
    "通知区域有独立名称，新增消息避免打断读屏，关闭动作会播报。",
    "悬停或聚焦暂停轮播，关闭按钮包含事件描述。认证状态同时提供图标和文字。",
  ],
} satisfies ItemDocs;
