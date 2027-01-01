import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "options",
      description: "分段 { value, label, accessory? }，accessory 显示在标签之后。",
    },
    {
      name: "value",
      description: "受控的选中值。",
    },
    {
      name: "onValueChange",
      description: "选择变化时调用。",
    },
    {
      name: "label",
      description: "分组的可访问名称。",
    },
    {
      name: "onOptionIntent",
      description: "指针或焦点到达某个分段时调用，可在选中前预加载内容。",
    },
    {
      name: "fullWidth",
      description: "填满容器宽度并等分给每个分段。",
      defaultNote: "false",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "容器是带 label 的 role=\"group\"，每个分段是原生 button 并用 aria-pressed 表达选中。",
    "方向键、Home 与 End 移动并选中，只有选中的分段是 Tab 停点。",
    "选项宽于容器时轨道内部横向滚动，选中项会自动滚入视野，两侧渐隐只表示还有内容。",
  ],
  en: {
    props: {
      options: "Segments { value, label, accessory? }; the accessory is shown after the label.",
      value: "Controlled selected value.",
      onValueChange: "Called when the selection changes.",
      label: "Accessible name of the group.",
      onOptionIntent: "Called when the pointer or focus reaches a segment, allowing content to be preloaded before selection.",
      fullWidth: "Fills the container width and divides it evenly among the segments.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The container is role=\"group\" with a label; each segment is a native button expressing selection with aria-pressed.",
      "The arrow keys, Home, and End move and select; only the selected segment is a Tab stop.",
      "When the options are wider than the container, the track scrolls horizontally, the selected option scrolls into view automatically, and the fade on both edges only indicates there is more content.",
    ],
  },
} satisfies ItemDocs;
