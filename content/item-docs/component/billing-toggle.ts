import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "受控的计费周期。",
    },
    {
      name: "onValueChange",
      description: "周期变化时调用。",
    },
    {
      name: "options",
      description: "周期选项 { value, label, badge?, activeBadge? }，默认按月与按年。",
    },
    {
      name: "label",
      description: "分组的可访问名称。",
    },
    {
      name: "size",
      description: "轨道高度。",
    },
    {
      name: "BillingPrice",
      description: "价格展示：amount、currency、period、was 与 decimals，切换周期时数字滚动到新金额。",
      type: "BillingPriceProps",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "容器是带 label 的 role=\"radiogroup\"，每个周期是 role=\"radio\" 并带 aria-checked，只有一个 Tab 停点。",
    "方向键、Home 与 End 切换周期，空格与 Enter 同样有效。",
    "滚动数字对读屏器隐藏，价格以纯文本播报，切换后读到的始终是新金额。",
  ],
  en: {
    props: {
      value: "Controlled billing period.",
      onValueChange: "Called when the period changes.",
      options: "Period options { value, label, badge?, activeBadge? }, defaulting to monthly and yearly.",
      label: "Accessible name of the group.",
      size: "Track height.",
      BillingPrice: "Price display: amount, currency, period, was, and decimals; when the period switches, the numbers roll to the new amount.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The container is role=\"radiogroup\" with a label; each period is role=\"radio\" with aria-checked, with a single Tab stop.",
      "The arrow keys, Home, and End switch the period; Space and Enter also work.",
      "The rolling numbers are hidden from screen readers and the price is announced as plain text, so the new amount is always what gets read after switching.",
    ],
  },
} satisfies ItemDocs;
