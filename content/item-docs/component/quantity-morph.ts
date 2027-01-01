import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "受控数量；为 0 或低于最小值时显示 Add 按钮。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始数量，默认 0。",
    },
    {
      name: "onValueChange",
      description: "数量变化时回调。",
    },
    {
      name: "min",
      description: "最小数量。",
    },
    {
      name: "max",
      description: "最大数量。",
    },
    {
      name: "step",
      description: "每次加减的步长。",
    },
    {
      name: "removable",
      description: "在最小值时按减号移除商品，而不是拒绝操作。",
    },
    {
      name: "name",
      description: "表单字段名；数量大于 0 时通过隐藏 input 提交。",
    },
    {
      name: "addLabel",
      description: "空闲状态的按钮文案。",
    },
    {
      name: "limitMessage",
      description: "到达上下限时播报的提示文案。",
    },
    {
      name: "onRefuse",
      description: "因上下限拒绝操作时回调，参数为 min 或 max。",
    },
    {
      name: "label",
      description: "数量输入的可访问名称。",
    },
    {
      name: "size",
      description: "控件尺寸：sm、md 或 lg。",
    },
    {
      name: "disabled",
      description: "禁用整个数量控件。",
    },
    {
      name: "ref",
      description: "转发到根容器的 ref。",
    },
    {
      name: "...props",
      description: "其余 HTML 属性透传给根容器。",
    },
  ],
  a11y: [
    "数量控件是带 label 的 spinbutton，支持方向键、PageUp/PageDown 与 Home/End 调整，Delete 或 Backspace 移除商品。",
    "Add 按钮、减号与加号都有可读名称；到达上下限时通过礼貌实时区域播报 limitMessage。",
    "提供 name 时数量写入隐藏 input，方便表单提交；数量为 0 时字段不参与提交。",
    "reduced motion 下按钮到步进器的形变即时完成。",
  ],
} satisfies ItemDocs;
