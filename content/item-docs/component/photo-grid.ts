import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "photos",
      description: "按阅读顺序排列的照片。每项包含唯一 id、src、alt、title、原图宽高以及可选 srcSet 和 detail。",
    },
    {
      name: "title",
      description: "相册名称，同时标记照片列表与查看器。",
    },
    {
      name: "zoomLevels",
      description: "可选列数。默认提供 5、3、2 列，自动去重并按密度排序。",
    },
    {
      name: "defaultColumns",
      description: "首次渲染的网格列数，取最接近的可用档位。",
    },
    {
      name: "onColumnsChange",
      description: "切换密度时返回实际列数。",
    },
    {
      name: "defaultFavorites",
      description: "初始收藏的照片 ID。",
    },
    {
      name: "onFavoriteChange",
      description: "收藏变化时返回照片 ID 与新状态。",
    },
    {
      name: "onViewerChange",
      description: "打开时返回照片 ID，关闭时返回 null。",
    },
    {
      name: "...props",
      description: "透传给根元素的原生属性，包括 className 与 style。",
    },
  ],
  a11y: [
    "照片按列表和按钮呈现，名称包含替代文本及收藏状态，只有当前照片进入 Tab 顺序。",
    "查看器带对话框名称，胶片条使用 slider 语义和照片标题，返回时恢复当前照片焦点。",
  ],
} satisfies ItemDocs;
