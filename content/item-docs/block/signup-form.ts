import type { ItemDocs } from "../types";

export default {
  a11y: [
    "全名、邮箱与密码都有可见 label，密码可见性按钮带 aria-pressed 与动态可访问名称；错误通过 aria-describedby 与 role=\"alert\" 播报。",
    "产品更新复选框是原生 checkbox，Space 切换；提交按钮在 pending 时用 aria-busy 标记并保留焦点。",
    "服务端错误显示在提交按钮上方，同时保持表单内容不丢失；完成状态标题进入焦点顺序但不强制抢焦点。",
    "reduced motion 下完成状态直接切换，密码强度条与错误展开不做弹簧动画。",
  ],
} satisfies ItemDocs;
