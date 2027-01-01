import type { ItemDocs } from "../types";

export default {
  a11y: [
    "左右分栏中表单是主内容，右侧照片带描述性 alt；没有照片时整块不渲染，避免空占位被读屏读到。",
    "邮箱与密码字段都有可见 label，密码可见性按钮带 aria-pressed；错误通过 aria-invalid 与 role=\"alert\" 播报。",
    "步骤切换后焦点移到新步骤的第一个字段，页脚链接是真实链接，缺失地址时说明为演示动作。",
    "reduced motion 下步骤直接淡入，不播放横向滑动与模糊。",
  ],
} satisfies ItemDocs;
