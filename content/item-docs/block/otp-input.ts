import type { ItemDocs } from "../types";

export default {
  a11y: [
    "整组输入是带 label 的 group，每一格是独立 input，可访问名称包含标签与第几位；错误通过 aria-invalid 与 role=\"alert\" 播报。",
    "左右方向键在格间移动，Backspace 在当前格为空时删除前一格并回退，Delete 删除当前格；粘贴会从当前格起依次填入。",
    "禁用时所有格子同时不可编辑，焦点不会进入；说明与错误分别通过 aria-describedby 关联到整组。",
    "焦点环与错误晃动是纯视觉反馈，reduced motion 下不晃动，只保留文案与焦点描边。",
  ],
} satisfies ItemDocs;
