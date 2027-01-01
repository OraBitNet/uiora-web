import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "必填，卡片标题，同时是快速查看的触发按钮文案。",
    },
    {
      name: "description",
      description: "标题下方的一句话说明。",
    },
    {
      name: "media",
      description: "顶部视觉，例如图片或图形；指针悬停时轻微放大。",
    },
    {
      name: "action",
      description: "页脚末尾的控件，例如按钮；点击它不会打开快速查看。",
    },
    {
      name: "avatar",
      description: "页脚前导的小视觉，例如归属人的头像。",
    },
    {
      name: "meta",
      description: "卡片归属，例如归属人姓名。",
    },
    {
      name: "status",
      description: "归属行下方的短状态，例如「2 小时前更新」；变化时逐词上浮，并由礼貌区域播报。",
    },
    {
      name: "details",
      description: "快速查看内容。设置后整张卡片都能展开成更大的视图，Escape 或关闭控件把它收回原位。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      description: "快速查看的受控与非受控开关，形态与 Radix Dialog 一致。",
      type: "boolean / boolean / (open: boolean) => void",
    },
    {
      name: "children",
      description: "说明与页脚之间的补充内容。",
      type: "ReactNode",
    },
    {
      name: "...props",
      description: "其余属性透传给根节点。",
    },
  ],
  a11y: [
    "标题是真正的 button，点击区铺满整张卡片；页脚操作浮在其上，不会被展开层误触。",
    "快速查看是 Radix Dialog：展开时焦点移入面板并限制在内部，Escape 或关闭按钮收回原位，焦点回到标题。",
    "status 位于 role=\"status\" 的礼貌区域，变化时读屏念出完整状态；逐词上浮只是视觉表现，reduced motion 下直接替换。",
    "悬停抬升与图片放大只响应指针，键盘聚焦用描边提示；reduced motion 下不位移、不缩放，显隐即时完成。",
  ],
  en: {
    props: {
      title: "Required. Card title, which is also the label of the quick-view trigger button.",
      description: "A one-sentence explanation below the title.",
      media: "Top visual, such as an image or graphic; it scales up slightly on pointer hover.",
      action: "Control at the end of the footer, such as a button; clicking it does not open quick view.",
      avatar: "Small leading visual in the footer, such as the owner's avatar.",
      meta: "Card attribution, such as the owner's name.",
      status: "Short status below the attribution row, such as “Updated 2 hours ago”; on change it floats up word by word and is announced by a polite region.",
      details: "Quick view content. When set, the whole card can expand into a larger view, and Escape or the close control collapses it back in place.",
      "open / defaultOpen / onOpenChange": "Controlled and uncontrolled state of quick view, with the same shape as a Radix Dialog.",
      children: "Supplementary content between the description and the footer.",
      "...props": "Remaining attributes are passed through to the root node.",
    },
    a11y: [
      "The title is a real button whose hit area covers the whole card; footer actions sit above it so the expanding layer never intercepts them.",
      "Quick view is a Radix Dialog: on expand, focus moves into the panel and is trapped inside, and Escape or the close button collapses it and returns focus to the title.",
      "status sits in a polite region with role=\"status\", so screen readers announce the full status on change; the word-by-word float is visual only and is replaced instantly under reduced motion.",
      "The hover lift and media zoom respond to the pointer only, and keyboard focus uses an outline; under reduced motion there is no translation or scaling and showing and hiding is instant.",
    ],
  },
} satisfies ItemDocs;
