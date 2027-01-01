import type { ItemDocs } from "../types";

export default {
  a11y: [
    "卡片有可访问名称，邮箱字段有可见 label 与错误播报；第三方登录、邮件快捷方式与重发都是原生按钮。",
    "发送成功后标题与说明更新为收件箱状态，读屏器通过实时区域得知；重发倒计时文本不造成布局抖动。",
    "错误、建议与成功提示都显示在字段附近，并通过 aria-describedby 关联；不会只依赖颜色。",
    "reduced motion 下信封折合与卡片切换即时完成。",
  ],
} satisfies ItemDocs;
