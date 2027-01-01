import type { ItemDocs } from "../types";

export default {
  a11y: [
    "矩阵是 role=\"grid\"，分类命名 rowgroup，事件是行标题，通道是列标题；单元格与列标题是 role=\"checkbox\"，列标题在部分选中时报告 mixed。",
    "静音按钮使用 aria-pressed 且名称包含事件；锁定单元格会说明为何始终开启。",
    "每次变更、撤销与保存失败都写入 polite 实时区域，提示条本身也是状态区域；项目覆盖抽屉是模态 dialog，关闭后焦点回到触发器。",
    "reduced motion 下取消整列涟漪、行高亮滑动与预览高度变化，状态、勾选与提示立即更新。",
  ],
} satisfies ItemDocs;
