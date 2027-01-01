import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "要复制的文本。",
    },
    {
      name: "label",
      description: "空闲标签，同时作为可访问名称。",
    },
    {
      name: "iconOnly",
      description: "隐藏文字，只显示图标。",
    },
    {
      name: "variant",
      description: "带边框或不带边框。",
    },
    {
      name: "disabled",
      description: "禁用按钮。",
    },
    {
      name: "onCopied",
      description: "复制成功后调用。",
    },
    {
      name: "className",
      description: "附加在按钮上的类名。",
    },
  ],
  a11y: [
    "iconOnly 时必须提供 label，作为按钮的可访问名称。",
    "Copied 与失败文案要能被读屏器感知，不能只改变图标。",
    "复制必须由用户手势触发；失败时保留原文本，方便再次尝试。",
  ],
  en: {
    props: {
      value: "The text to copy.",
      label: "The idle label, which also serves as the accessible name.",
      iconOnly: "Hides the text and shows only the icon.",
      variant: "With or without a border.",
      disabled: "Disables the button.",
      onCopied: "Called after a successful copy.",
      className: "Class name added to the button.",
    },
    a11y: [
      "When iconOnly, label must be provided as the button's accessible name.",
      "The Copied and failure messages must be perceivable by screen readers; don't just change the icon.",
      "Copying must be triggered by a user gesture; on failure keep the original text so it can be retried easily.",
    ],
  },
} satisfies ItemDocs;
