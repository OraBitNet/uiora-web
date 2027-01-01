import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "link",
      description: "用于复制和分享的完整邀请地址。",
    },
    {
      name: "reward",
      description: "每位成功转化的好友带来的奖励金额，按整币种单位计。",
    },
    {
      name: "currency",
      description: "格式化金额使用的 ISO 货币代码。",
    },
    {
      name: "title",
      description: "主标题，默认按奖励金额生成。",
    },
    {
      name: "description",
      description: "奖励规则说明。",
    },
    {
      name: "referrals",
      description: "按时间倒序传入邀请记录。stage 可选 invited、signed-up、earned，invitedAt 使用 ISO 时间。",
    },
    {
      name: "milestone",
      description: "付费邀请目标 goal、奖励 reward 和说明 detail。进度条最多绘制 12 段。",
    },
    {
      name: "shareMessage",
      description: "渠道分享时搭配链接的文字。",
    },
    {
      name: "maxInvites",
      description: "单次可发送的邮箱数量上限。",
    },
    {
      name: "simulate",
      description: "演示转化进程，传入真实记录后默认关闭。",
    },
    {
      name: "onCopy",
      description: "成功复制后返回完整链接。",
    },
    {
      name: "onShare",
      description: "返回渠道及已编码的分享地址，由调用方打开。",
    },
    {
      name: "onInvite",
      description: "批量邀请。等待返回的 Promise，失败保留地址，卸载时中止信号。",
    },
    {
      name: "onMilestone",
      description: "首次达到奖励目标时返回里程碑。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
    {
      name: "referralShareUrl(channel, link, message)",
      description: "构造 X、LinkedIn 或邮件的分享地址。",
      type: "string",
    },
  ],
  a11y: [
    "邮箱输入与提示关联，格式错误通过 aria-invalid 和状态文字说明。提交期间输入框只读。",
    "邀请阶段有图标和文字，进度条提供目标值、当前值和可读描述。",
  ],
} satisfies ItemDocs;
