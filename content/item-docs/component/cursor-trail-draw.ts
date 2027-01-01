import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "白板标题与可访问名称。",
    },
    {
      name: "colors",
      description: "工具栏中的墨色，第一项默认选中。",
    },
    {
      name: "defaultTool",
      description: "初始工具。",
    },
    {
      name: "defaultSnap",
      description: "是否把粗略图形吸附为干净形状。",
    },
    {
      name: "size",
      description: "半压力时的笔宽（CSS 像素）。",
    },
    {
      name: "smoothing",
      description: "墨迹跟随指针的平滑程度，0 到 1。",
    },
    {
      name: "laserFade",
      description: "激光轨迹淡出的毫秒数。",
    },
    {
      name: "intro",
      description: "首次进入视口时播放一段简短示范。",
    },
    {
      name: "speed",
      description: "吸附、激光与示范的速度倍率。",
    },
    {
      name: "paused",
      description: "停止所有动画，绘制仍可用。",
    },
    {
      name: "accent",
      description: "强调墨色、激光与选中工具的 CSS 颜色。",
    },
    {
      name: "hint",
      description: "空板时的提示文案，空字符串可隐藏。",
    },
    {
      name: "onChange",
      description: "每次落笔、吸附、撤销或清空后回调。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "根是带名称的 section；绘图面是可聚焦的 application，并关联按键说明与白板内容摘要。",
    "方向键移动光标，Shift 减速；Space 或 Enter 落笔与抬笔，Escape 取消笔画；P、L、S 切换工具与吸附，Control/Command+Z 撤销。",
    "工具栏是带名称的 toolbar，可用方向键、Home/End 移动；工具、颜色与吸附都是带 aria-pressed 的切换按钮。",
    "落笔、吸附、撤销、清空与工具变化通过礼貌播报表达；绘图本身对读屏器隐藏，摘要列出每个图形。",
    "reduced motion 或暂停时吸附即时完成，激光只显示圆点。",
  ],
} satisfies ItemDocs;
