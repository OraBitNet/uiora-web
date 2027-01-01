import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "logos",
      description: "集成标识：{ id?, name, icon, color?, category?, description?, connected?, href? }。",
    },
    {
      name: "center",
      description: "轨道中心的产品标记；省略时使用中性圆形标记。",
    },
    {
      name: "onSelect",
      description: "打开、切换或关闭详情时回调。",
    },
    {
      name: "onConnect",
      description: "连接动作；返回 Promise 时展示 Connecting，拒绝后允许重试。",
    },
    {
      name: "defaultSelected",
      description: "非受控初始选中项 id。",
    },
    {
      name: "selected",
      description: "受控选中项 id；null 关闭详情。",
    },
    {
      name: "speed",
      description: "两圈轨道的运行速度倍数。",
    },
    {
      name: "paused",
      description: "停止轨道旋转。",
    },
    {
      name: "allLabel",
      description: "显示全部分类的筛选项。",
    },
    {
      name: "label",
      description: "轨道目录与列表的可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
      type: "string",
    },
    {
      name: "style",
      description: "根节点内联样式。",
      type: "CSSProperties",
    },
  ],
  a11y: [
    "分类筛选项是真实按钮；轨道整体只占一个 Tab 停靠点，内部标识使用 roving tabindex，方向键切换，Home/End 到首尾。",
    "每个标识是带 aria-pressed 的切换按钮，名称包含分类与连接状态；Enter 或 Space 打开，Escape 关闭并把焦点还给标识。",
    "详情是带名称的区域，连接、文档与前后切换都使用真实按钮；选择、筛选与连接结果由礼貌 live region 播报。",
    "已连接状态同时使用图标与文字；reduced motion 下停止旋转并直接落到选择、连线和详情位置。",
  ],
} satisfies ItemDocs;
