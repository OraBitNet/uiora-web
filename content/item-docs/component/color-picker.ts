import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "受控颜色，支持 hex、rgb()、hsl() 与 oklch()。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始颜色。",
    },
    {
      name: "onValueChange",
      description: "以大写 hex 返回颜色，非不透明时附带两位 alpha。",
    },
    {
      name: "background",
      description: "对比度读数所依据的背景色。",
    },
    {
      name: "label",
      description: "色块上的名称，例如「强调色」。",
    },
    {
      name: "swatches",
      description: "受控的收藏色：{ id, color }。",
    },
    {
      name: "defaultSwatches",
      description: "非受控时的初始收藏色，默认没有。",
    },
    {
      name: "onSwatchesChange",
      description: "收藏色新增、重排或删除时调用。",
    },
    {
      name: "maxSwatches",
      description: "最多保存的颜色数量，超出时移除最早的一个。",
    },
    {
      name: "defaultFormat",
      description: "文本字段首先展示的格式。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "触发器是名称为 label 的按钮，并同时展示当前色值，不依赖颜色本身传达状态。",
    "饱和区是可聚焦的二维滑块，方向键微调；色相与透明度是带 aria-valuetext 的滑块，Shift 加大步长。",
    "格式切换按钮的名称包含当前格式；对比度读数用文字给出等级，不只靠颜色变化。",
    "收藏色可以新增、应用、重排与删除，每一步都有可读名称与键盘入口。",
  ],
  en: {
    props: {
      value: "Controlled color; hex, rgb(), hsl(), and oklch() are supported.",
      defaultValue: "Initial color when uncontrolled.",
      onValueChange: "Returns the color as uppercase hex, with a two-digit alpha appended when it is not opaque.",
      background: "Background color the contrast reading is based on.",
      label: "Name on the swatch, for example “Accent”.",
      swatches: "Controlled saved colors: { id, color }.",
      defaultSwatches: "Initial saved colors when uncontrolled; none by default.",
      onSwatchesChange: "Called when a saved color is added, reordered, or removed.",
      maxSwatches: "Maximum number of saved colors; the oldest is removed when exceeded.",
      defaultFormat: "Format the text field shows first.",
      className: "Class name appended to the root element.",
    },
    a11y: [
      "The trigger is a button named by label that also shows the current color value, so state never relies on color alone.",
      "The saturation area is a focusable two-dimensional slider adjusted with arrow keys; hue and alpha are sliders with aria-valuetext, and Shift increases the step.",
      "The format toggle button includes the current format in its name, and the contrast reading states the grade in text rather than relying only on color.",
      "Saved colors can be added, applied, reordered, and removed, and every step has a readable name and a keyboard path.",
    ],
  },
} satisfies ItemDocs;
