import type { ItemDocs } from "../types";

export default {
  a11y: [
    "卡片有可访问名称，账号头像是装饰图片并带空 alt，姓名与邮箱以文本给出；验证码沿用 otp-input 的分组语义。",
    "邮箱步骤的错误通过 aria-invalid 与 role=\"alert\" 播报，提交按钮在 pending 时保留焦点并阻止重复提交。",
    "第三方登录按钮是原生 button，图标 aria-hidden，名称来自可见文字；通行密钥状态变化写入实时区域。",
    "步骤切换只改变视觉层，读屏器始终能读到当前步骤标题与说明；reduced motion 下只做淡入。",
  ],
} satisfies ItemDocs;
