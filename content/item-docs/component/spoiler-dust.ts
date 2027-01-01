import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "SpoilerDust 放入正文、评论或会话；Spoiler 放入要隐藏的短语或块内容。",
    },
    {
      name: "density",
      description: "尘埃密度倍数，源码限制在约 0.4 到 1.6 之间。",
    },
    {
      name: "speed",
      description: "尘埃漂移与闪烁速度倍数。",
    },
    {
      name: "paused",
      description: "冻结漂移和闪烁；揭示、回填与指针扰动仍然可用。",
    },
    {
      name: "accent",
      description: "示例会话中发送方气泡的强调色，默认跟随站点 accent。",
    },
    {
      name: "revealed",
      description: "Spoiler 的受控揭示状态；从外部改变时动画从 Spoiler 中心开始。",
      type: "boolean",
    },
    {
      name: "defaultRevealed",
      description: "Spoiler 非受控时的初始揭示状态。",
      type: "boolean",
      defaultNote: "false",
    },
    {
      name: "onRevealedChange",
      description: "点击、Enter 或 Space 切换 Spoiler 后返回新的揭示状态。",
      type: "(revealed: boolean) => void",
    },
    {
      name: "media",
      description: "把 Spoiler 当作图片等块内容，使用磨砂遮罩而不是隐藏文字。",
      type: "boolean",
      defaultNote: "false",
    },
    {
      name: "label",
      description: "Spoiler 隐藏内容的简短名称，用于 Reveal <label> 和播报。",
      type: "string",
      defaultNote: "\"spoiler\"",
    },
  ],
  a11y: [
    "每个 Spoiler 是以 Tab 到达的切换按钮，带 aria-pressed；Enter 或 Space 从中心揭示，再按一次隐藏。",
    "隐藏时内容从辅助技术中移除，按钮命名为 Reveal <label>；揭示后按钮名称来自正文或图片替代文本。",
    "操作通过礼貌 live region 播报，例如 Door code revealed；同一次批量隐藏会合并成一句。",
    "隐藏文本不可选择或复制；示例的已揭示数量以文字和 tabular-nums 呈现，不依赖尘埃表达状态。",
    "指针聚焦不显示焦点环，键盘聚焦沿用 foundation 的共享焦点样式；减少动效时保留静态尘埃并即时切换。",
  ],
} satisfies ItemDocs;
