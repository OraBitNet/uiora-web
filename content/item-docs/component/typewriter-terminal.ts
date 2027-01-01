import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "steps",
      description: "按顺序播放的命令会话。cwd 会应用到该命令及后续提示符，pause 是输出结束后的停顿秒数。",
    },
    {
      name: "title",
      description: "窗口标题栏中的会话名称。",
    },
    {
      name: "cwd",
      description: "初始工作目录；步骤设置 cwd 后沿用新的目录。",
    },
    {
      name: "symbol",
      description: "工作目录后的提示符。",
    },
    {
      name: "speed",
      description: "播放速度倍率；1 时默认会话约十六秒，打字节奏由命令内容确定性生成。",
    },
    {
      name: "paused",
      description: "从外部暂停播放，速度会缓动到停止而不是瞬间截断。",
    },
    {
      name: "loop",
      description: "结束后稍作停留并清屏重播；关闭后停在最终提示符，由播放按钮重新开始。",
    },
    {
      name: "rows",
      description: "终端可见行数，窗口保持固定高度，较早内容向上滚动。",
    },
    {
      name: "copyable",
      description: "在标题栏显示复制按钮，复制全部命令，每行一条。",
    },
    {
      name: "accent",
      description: "光标、进度、任务指示、链接与时间轴使用的颜色；默认为主题强调色。",
    },
    {
      name: "label",
      description: "终端图形的可访问名称。",
    },
    {
      name: "caption",
      description: "终端下方可选的可见说明，使用 figcaption 渲染。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "根节点是由 label 命名的 figure；动画屏幕对辅助技术隐藏，同时提供完整的命令与输出转录。",
    "时间轴是原生 slider，方向键与 Page Up、Page Down 在命令间跳转，Home 与 End 到达首尾，空格或 K 播放和暂停。",
    "播放、暂停与重播都是具名按钮；寻址、暂停和重播结果通过 polite live region 宣布。",
    "成功、警告和错误同时使用图标与文字，任务显示进行中和完成计时，进度同时显示百分比。",
    "指针焦点不绘制额外焦点环，键盘焦点沿用 foundation 的 focus-visible 样式；减少动效时直接展示完成态。",
  ],
} satisfies ItemDocs;
