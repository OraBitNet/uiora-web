import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "used",
      description: "当前周期已经使用的数量。默认演示为 50 次导出。",
    },
    {
      name: "limit",
      description: "当前套餐的上限。用量达到或超过上限时显示“已达到限制”，否则显示剩余数量。",
    },
    {
      name: "unit",
      description: "被计数的对象，使用复数，例如 exports、seats 或 projects；会出现在标题、用量条与播报中。",
    },
    {
      name: "resetsOn",
      description: "当前额度重置的日期，用于说明文案与稍后提醒。",
    },
    {
      name: "plan",
      description: "要推荐的下一个套餐，包含名称、月付与年付价格、币种、新上限、权益和限额表。默认是每月 20 美元或按年折算每月 16 美元的 Pro。",
    },
    {
      name: "interval",
      description: "受控的计费周期；提供时由外部状态决定当前周期。",
    },
    {
      name: "defaultInterval",
      description: "非受控模式下首次渲染的计费周期。",
    },
    {
      name: "onIntervalChange",
      description: "切换月付或年付时调用。",
    },
    {
      name: "onUpgrade",
      description: "开始升级。成功 resolve 后进入新限额状态；reject 时 Error.message 显示在价格下方并提供重试。卸载时会中止 signal。",
    },
    {
      name: "onUpgraded",
      description: "升级成功并显示成功状态后调用，可用于刷新套餐或额度。",
    },
    {
      name: "onDismiss",
      description: "点击“Maybe later”时调用，适合记录稍后提醒。卡片会保留原用量信息并显示提醒状态。",
    },
    {
      name: "onContinue",
      description: "成功状态点击 Continue 时调用，通常用于关闭提示并重试刚才被阻止的操作。",
    },
    {
      name: "title",
      description: "替换默认的限额标题，例如“You've used all 3 seats”。",
    },
    {
      name: "description",
      description: "替换标题下方的说明文案。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
    },
  ],
  a11y: [
    "卡片是由“Upgrade to Pro”命名的 section，内部有可朗读的标题；额度条使用 role=meter，并提供“50 of 50 exports used”这样的 value text。",
    "计费周期按钮使用方向键、Home 和 End 切换，只有当前选项进入 Tab 顺序；Tab 可继续移动到“Maybe later”和“Upgrade to Pro”。",
    "处理中主按钮保持焦点并标记 aria-busy，不把焦点丢回页面；成功、错误和提醒结果通过礼貌 live region 播报。",
    "“Limit reached”、成功后的剩余额度和各个按钮状态都同时由图标与文字表达，不只依赖颜色。",
    "隐藏的报价、成功和提醒面板使用 inert 与 aria-hidden，键盘焦点不会进入淡出的内容；状态切换后焦点移到对应的新主操作。",
    "减少动效时价格直接更新、额度条直接到位，面板与文案保留纯淡入或即时切换，不影响状态反馈。",
  ],
} satisfies ItemDocs;
