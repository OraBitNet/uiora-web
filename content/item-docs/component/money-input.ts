import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，字段标签。",
    },
    {
      name: "hideLabel",
      description: "标签只保留给读屏器。",
    },
    {
      name: "value",
      description: "受控金额，以最小货币单位计（USD 为分、JPY 为元）；null 表示空。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始金额。",
    },
    {
      name: "onValueChange",
      description: "返回最小单位金额，并附带当前币种、主要单位与格式化文本。",
    },
    {
      name: "currency",
      description: "受控的 ISO 4217 币种代码，例如 USD。",
    },
    {
      name: "defaultCurrency",
      description: "非受控时的初始币种。",
    },
    {
      name: "onCurrencyChange",
      description: "切换币种时调用，金额按主要单位换算后保留。",
    },
    {
      name: "currencies",
      description: "币种菜单里的代码。只传一个代码时不显示菜单。",
    },
    {
      name: "min",
      description: "最小金额，以最小货币单位计，失焦时校验。",
    },
    {
      name: "max",
      description: "最大金额，超出时输入被拒绝并给出轻微提示。",
    },
    {
      name: "quickAdd",
      description: "以主要单位为单位的快捷加数按钮。传空数组隐藏。",
    },
    {
      name: "step",
      description: "方向键每次移动的最小单位数，默认一个主要单位，Shift 时十倍。",
    },
    {
      name: "locale",
      description: "格式化区域，默认固定，保证服务端与客户端渲染一致。",
    },
    {
      name: "description",
      description: "字段下方的说明文案。",
    },
    {
      name: "error",
      description: "替换内置的范围提示。",
    },
    {
      name: "disabled",
      description: "禁用输入、币种菜单与快捷加数。",
    },
    {
      name: "name",
      description: "为原生表单追加一个携带最小单位金额的隐藏输入。",
    },
    {
      name: "id",
      description: "输入框 id，省略时自动生成。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "onBlur",
      description: "输入框失焦时调用，此时小数位已归位。",
    },
  ],
  a11y: [
    "金额以最小货币单位存储，真实输入框承载数值，滚动的数字层对读屏器隐藏，自动填充读到的是纯文本。",
    "输入框是 role=\"spinbutton\"，aria-valuenow 取主要单位，aria-valuetext 是完整货币字符串，设置了上下界时一并暴露。",
    "范围提示、说明与错误通过 aria-describedby 关联；边界、快捷加数与币种变化经礼貌播报区域播出。",
    "币种菜单是 listbox，用 aria-activedescendant 移动高亮，支持键入代码或名称跳转。",
  ],
  en: {
    props: {
      label: "Required. The field label.",
      hideLabel: "Keep the label visible only to screen readers.",
      value: "Controlled amount in the smallest currency unit (cents for USD, yen for JPY); null means empty.",
      defaultValue: "Initial amount when uncontrolled.",
      onValueChange: "Returns the amount in the smallest unit along with the current currency, major unit, and formatted text.",
      currency: "Controlled ISO 4217 currency code, such as USD.",
      defaultCurrency: "Initial currency when uncontrolled.",
      onCurrencyChange: "Called when the currency changes; the amount is preserved after converting by the major unit.",
      currencies: "Currency codes in the currency menu. Passing a single code hides the menu.",
      min: "Minimum amount in the smallest currency unit, validated on blur.",
      max: "Maximum amount; input above it is rejected with a subtle hint.",
      quickAdd: "Quick-add buttons measured in major units. Pass an empty array to hide them.",
      step: "Number of smallest units the arrow keys move per press; defaults to one major unit, ten times that with Shift.",
      locale: "Formatting locale, fixed by default to keep server and client rendering consistent.",
      description: "Descriptive text below the field.",
      error: "Replaces the built-in range hint.",
      disabled: "Disables the input, currency menu, and quick-add buttons.",
      name: "Adds a hidden input to the native form carrying the amount in the smallest unit.",
      id: "Input id; generated automatically when omitted.",
      className: "Class name appended to the root node.",
      onBlur: "Called when the input loses focus, after the decimals have been normalized.",
    },
    a11y: [
      "Amounts are stored in the smallest currency unit; the real input holds the value, the scrolling digits layer is hidden from screen readers, and autofill reads plain text.",
      "The input is role=\"spinbutton\", with aria-valuenow set to the major unit, aria-valuetext the full currency string, and bounds exposed when set.",
      "Range hints, descriptions, and errors are linked via aria-describedby; boundary, quick-add, and currency changes are announced through a polite live region.",
      "The currency menu is a listbox that uses aria-activedescendant to move the highlight and supports jumping by typing a code or name.",
    ],
  },
} satisfies ItemDocs;
