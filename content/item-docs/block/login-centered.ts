import type { ItemDocs } from "../types";

export default {
  a11y: [
    "卡片是带标题的 region，通行密钥、邮箱与第三方登录都是原生按钮；验证码输入沿用 otp-input 的分组与错误播报。",
    "登录与注册模式通过 aria-pressed 切换，标题与说明同步更新；切换后焦点留在当前模式按钮上。",
    "背景环与装饰图标对读屏隐藏，标题层级保持 h2/h3，不因视觉大小跳级。",
    "reduced motion 下不播放背景漂移与指纹脉冲，步骤直接切换。",
  ],
} satisfies ItemDocs;
