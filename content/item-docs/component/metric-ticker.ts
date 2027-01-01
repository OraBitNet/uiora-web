import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "metrics",
      description: "指标列表 { id, label, value, format?, delta?, positive?, history?, caption? }；id 用于跨更新匹配同一个指标。",
    },
    {
      name: "overflow",
      description: "放不下时的行为：缓慢跑马灯，或可横向滚动的吸附列表；减少动态效果时始终使用滚动。",
    },
    {
      name: "speed",
      description: "跑马灯速度，像素每秒。",
    },
    {
      name: "flashDuration",
      description: "变化量保持强调的时长，毫秒。",
    },
    {
      name: "historyLength",
      description: "未传 history 时自行保留的折线点数。",
    },
    {
      name: "locale",
      description: "数字格式化的 locale，默认固定，保证服务端与客户端一致。",
    },
    {
      name: "label",
      description: "整条指标带的区域名称。",
    },
    {
      name: "className / style",
      description: "根节点类名与内联样式。",
      type: "string / CSSProperties",
    },
  ],
  a11y: [
    "整条指标带是 role=\"region\" 并带可访问名称；每个指标是一个按钮，Enter、Space 或点击会把详情面板钉住。",
    "指标之间使用 roving tabindex：左右方向键循环移动，Home 与 End 跳到两端；复制的循环组对读屏与键盘隐藏。",
    "按钮的 aria-label 念出指标名、当前值与变化方向；面板由 aria-controls 关联，折线是装饰性的，区间数值以 dl 文本给出。",
    "悬停、聚焦或打开面板时暂停跑马灯；指针拖拽可手动移动，松开后缓慢回到漂移速度。",
    "reduced motion 下改用可滚动的吸附列表，不自动移动；数值滚动、面板展开与强调脉冲都改为即时切换。",
  ],
  en: {
    props: {
      metrics: "Metric list { id, label, value, format?, delta?, positive?, history?, caption? }; id is used to match the same metric across updates.",
      overflow: "Behavior when the content does not fit: a slow marquee, or a snap-scrolling horizontal list; scrolling is always used under reduced motion.",
      speed: "Marquee speed in pixels per second.",
      flashDuration: "How long the change stays highlighted, in milliseconds.",
      historyLength: "Number of sparkline points kept when history is not passed.",
      locale: "Locale for number formatting, fixed by default so server and client match.",
      label: "Accessible name of the whole ticker.",
      "className / style": "Root node class name and inline style.",
    },
    a11y: [
      "The whole ticker is role=\"region\" with an accessible name; each metric is a button, and Enter, Space or a click pins its detail panel.",
      "Roving tabindex is used between metrics: Left and Right arrows cycle, Home and End jump to the ends; the duplicated loop group is hidden from screen readers and the keyboard.",
      "Each button's aria-label reads the metric name, current value and change direction; the panel is linked with aria-controls, the sparkline is decorative, and range values are given as text in a dl.",
      "Hover, focus or an open panel pauses the marquee; dragging with the pointer moves it manually and it eases back to the drift speed on release.",
      "Under reduced motion it switches to a scrollable snap list with no automatic movement; digit rolling, panel expansion and highlight pulses all become instant.",
    ],
  },
} satisfies ItemDocs;
