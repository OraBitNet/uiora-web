import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "before",
      description: "原始画面，显示在左（或上）；传入自带 alt 的图片，会被裁切铺满整块。",
    },
    {
      name: "after",
      description: "结果画面，显示在右（或下）。",
    },
    {
      name: "position",
      description: "受控的分隔条位置，按从左（或上）起的百分比计算。",
    },
    {
      name: "defaultPosition",
      description: "非受控初始位置，单位百分比。",
    },
    {
      name: "onPositionChange",
      description: "拖拽、键盘或双击改变位置时回调。",
    },
    {
      name: "orientation",
      description: "vertical 把两张画面上下叠放，并让分隔条动画摆成竖线，当前比例保持不变。",
    },
    {
      name: "labels",
      description: "两侧角标文案，靠近分隔条时淡出；传 false 隐藏。",
    },
    {
      name: "label",
      description: "分隔条的可访问名称。",
    },
    {
      name: "aspectRatio",
      description: "画框比例，写成 CSS aspect-ratio。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "分隔条是 role=\"slider\" 且可聚焦，带 aria-label、aria-orientation，aria-valuemin 为 0、aria-valuemax 为 100，aria-valuenow 与 aria-valuetext 读出显露的 after 百分比。",
    "左右方向键按手柄的方向步进 1%，按住 Shift 为 10%，垂直方向用上下方向键；PageUp 与 PageDown 步进 10%，Home 显示完整的 before、End 显示完整的 after，双击手柄回到中间。",
    "两侧标题是 aria-hidden 的装饰层，图和视频的可读文本由传入的 before 与 after 提供；裁切、手柄位置与方向切换对读屏不可见，只通过数值表达。",
    "按下与拖拽不会抢走页面滚动，触摸上先判定横向手势；reduced motion 下分隔条跟手但不做弹簧回弹，方向切换即时到位。",
  ],
  en: {
    props: {
      before: "The original frame, shown on the left (or top); pass an image with its own alt and it is cropped to fill the frame.",
      after: "The result frame, shown on the right (or bottom).",
      position: "Controlled divider position, measured as a percentage from the left (or top).",
      defaultPosition: "Initial position when uncontrolled, in percent.",
      onPositionChange: "Called when dragging, the keyboard, or a double click changes the position.",
      orientation: "vertical stacks the two frames and animates the divider into a vertical line while keeping the current ratio.",
      labels: "Corner labels for each side that fade out near the divider; pass false to hide them.",
      label: "Accessible name for the divider.",
      aspectRatio: "Frame ratio, written as CSS aspect-ratio.",
      className: "Class name appended to the root element.",
    },
    a11y: [
      "The divider is a focusable role=\"slider\" with aria-label and aria-orientation, aria-valuemin of 0 and aria-valuemax of 100, and aria-valuenow plus aria-valuetext report the percentage of after revealed.",
      "Left and Right arrows step 1% in the handle direction and 10% with Shift held, vertical orientation uses Up and Down; PageUp and PageDown step 10%, Home reveals all of before and End reveals all of after, and double clicking the handle returns it to the middle.",
      "The side labels are an aria-hidden decorative layer, and readable text for images and videos comes from the before and after you pass in; cropping, handle position, and orientation changes are invisible to screen readers and expressed only through values.",
      "Pressing and dragging do not hijack page scrolling, and touch input resolves the horizontal gesture first; under reduced motion the divider tracks the pointer without spring rebound and orientation changes land immediately.",
    ],
  },
} satisfies ItemDocs;
