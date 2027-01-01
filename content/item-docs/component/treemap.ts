import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "树节点 { id, label, value?, color?, children? }；叶子节点使用 value。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "formatValue",
      description: "格式化瓦片与表格中的数值。",
    },
    {
      name: "colorLabel",
      description: "瓦片填充所编码的指标名；省略时按分支与层级着色。",
    },
    {
      name: "formatColor",
      description: "格式化颜色图例中的指标值。",
    },
    {
      name: "colorDomain",
      description: "指标颜色的取值范围；缺省为叶子节点数值范围。",
    },
    {
      name: "focus",
      description: "受控的聚焦节点 id；null 或省略表示根层级。",
    },
    {
      name: "defaultFocus",
      description: "非受控时的初始聚焦节点。",
      defaultNote: "null",
    },
    {
      name: "onFocusChange",
      description: "钻取或返回时回调。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "emptyLabel",
      description: "无数据时的占位文案。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
    },
  ],
  a11y: [
    "整图是 group（aria-roledescription 树图），可聚焦，说明文字给出选择、进入与返回的按键。",
    "左右方向键在平级瓦片间移动，Home 与 End 跳首末，Enter 或空格进入下一级，Escape 或 Backspace 返回上一级。",
    "瓦片以文本给出名称与数值，aria-label 还包含路径、占比与颜色指标；焦点用描边而非仅靠填色。",
    "隐藏表格按层级列出节点数据，焦点或缩放变化写入 aria-live。",
    "reduced motion 下缩放与路径过渡直接跳到目标层级。",
  ],
  en: {
    props: {
      data: "Tree nodes { id, label, value?, color?, children? }; leaves use value.",
      label: "Accessible name for the whole chart, also the title of the hidden table.",
      formatValue: "Formats values in tiles and the table.",
      colorLabel: "Name of the metric encoded by tile fill; when omitted, tiles are colored by branch and depth.",
      formatColor: "Formats metric values in the color legend.",
      colorDomain: "Value range for the metric color; defaults to the range of leaf values.",
      focus: "Controlled focused node id; null or omitted means the root level.",
      defaultFocus: "Initial focused node when uncontrolled.",
      onFocusChange: "Called when drilling in or going back.",
      height: "Plot height in pixels.",
      emptyLabel: "Placeholder text shown when there is no data.",
      className: "Class name appended to the root figure.",
    },
    a11y: [
      "The whole chart is a focusable group (aria-roledescription treemap) whose help text gives the keys for selecting, drilling in, and going back.",
      "Left and right arrow keys move between sibling tiles, Home and End jump to the first and last, Enter or Space drills into the next level, and Escape or Backspace goes back one level.",
      "Tiles show names and values as text, and aria-label also includes the path, share, and color metric; focus uses an outline rather than fill alone.",
      "The hidden table lists node data by level; focus or zoom changes are written to aria-live.",
      "Under reduced motion, zoom and path transitions jump straight to the target level.",
    ],
  },
} satisfies ItemDocs;
