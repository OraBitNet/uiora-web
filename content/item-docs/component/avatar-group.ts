import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "members",
      description: "按展示顺序排列的成员 { name, src?, status? }；name 同时作为 key，请保持唯一。",
    },
    {
      name: "max",
      description: "折叠进溢出计数之前展示的头像数量。",
    },
    {
      name: "size",
      description: "头像直径：28 / 36 / 48px。",
    },
    {
      name: "label",
      description: "整组的可访问名称，也用于溢出计数「还有 N 位…」的描述。",
    },
  ],
  a11y: [
    "整组是 role=\"group\" 且带可访问名称；每个头像保留自己的 role=\"img\" 与全名。",
    "溢出计数对读屏读作「还有 N 位团队成员」，不依赖悬停姓名提示；标签用 aria-hidden 标记，因为姓名已由头像给出。",
    "悬停或键盘聚焦头像时浮出姓名标签并抬升 2px，标签为纯视觉补充，不参与焦点顺序。",
    "reduced motion 下取消抬升与标签滑行，只保留即时的显隐。",
  ],
  en: {
    props: {
      members: "Members in display order, { name, src?, status? }; name is also used as the key, so keep it unique.",
      max: "Number of avatars shown before collapsing into the overflow count.",
      size: "Avatar diameter: 28 / 36 / 48px.",
      label: "Accessible name of the group, also used in the overflow count description “N more…”.",
    },
    a11y: [
      "The group is role=\"group\" with an accessible name; each avatar keeps its own role=\"img\" and full name.",
      "The overflow count is read as “N more team members”, without relying on hover name tips; the label is marked aria-hidden because the names are already given by the avatars.",
      "Hovering or keyboard-focusing an avatar floats out its name label and raises it 2px; the label is purely visual and not part of the focus order.",
      "Under reduced motion the lift and label slide are dropped, keeping only instant showing and hiding.",
    ],
  },
} satisfies ItemDocs;
