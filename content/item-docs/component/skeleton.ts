import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "占位区的可访问名称，以 role=\"status\" 与 aria-busy 播报加载中。",
    },
    {
      name: "lines",
      description: "文本行数，范围 1–6；首行更宽更粗，末行略短以贴近真实排版。",
    },
    {
      name: "avatar",
      description: "是否在左侧显示圆形头像占位。",
    },
    {
      name: "loading",
      description: "与 children 搭配：true 显示占位，false 交叉淡出到真实内容。",
    },
    {
      name: "children",
      description: "加载完成后展示的真实内容；不传时只渲染静态占位。",
    },
    {
      name: "className",
      description: "外部类名，与内部样式合并，常用于控制宽度。",
    },
  ],
  a11y: [
    "占位区以 role=\"status\"、aria-label 与 aria-busy=\"true\" 播报加载中；头像与行块都是装饰并 aria-hidden。",
    "与 children 搭配时，内容就绪后 aria-busy 落回 false，由真实内容承担语义，占位不残留可聚焦控件。",
    "高度形变只在移动时裁剪，静止时放开 overflow，保证焦点环不被裁切。",
    "reduced motion 下取消脉冲，只保留静止占位与一次性的交叉淡出。",
  ],
  en: {
    props: {
      label: "Accessible name for the placeholder, announcing loading via role=\"status\" and aria-busy.",
      lines: "Number of text lines, range 1–6; the first line is wider and bolder and the last is slightly shorter to mimic real layout.",
      avatar: "Whether to show a circular avatar placeholder on the left.",
      loading: "Works with children: true shows the placeholder, false cross-fades to the real content.",
      children: "The real content shown after loading completes; when omitted, only a static placeholder is rendered.",
      className: "External class name merged with internal styles, commonly used to control width.",
    },
    a11y: [
      "The placeholder announces loading via role=\"status\", aria-label and aria-busy=\"true\"; the avatar and line blocks are decorative and aria-hidden.",
      "When used with children, aria-busy returns to false once content is ready, the real content carries the semantics, and the placeholder leaves no focusable controls behind.",
      "The height morph only clips while moving and releases overflow when static, so focus rings are not clipped.",
      "Under reduced motion, the pulse is removed, keeping only the static placeholder and a one-time cross-fade.",
    ],
  },
} satisfies ItemDocs;
