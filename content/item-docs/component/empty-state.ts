import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "必填，主文案，说明当前为什么是空的。",
    },
    {
      name: "description",
      description: "必填，补充说明，告诉用户下一步能做什么。",
    },
    {
      name: "action",
      description: "引导动作，例如新建按钮。",
    },
    {
      name: "icon",
      description: "自定义图标，默认是一个文件夹。",
    },
    {
      name: "label",
      description: "区域的可访问名称。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "根节点是带可选名称的 section；标题是 h3，说明是段落，动作是普通按钮。",
    "内容更换时旧文案淡出、新文案升起；离场节点标记 aria-hidden，读屏不会读到两遍。",
    "图标是装饰性的，不参与可访问名称；默认文件夹图标同样对读屏隐藏。",
    "图标动画与高度过渡在 reduced motion 下关闭，高度直接跳到新内容。",
  ],
  en: {
    props: {
      title: "Required. Main copy explaining why the view is empty.",
      description: "Required. Supporting copy telling the user what they can do next.",
      action: "Guiding action, such as a create button.",
      icon: "Custom icon; defaults to a folder.",
      label: "Accessible name of the region.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The root is a section with an optional name; the title is an h3, the description is a paragraph, and the action is a plain button.",
      "When the content changes, the old copy fades out and the new copy rises in; exiting nodes are marked aria-hidden so screen readers never read both.",
      "The icon is decorative and does not take part in the accessible name; the default folder icon is likewise hidden from screen readers.",
      "Icon animation and height transition are turned off under reduced motion, and the height jumps straight to the new content.",
    ],
  },
} satisfies ItemDocs;
