import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "封面数据；没有图片时可使用 color。",
    },
    {
      name: "label",
      description: "轨道可访问名称。",
    },
    {
      name: "index",
      description: "受控的当前索引。",
    },
    {
      name: "defaultIndex",
      description: "非受控初始索引。",
    },
    {
      name: "onIndexChange",
      description: "索引变化回调。",
    },
    {
      name: "renderCaption",
      description: "自定义当前项的说明。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "轨道是带名称的区域，每个封面是按钮并用 aria-current 表示当前项。",
    "左右方向键、Home/End 可浏览封面；点击两侧封面会选中它。",
    "reduced motion 下取消惯性、倾斜与景深位移，直接切换选中项。",
  ],
} satisfies ItemDocs;
