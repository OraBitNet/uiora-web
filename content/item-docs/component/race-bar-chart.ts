import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "参赛条目 { id, label, group? }。",
    },
    {
      name: "frames",
      description: "时间帧 { period, values }；values 按条目 id 给出当前值。",
    },
    {
      name: "label",
      description: "描述排名对象，用作图表名称、摘要和数据表标题。",
    },
    {
      name: "groups",
      description: "分组 { id, label }，用于条形着色与图例。",
    },
    {
      name: "formatValue",
      description: "格式化条形末端数值与提示。",
    },
    {
      name: "formatTick",
      description: "格式化刻度与辅助文本。",
    },
    {
      name: "bars",
      description: "同时显示的条形数量。",
    },
    {
      name: "frame",
      description: "受控的当前帧索引。",
    },
    {
      name: "defaultFrame",
      description: "非受控时的初始帧。",
    },
    {
      name: "onFrameChange",
      description: "帧变化时回调。",
    },
    {
      name: "playing",
      description: "受控的播放状态。",
    },
    {
      name: "defaultPlaying",
      description: "非受控时的初始播放状态。",
    },
    {
      name: "onPlayingChange",
      description: "播放与暂停切换时回调。",
    },
    {
      name: "autoPlay",
      description: "首次进入视口时自动播放。",
    },
    {
      name: "frameDuration",
      description: "每帧停留的毫秒数。",
    },
    {
      name: "loop",
      description: "播放结束后是否循环。",
    },
    {
      name: "highlight",
      description: "需要强调标签与数值的条目 id。",
    },
    {
      name: "ref",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      description: "追加在根元素上的类名。",
    },
  ],
  a11y: [
    "图表是带可访问名称的 figure；播放/暂停按钮可键盘触发并用 aria-pressed 表达状态。",
    "时间轴是原生 range 输入，左右方向键逐帧移动，Home/End 跳到首尾，aria-valuetext 读出当前周期。",
    "绘图区用上下键选择名次，空格键切换播放状态；条形保留可读名称与数值，分组同时用图例文字表达。",
    "reduced motion 下条形直接跳到目标位置，不播放追赶动画。",
  ],
} satisfies ItemDocs;
