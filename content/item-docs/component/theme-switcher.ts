import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "theme",
      description: "当前外观。组件受控：由页面持有主题，并在 onThemeChange 中更新。",
    },
    {
      name: "variant",
      description: "新图标进入的方式：旋转、滑动、中缝展开或升起。",
    },
    {
      name: "onThemeChange",
      description: "切换回调，带回下一个主题、当前变体与触发元素，便于运行页面自己的视图过渡。",
    },
    {
      name: "label",
      description: "可访问名称；缺省为 Switch to <下一主题> mode。",
    },
    {
      name: "iconOnly",
      description: "折叠为方形图标按钮，需要外部提供可访问名称。",
    },
  ],
  a11y: [
    "使用 Button 承载，天然可聚焦、可用键盘触发，aria-pressed 表达当前是否为深色。",
    "始终提供可访问名称：iconOnly 时必须传 label，避免出现只有图标的按钮。",
    "主题的实际变化由页面负责；读屏器通过可访问名称与 aria-pressed 感知状态。",
  ],
} satisfies ItemDocs;
