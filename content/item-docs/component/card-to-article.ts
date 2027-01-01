import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "故事卡片数据，包含标题、摘要、图片与正文。",
    },
    {
      name: "value",
      description: "受控的当前文章 id。",
    },
    {
      name: "defaultValue",
      description: "非受控初始文章 id。",
    },
    {
      name: "onValueChange",
      description: "文章打开或关闭时回调。",
    },
    {
      name: "aspectRatio",
      description: "卡片封面图的宽高比。",
    },
    {
      name: "closeLabel",
      description: "关闭按钮的可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "卡片是真实按钮，Enter/Space 打开文章；打开后使用 dialog 语义、焦点陷阱并支持 Escape 关闭。",
    "关闭后焦点回到原来的卡片；正文标题与内容使用真实语义标签。",
    "reduced motion 下以交叉淡入替代共享元素形变。",
  ],
} satisfies ItemDocs;
