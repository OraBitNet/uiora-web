import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "表单标题；传空字符串可省略。",
    },
    {
      name: "issuer",
      description: "卡片上印制的发行方名称。",
    },
    {
      name: "submitLabel",
      description: "提交按钮文案，建议包含金额。",
    },
    {
      name: "pendingLabel",
      description: "处理中显示的文案。",
    },
    {
      name: "successLabel",
      description: "支付成功显示的文案。",
    },
    {
      name: "namePlaceholder",
      description: "持卡人姓名为空时的占位。",
    },
    {
      name: "defaultValues",
      description: "初始字段值。",
    },
    {
      name: "onSubmit",
      description: "校验通过后调用；返回 Promise 展示处理中、成功与失败。",
    },
    {
      name: "onBrandChange",
      description: "识别到的卡组织变化时回调。",
    },
    {
      name: "testCards",
      description: "测试卡按钮，按位输入以播放完整动画。",
    },
    {
      name: "maskNumber",
      description: "失去焦点时把卡号中间位显示为圆点。",
    },
    {
      name: "tilt",
      description: "卡片是否随指针倾斜。",
    },
    {
      name: "speed",
      description: "测试卡输入速度倍率。",
    },
    {
      name: "accent",
      description: "聚焦镜片与强调色。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "这是一个真实表单，四个输入分别使用 cc-number、cc-name、cc-exp 与 cc-csc 自动填充令牌及数字键盘。",
    "卡片只是视觉镜像并对读屏器隐藏；聚焦安全码时翻面，所有信息都能从输入框读取。",
    "错误在字段所在行显示，使用 aria-invalid 与 aria-describedby；提交时聚焦第一个无效字段。",
    "卡组织识别、处理中与成功结果通过礼貌播报表达；失败使用 alert。reduced motion 下即时切换状态。",
  ],
} satisfies ItemDocs;
