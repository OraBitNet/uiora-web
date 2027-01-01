import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "variant",
      description: "选择顶部横幅、侧栏卡片或紧凑胶囊。胶囊点击后在锚定浮层中打开完整卡片。",
    },
    {
      name: "plan",
      description: "正在试用的套餐名称，用于标题、说明和升级动作。",
    },
    {
      name: "daysLeft",
      description: "剩余整天数。小于等于 0 时进入过期状态，并显示锁定图标。",
    },
    {
      name: "trialDays",
      description: "试用总天数，用于计算圆环进度；至少按 1 天处理。",
    },
    {
      name: "endsAt",
      description: "试用结束时间。省略时使用 2026 年 10 月 27 日加 daysLeft 的演示日期；接入时传入账单服务返回的真实时间。",
    },
    {
      name: "warnAt",
      description: "剩余多少天时切换预警表面与文案，并在圆环中使用 warning 色。",
    },
    {
      name: "workspace",
      description: "工作区名称，用于过期卡片的暂停说明。",
    },
    {
      name: "features",
      description: "卡片中展示的试用权益，每项包含 id、label、可选 detail 和 14px icon。建议保留三到四项。",
      defaultNote: "Okta SSO、Slack alerts、Linear sync、Team seats",
    },
    {
      name: "lossSummary",
      description: "横幅中一句话说明试用结束后会失去什么，保持简短以维持单行布局。",
    },
    {
      name: "onAddPayment",
      description: "打开结账或账单门户。Promise 完成后进入已升级状态；抛错时显示错误和 Try again。省略时模拟 900ms 支付。",
    },
    {
      name: "onComparePlans",
      description: "打开套餐比较页；省略时显示一条模拟提示，不改变页面。",
    },
    {
      name: "onManageBilling",
      description: "已升级状态中的次级操作；省略时显示模拟提示。",
    },
    {
      name: "onDismiss",
      description: "用户关闭提醒时调用。请持久化关闭状态，避免再次挂载时重新出现。",
    },
    {
      name: "onSnooze",
      description: "选择提醒时间时调用，包含 option 与 until。请持久化 until，并在到期前停止渲染。",
    },
    {
      name: "collapseTo",
      description: "关闭或稍后提醒后的去向：折叠为可重新打开的胶囊，或直接移除。",
    },
    {
      name: "dismissible",
      description: "是否显示关闭按钮。",
    },
    {
      name: "snoozable",
      description: "是否显示稍后提醒菜单；不可用的时间选项会自动隐藏。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
    },
  ],
  a11y: [
    "Banner 与 Card 都是有名称的区域，名称来自当前套餐，例如 Pro trial；圆环完全装饰，剩余天数和状态始终写在文本里。",
    "支付、稍后提醒和关闭结果通过礼貌 live region 播报；使用默认模拟支付时同时说明没有真实扣款。",
    "预警、过期和已升级状态同时改变文案与图标，不只依赖颜色。过期显示锁，已升级显示勾选。",
    "关闭或稍后提醒后焦点移到试用胶囊；重新打开胶囊时焦点进入主操作。Snooze 菜单支持方向键和 Escape。",
  ],
} satisfies ItemDocs;
