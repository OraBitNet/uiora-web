import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，通过 htmlFor 与输入框关联。",
    },
    {
      name: "value / defaultValue",
      description: "受控值或非受控初值，默认空字符串。",
      type: "string",
    },
    {
      name: "onValueChange",
      description: "每次变化时调用，同时给出 { level, label, met } 评分，可用 level 控制提交按钮是否可用。",
    },
    {
      name: "rules",
      description: "规则清单：{ id, label, test, remaining? }。强度是已满足规则在四段上的比例。",
    },
    {
      name: "error",
      description: "错误文案，设置 aria-invalid，并在每次出现新错误时让字段抖动一次。",
    },
    {
      name: "revealed / onRevealedChange",
      description: "受控的显示状态与变更回调。",
      type: "boolean / (revealed: boolean) => void",
    },
    {
      name: "messages",
      description: "全部内置文案：levels 的五个强度词、showPassword、meterLabel、noPassword、rulesLabel、ruleMet、ruleNotMet、remainingPrefix / remainingSuffix 与 summary。只传需要修改的部分。",
      defaultNote: "defaultPasswordStrengthMessages",
    },
    {
      name: "shortLength",
      description: "少于此长度时强度计停在第一段并显示“太短”。",
      defaultNote: "8",
    },
    {
      name: "countCharacters",
      description: "shortLength 的计数方式，默认按码点计数，让一个 emoji 只算一个字符。",
    },
    {
      name: "...props",
      description: "其余属性透传给输入框，包括 ref、name、autoComplete 与 disabled。",
    },
    {
      name: "具名导出",
      description: "另提供在服务端或表单外复用的评分函数、默认规则与自定义长度规则的工厂函数。",
      type: "estimateStrength / defaultPasswordRules / createPasswordRules",
    },
  ],
  a11y: [
    "强度计是 role=\"meter\"，aria-valuenow 为 0 到 4，aria-valuetext 使用当前强度词。",
    "规则清单通过 aria-describedby 与输入框关联，错误同时设置 aria-invalid。",
    "role=\"status\" 的播报区域在每次变化后朗读强度与已满足的规则数量。",
    "显示切换按钮使用 aria-pressed 与 aria-controls，名称保持稳定。",
  ],
  en: {
    props: {
      label: "Required. Visible label, associated with the input via htmlFor.",
      "value / defaultValue": "Controlled value or uncontrolled initial value; defaults to an empty string.",
      onValueChange: "Called on every change, also providing a { level, label, met } score; use level to enable or disable the submit button.",
      rules: "The list of rules: { id, label, test, remaining? }. Strength is the proportion of satisfied rules across four segments.",
      error: "Error message; sets aria-invalid and shakes the field once each time a new error appears.",
      "revealed / onRevealedChange": "Controlled visibility state and its change callback.",
      messages: "All built-in copy: the five strength words in levels, showPassword, meterLabel, noPassword, rulesLabel, ruleMet, ruleNotMet, remainingPrefix / remainingSuffix, and summary. Pass only the parts you need to change.",
      shortLength: "Below this length the meter stays at the first segment and shows “Too short”.",
      countCharacters: "How length is counted for shortLength; defaults to counting code points so an emoji counts as a single character.",
      "...props": "Remaining props are forwarded to the input, including ref, name, autoComplete, and disabled.",
      "具名导出": "Named exports also provide a scoring function, the default rules, and a factory for custom-length rules that can be reused on the server or outside a form.",
    },
    a11y: [
      "The strength meter is role=\"meter\", with aria-valuenow from 0 to 4 and aria-valuetext using the current strength word.",
      "The rule list is linked to the input via aria-describedby, and errors also set aria-invalid.",
      "A role=\"status\" live region reads out the strength and the number of satisfied rules after each change.",
      "The show/hide toggle button uses aria-pressed and aria-controls, and its label stays stable.",
    ],
  },
} satisfies ItemDocs;
