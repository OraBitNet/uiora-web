import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "count",
      description: "当前在线人数；省略时运行内置模拟流，填写后只展示外部快照。",
    },
    {
      name: "pages",
      description: "页面排行：{ path, visitors }。",
    },
    {
      name: "visitors",
      description: "地图到访点：{ id, lat, lon, kind? }；新 id 进入，移除的 id 淡出。",
    },
    {
      name: "events",
      description: "转化事件：{ id, label, city, country, at, lat?, lon?, flag? }。",
    },
    {
      name: "connection",
      description: "实时流状态；重连时保留最近数据并切换为警告状态。",
    },
    {
      name: "paused",
      description: "受控暂停状态；暂停时保持最后一份快照。",
    },
    {
      name: "defaultPaused",
      description: "非受控初始暂停状态。",
    },
    {
      name: "onPausedChange",
      description: "暂停按钮切换时回调。",
    },
    {
      name: "hidePause",
      description: "隐藏暂停按钮。",
    },
    {
      name: "label",
      description: "根据人数返回数字后的说明文案。",
    },
    {
      name: "maxPages",
      description: "最多显示的页面行数。",
    },
    {
      name: "maxEvents",
      description: "最多显示的事件行数。",
    },
    {
      name: "title",
      description: "卡片可访问名称。",
    },
    {
      name: "useLiveVisitorsSimulation",
      description: "生成稳定、可暂停的访客、页面与事件模拟快照。",
      type: "导出 Hook",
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
    "卡片是带名称的区域；滚动数字与装饰地图对读屏器隐藏，在线人数只以完整句子读取一次。",
    "暂停按钮是带 aria-pressed 的真实切换按钮，状态始终同时显示 Live、Paused、Connecting 或 Reconnecting 文字。",
    "页面排行与事件保留等价文本；事件行读成完整句子，旗帜与国家图标全部装饰，人数变化不会被持续播报。",
    "reduced motion 下保留所有数据更新，只去掉数字滚动、地图波纹、行滑动与状态脉冲。",
  ],
} satisfies ItemDocs;
