import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "文件夹中的图片：{ id, src, alt, title? }。",
    },
    {
      name: "label",
      description: "文件夹名称，显示在下方并用于可访问名称。",
    },
    {
      name: "open",
      description: "受控的打开状态。",
    },
    {
      name: "defaultOpen",
      description: "非受控初始打开状态。",
    },
    {
      name: "onOpenChange",
      description: "悬停、点击或 Escape 请求开合时回调。",
    },
    {
      name: "openOnHover",
      description: "鼠标停留时自动打开，移出时关闭；点击打开后不自动关闭。",
    },
    {
      name: "onPreview",
      description: "打开或关闭预览时回调。",
    },
    {
      name: "maxVisible",
      description: "最多同时扇出的图片数量。",
    },
    {
      name: "className",
      description: "舞台附加 class；可用 --folder-stack-height 改高度。",
    },
  ],
  a11y: [
    "文件夹是带 aria-expanded 与 aria-controls 的按钮，名称包含文件夹名和文件数量；关闭时文件列表 inert。",
    "文件按钮名称为「Preview + 标题」；左右方向键在扇出的文件之间移动，Enter 或 Space 打开预览。",
    "预览是带名称的 dialog，关闭按钮自动获得焦点；Escape 先关预览并把焦点还给文件，再按一次关闭文件夹。",
    "reduced motion 下卡片直接换位，只保留预览遮罩淡入。",
  ],
} satisfies ItemDocs;
