import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，同时作为两个步进按钮的可访问名称。",
    },
    {
      name: "value",
      description: "受控值。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      description: "每次提交步进、拖动或合法输入时调用。",
    },
    {
      name: "min",
      description: "下界。设为负数后输入框接受负号。",
    },
    {
      name: "max",
      description: "上界。",
    },
    {
      name: "step",
      description: "步进值，其精度同时决定默认小数位。",
      defaultNote: "1",
    },
    {
      name: "largeStep",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
      defaultNote: "step * 10",
    },
    {
      name: "description",
      description: "字段下方的说明文案。",
    },
    {
      name: "disabled",
      description: "禁用输入与步进按钮。",
    },
    {
      name: "id",
      description: "输入框 id，省略时自动生成。",
    },
    {
      name: "prefix",
      description: "数字前的文案，例如货币符号。",
    },
    {
      name: "suffix",
      description: "数字后的文案，函数形式可按值变化，例如单复数单位。",
    },
    {
      name: "scrub",
      description: "横向拖动标签连续调整数值。",
    },
    {
      name: "locale",
      description: "格式化区域，默认固定，保证服务端与客户端渲染一致。",
    },
    {
      name: "formatOptions",
      description: "小数位与千分位设置，默认跟随 step 的精度。",
    },
    {
      name: "size",
      description: "控件高度、字号与默认宽度。",
    },
    {
      name: "limitHint",
      description: "触及上下限时在标签旁给出提示；false 关闭，函数形式可自定义文案。",
    },
  ],
  a11y: [
    "输入框是 role=\"spinbutton\"，同时提供 aria-valuenow、aria-valuemin、aria-valuemax 与包含前后缀的 aria-valuetext。",
    "步进按钮名称是「增加 / 减少 + label」，到达边界时标为 aria-disabled，而不是移除焦点。",
    "数值变化经礼貌播报区域播出；触到边界时说明是哪一个上限或下限，滚动数字本身对读屏器隐藏。",
    "输入超出边界时临时设置 aria-invalid，并把提示挂进 aria-describedby，提示只用文案表达而不靠颜色。",
  ],
  en: {
    props: {
      label: "Required. Visible label, also used as the accessible name for both step buttons.",
      value: "The controlled value.",
      defaultValue: "The initial value when uncontrolled.",
      onValueChange: "Called on each committed step, scrub, or valid input.",
      min: "The lower bound. Setting it to a negative number makes the input accept a minus sign.",
      max: "The upper bound.",
      step: "The step value; its precision also determines the default decimal places.",
      largeStep: "The step size for PageUp, PageDown, and Shift plus arrow keys.",
      description: "Help text below the field.",
      disabled: "Disables the input and step buttons.",
      id: "The input id; auto-generated when omitted.",
      prefix: "Text before the number, such as a currency symbol.",
      suffix: "Text after the number; the function form can vary by value, e.g. singular/plural units.",
      scrub: "Drag the label horizontally to adjust the value continuously.",
      locale: "Formatting locale; fixed by default so server and client render consistently.",
      formatOptions: "Decimal places and grouping settings; by default they follow step's precision.",
      size: "Control height, font size, and default width.",
      limitHint: "Shows a hint beside the label when a limit is reached; false turns it off, and the function form customizes the text.",
    },
    a11y: [
      "The input is role=\"spinbutton\", providing aria-valuenow, aria-valuemin, aria-valuemax, and an aria-valuetext that includes the prefix and suffix.",
      "Step buttons are named “Increase / Decrease + label” and are marked aria-disabled at a boundary rather than removing focus.",
      "Value changes are announced through a polite live region; reaching a boundary states which limit was hit, and the rolling digits themselves are hidden from screen readers.",
      "When the input exceeds a boundary, aria-invalid is set temporarily and the hint is added to aria-describedby; the hint is conveyed by text alone, not by color.",
    ],
  },
} satisfies ItemDocs;
