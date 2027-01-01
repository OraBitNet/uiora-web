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
      description: "受控号码，E.164 形式；空字符串清空字段。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始号码。",
    },
    {
      name: "onValueChange",
      description: "每次编辑返回 E.164 号码（没有数字时为空）与国家、格式化文本、状态与是否有效。",
    },
    {
      name: "country",
      description: "受控的国家 ISO 代码。",
    },
    {
      name: "defaultCountry",
      description: "在选择国家或输入国际号码之前使用的 ISO 代码。",
    },
    {
      name: "onCountryChange",
      description: "国家变化时调用，粘贴国际号码导致的切换也会触发。",
    },
    {
      name: "countries",
      description: "把选择器限制在这些 ISO 代码内。",
    },
    {
      name: "preferredCountries",
      description: "在选择器顶部「建议」分组中优先出现的国家。",
    },
    {
      name: "description",
      description: "字段下方的说明文案。",
    },
    {
      name: "error",
      description: "替换内置的校验提示。",
    },
    {
      name: "validate",
      description: "失焦后号码长度不符时给出提示。",
    },
    {
      name: "disabled",
      description: "禁用号码输入与国家选择。",
    },
    {
      name: "required",
      description: "把号码输入标记为必填。",
    },
    {
      name: "name",
      description: "为原生表单追加一个携带 E.164 号码的隐藏输入。",
    },
    {
      name: "id",
      description: "号码输入框 id，省略时自动生成。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "onBlur",
      description: "号码输入框失焦时调用。",
    },
  ],
  a11y: [
    "国家搜索框是 combobox，选项分组为「建议」与「全部国家」，用 aria-activedescendant 移动。",
    "国家按钮读作「国家，<名称> +<区号>」；选择国家、粘贴带来的切换与结果数量都会礼貌播报。",
    "号码输入框是 type=\"tel\" 且 autocomplete=\"tel\"，错误经 aria-describedby 关联，失焦后以 role=\"alert\" 呈现。",
    "号码长度符合时播报「有效号码」，同时用对勾图标给出视觉反馈。",
  ],
  en: {
    props: {
      label: "Required. The field label.",
      hideLabel: "Keep the label visible only to screen readers.",
      value: "Controlled number in E.164 format; an empty string clears the field.",
      defaultValue: "Initial number when uncontrolled.",
      onValueChange: "Returns the E.164 number on every edit (empty when there are no digits) along with the country, formatted text, status, and whether it is valid.",
      country: "Controlled country ISO code.",
      defaultCountry: "ISO code used before a country is selected or an international number is entered.",
      onCountryChange: "Called when the country changes; switches caused by pasting an international number also trigger it.",
      countries: "Restrict the selector to these ISO codes.",
      preferredCountries: "Countries that appear first in the “Suggested” group at the top of the selector.",
      description: "Descriptive text below the field.",
      error: "Replaces the built-in validation message.",
      validate: "Show a hint on blur when the number length does not match.",
      disabled: "Disables the number input and country selection.",
      required: "Marks the number input as required.",
      name: "Adds a hidden input to the native form carrying the E.164 number.",
      id: "Number input id; generated automatically when omitted.",
      className: "Class name appended to the root node.",
      onBlur: "Called when the number input loses focus.",
    },
    a11y: [
      "The country search box is a combobox with options grouped into “Suggested” and “All countries”, moved via aria-activedescendant.",
      "The country button reads as “Country, <name> +<dial code>”; selecting a country, switches caused by pasting, and the result count are all announced politely.",
      "The number input is type=\"tel\" with autocomplete=\"tel\"; errors are linked via aria-describedby and presented with role=\"alert\" after blur.",
      "When the number length matches, it announces “valid number” and also gives visual feedback with a check icon.",
    ],
  },
} satisfies ItemDocs;
