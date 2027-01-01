import type { ItemDocs } from "../types";

export default {
  a11y: [
    "背景照片是装饰性的并带空 alt，玻璃卡片是带标题的 region；邮箱字段有可见 label，错误通过 role=\"alert\" 播报。",
    "第三方登录与重发都是原生按钮，图标 aria-hidden；倒计时文本使用 tabular-nums 不造成布局抖动。",
    "发送后的信封状态通过标题与说明更新告知读屏器，法律链接是真实链接。",
    "reduced motion 下取消信封折合与背景缩放，只保留即时状态切换。",
  ],
} satisfies ItemDocs;
