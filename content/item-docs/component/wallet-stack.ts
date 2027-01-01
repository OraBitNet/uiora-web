import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "卡堆是带标题的 group；只有最前卡进入 Tab 顺序，按钮名称包含卡组织、产品、尾号、位置和余额。",
    "方向键、Home 和 End 用于切换；Enter 或 Space 开卡与收回，Escape 将卡放回卡堆并把焦点还给卡片。",
    "展开后的活动区在关闭时保持 inert，标题栏切换为 All cards；切换和开合状态通过礼貌的 live region 播报。",
    "拖拽同时支持鼠标与触摸，横向手势仍交给页面滚动；减少动效时去掉位移、倾光与惯性。",
  ],
} satisfies ItemDocs;
