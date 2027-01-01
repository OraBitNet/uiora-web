import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "tracks",
      description: "曲目数组：{ id, title, artist, duration, artwork, artworkAlt? }；duration 单位为秒。",
    },
    {
      name: "index",
      description: "受控队列索引。",
    },
    {
      name: "defaultIndex",
      description: "非受控初始索引。",
    },
    {
      name: "onIndexChange",
      description: "切歌或一首播完时回调。",
    },
    {
      name: "playing",
      description: "受控播放状态。",
    },
    {
      name: "defaultPlaying",
      description: "非受控初始播放状态。",
    },
    {
      name: "onPlayingChange",
      description: "播放与暂停时回调。",
    },
    {
      name: "currentTime",
      description: "真实音频的当前秒数；不传时使用内部时钟。",
    },
    {
      name: "onSeek",
      description: "拖动结束、键盘寻址或重播当前曲目时回调。",
    },
    {
      name: "defaultExpanded",
      description: "是否以完整播放器开始渲染。",
    },
    {
      name: "label",
      description: "播放器的可访问名称。",
    },
    {
      name: "NowPlayingLevels",
      description: "可独立复用的三柱播放电平指示。",
      type: "导出组件",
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
    "播放器是带名称的区域；所有播放、切歌、展开与收起操作都是原生按钮，图标均有装饰标记。",
    "波形是 role=slider，提供当前时间、总时长与可读的 aria-valuetext；左右方向键每次移动 5 秒，PageUp/PageDown 移动 30 秒，Home/End 到两端。",
    "展开后焦点进入收起按钮，Escape 收起并把焦点还给展开控制；封面只使用 artworkAlt 作为替代文本。",
    "曲目与播放状态由礼貌 live region 播报；拖动卡片关闭时不阻断波形上的纵向滚动，reduced motion 下去掉电平运动与壳体动画。",
  ],
} satisfies ItemDocs;
