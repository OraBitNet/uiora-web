import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "className",
      description: "根节点附加样式类名。",
    },
  ],
  a11y: [
    "录音、停止、发送、播放与丢弃均为原生按钮，并提供明确的时长与操作名称。",
    "录音、试听、发送和丢弃状态通过 aria-busy 与礼貌的 live region 播报。",
    "波形与计时器对读屏隐藏，波形拖动保留可聚焦的原生 range 控件。",
    "减少动效时跳过共享布局形变与模糊叠化，状态切换仍即时可读。",
  ],
} satisfies ItemDocs;
