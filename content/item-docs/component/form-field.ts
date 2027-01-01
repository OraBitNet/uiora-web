import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，可见标签，通过 htmlFor 指向控件；子元素自带 id 时以该 id 为准。",
    },
    {
      name: "children",
      description: "单个控件元素，可以是原生 input、textarea、select 或库内 Select；也可以传渲染函数，把组件给出的 id 与 aria 属性展开到自定义控件上。",
    },
    {
      name: "hint",
      description: "控件下方的辅助说明，与 error、success 共用同一行，出现消息时就地替换。",
    },
    {
      name: "error",
      description: "校验文案，任何真值都会设置 aria-invalid 并把控件边框转为危险色；清除后 success 或 hint 回到该行。",
    },
    {
      name: "success",
      description: "正向确认，例如“用户名可用”；存在 error 时忽略，error 清除后再显示。",
    },
    {
      name: "required",
      description: "给控件设置 aria-required，并在标签右侧显示 Required 标记；标记对读屏器隐藏，不加原生 required 以避免浏览器气泡。",
      defaultNote: "false",
    },
    {
      name: "optional",
      description: "改为在标签右侧显示 Optional 标记，标记会被读作标签的一部分；与 required 同时传入时 required 优先。",
      defaultNote: "false",
    },
    {
      name: "maxLength",
      description: "显示“当前/上限”字数；上限是软性的，超出不清空输入，而是把计数与控件标记为超限。",
    },
    {
      name: "count",
      description: "无法从控件读取长度时提供的当前字数；默认由组件从冒泡的输入事件或子元素的 value 自行统计。",
    },
    {
      name: "id",
      description: "控件 id，省略时自动生成；子元素自带 id 时以子元素的为准。",
    },
    {
      name: "disabled",
      description: "禁用控件，并把标签转为弱化色。",
      defaultNote: "false",
    },
    {
      name: "...props",
      description: "其余属性透传到外层 div，包括 className 与 style。",
    },
  ],
  a11y: [
    "真实 <label htmlFor> 指向控件 id；子元素自带 id 时优先使用它，标签始终落在承载取值的元素上。",
    "hint、error/success 消息行与字数计数的 id 合并进 aria-describedby；库内 Select 这类只透传 id 的组合控件，由组件把同样的 aria 属性镜像到承载 id 的元素上，并保留其原有的描述。",
    "error 存在或字数超出软上限时设置 aria-invalid，required 设置 aria-required；不写原生 required，避免浏览器自带气泡。",
    "消息行是 aria-live=\"polite\" 的区域，错误与成功同时配有图标和文字，颜色不是唯一表达；字数只在临近或超出上限时朗读剩余与超出数量。",
    "键盘焦点沿用 foundation 的 :focus-visible，边框同时变色；reduced motion 下消息只做淡入淡出、数字就地替换，去掉位移与模糊。",
  ],
} satisfies ItemDocs;
