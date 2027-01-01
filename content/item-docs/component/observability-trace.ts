import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "spans",
      description: "链路 span：{ id, name, service, parent?, start, duration, error?, slow? }。",
    },
    {
      name: "services",
      description: "关系图服务：{ id, label, icon?, color?, detail? }。",
    },
    {
      name: "title",
      description: "标题；省略时显示根 span 名称。",
    },
    {
      name: "labels",
      description: "覆盖慢节点、错误、span 与服务数量的本地化文案。",
    },
    {
      name: "speed",
      description: "播放头与链路构建速度倍数。",
    },
    {
      name: "paused",
      description: "暂停播放头与数据包；恢复时从当前位置继续。",
    },
    {
      name: "accent",
      description: "覆盖播放头与活动路径的强调色；默认使用 accent token。",
    },
    {
      name: "hideMap",
      description: "隐藏服务关系图，只保留瀑布时间轴。",
    },
    {
      name: "label",
      description: "覆盖自动生成的整图可访问摘要。",
    },
    {
      name: "caption",
      description: "图表下方的简短说明。",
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
    "整张追踪图作为一个 role=img 暴露，自动名称概括请求、服务数量、最慢 span 与错误；可用 label 覆盖。",
    "span 与服务节点没有操作角色，不进入 Tab 顺序；悬停标签只是补充，所有时长、慢标记与错误文本始终可读。",
    "图表在页面隐藏、离屏或 paused 时停止播放头与数据包；重新可见后从当前位置继续。",
    "reduced motion 下直接显示完成态，保留慢路径、错误徽标与完整文本信息。",
  ],
} satisfies ItemDocs;
