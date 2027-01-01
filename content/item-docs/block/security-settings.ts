import type { ItemDocs } from "../types";

export default {
  a11y: [
    "密码错误通过 role=\"alert\" 与 aria-describedby 关联并设置 aria-invalid，密码字段使用 autoComplete=\"current-password\"。",
    "撤销会话后焦点移到相邻的撤销按钮或会话标题；双因素验证码沿用 otp-input 的分组与错误语义。",
    "保存、验证与会话变化通过 polite 实时区域播报，备份码下载按钮给出文件名。",
    "reduced motion 下双因素步骤即时切换，展开分区跳过高度动画。",
  ],
} satisfies ItemDocs;
