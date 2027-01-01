import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "卡片标题。",
    },
    {
      name: "description",
      description: "标题下的一行说明；传 null 可隐藏。",
    },
    {
      name: "version",
      description: "右上角的弱化标签；传 null 可隐藏。",
    },
    {
      name: "frameworks",
      description: "每个框架一个 tab：id、label、install、key、code。",
    },
    {
      name: "framework",
      description: "受控的当前框架 id。",
    },
    {
      name: "defaultFramework",
      description: "非受控初始框架。",
    },
    {
      name: "onFrameworkChange",
      description: "框架切换回调。",
    },
    {
      name: "packageManager",
      description: "受控的包管理器。",
    },
    {
      name: "defaultPackageManager",
      description: "非受控初始包管理器。",
    },
    {
      name: "onPackageManagerChange",
      description: "包管理器切换回调。",
    },
    {
      name: "apiKey",
      description: "已有 key；设置后隐藏 Generate key 并直接显示 key。",
    },
    {
      name: "keyPlaceholder",
      description: "还没有 key 时显示的占位文案。",
    },
    {
      name: "generateKey",
      description: "创建真实 key；省略时模拟生成。",
    },
    {
      name: "onKeyGenerated",
      description: "每次生成新 key 时回调。",
    },
    {
      name: "onCopy",
      description: "复制代码后回调，value 是实际剪贴板文本。",
    },
    {
      name: "className",
      description: "卡片附加 class。",
    },
  ],
  a11y: [
    "框架与包管理器都是真实 tablist，使用 roving tabindex；方向键与 Home/End 切换标签。",
    "三个步骤是有序列表；完成的步骤把编号换成勾，并在名称后说明「done」，进度不只依赖颜色。",
    "礼貌 live region 播报框架变化、生成 key 与模拟 key 的说明；复制按钮自行播报 Copied。",
    "错误同时显示图标与文字，Generate key 变为 Try again；标记与图标全部装饰，每个标签都有文字名称。",
  ],
} satisfies ItemDocs;
