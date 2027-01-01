import type { ItemDocs } from "../types";

export default {
  a11y: [
    "走马灯是带 label 的列表，重复的一组对读屏器 aria-hidden，避免重复朗读。",
    "播放/暂停按钮有可读名称并在两种状态间切换；指针悬停暂停不影响键盘操作。",
    "品牌标记是装饰 SVG，名称以文本呈现。",
  ],
} satisfies ItemDocs;
