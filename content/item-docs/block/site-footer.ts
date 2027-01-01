import type { ItemDocs } from "../types";

export default {
  a11y: [
    "页脚是带 aria-label 的导航，分栏、法务与社交链接分别成组；纯装饰的品牌标记 aria-hidden。",
    "订阅表单用一个 label 关联输入框，错误用 aria-invalid 与 aria-describedby 指向提示，成功与错误都写入礼貌实时区域。",
    "状态徽章同时用圆点与文字表达，不只靠颜色；外链带 target=_blank 时补充 rel=noopener noreferrer。",
  ],
} satisfies ItemDocs;
