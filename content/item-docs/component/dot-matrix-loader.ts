import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "variant",
      description: "等待时播放的图案，也决定进度填充顺序；orbit 是 spiral 的兼容别名。",
    },
    {
      name: "state",
      description: "加载、成功或失败状态；结果用点阵勾/叉表达。",
    },
    {
      name: "progress",
      description: "0 到 1 的进度；未知进度时留空。",
    },
    {
      name: "size",
      description: "渲染宽高（px）。",
    },
    {
      name: "accent",
      description: "加载中的点颜色，默认使用 --accent。",
    },
    {
      name: "label",
      description: "加载中 progressbar 的可访问名称。",
    },
    {
      name: "successLabel",
      description: "成功状态的可访问名称与播报文案。",
    },
    {
      name: "errorLabel",
      description: "失败状态的可访问名称与播报文案。",
    },
    {
      name: "decorative",
      description: "对辅助技术隐藏，适用于按钮或已播报状态的容器。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "加载时是带名称的 progressbar：有 progress 时提供 aria-valuemin、aria-valuemax 与取整后的 aria-valuenow，否则为不确定进度。",
    "成功或失败后变成 role=img，并用礼貌 live region 播报 successLabel 或 errorLabel；加载过程不播报。",
    "结果同时用点阵勾与叉表达，不依赖颜色；decorative 会隐藏整个加载器与播报。",
  ],
} satisfies ItemDocs;
