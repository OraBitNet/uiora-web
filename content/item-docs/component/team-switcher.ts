import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "workspaces",
      description: "当前账号可访问的工作区。每项包含 id、name、plan、members、role、logo 与 tile；前九项获得 Cmd/Ctrl+1 到 9 快捷键。",
      defaultNote: "六个示例工作区",
    },
    {
      name: "value",
      description: "受控的当前工作区 id。切换完成后与 onValueChange 一起更新。",
    },
    {
      name: "defaultValue",
      description: "非受控模式下的初始工作区 id。",
      defaultNote: "首个工作区",
    },
    {
      name: "onValueChange",
      description: "工作区加载完成后调用。来源列表与外部受控值应在此时一起更新。",
    },
    {
      name: "onSwitch",
      description: "负责加载租户会话。等待期间触发器显示骨架与转圈；失败时恢复原工作区并在副标题显示错误。新的切换会中止旧 Promise。",
    },
    {
      name: "onCreateWorkspace",
      description: "提交内联创建表单。返回 Workspace 时去重加入列表并切换；抛错时在字段下显示错误。",
    },
    {
      name: "onJoinWorkspace",
      description: "提交邀请链接或邀请码。返回 Workspace 时加入并切换；抛错时保留输入并显示错误。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      description: "受控或非受控地打开菜单。defaultOpen 不会主动移动焦点；由触发器打开时才聚焦搜索框。",
      type: "boolean / boolean / (open) => void",
      defaultNote: "false",
    },
    {
      name: "globalShortcuts",
      description: "开启后在页面任意位置监听 Cmd/Ctrl+1 到 9；关闭时快捷键仍在组件内生效。",
    },
    {
      name: "simulatedDelay",
      description: "未提供异步回调时，模拟切换、创建与加入所需毫秒数。",
    },
    {
      name: "disabled",
      description: "禁用触发器、快捷键与菜单操作。",
    },
    {
      name: "label / className",
      description: "触发器和对话框的可访问名称，以及根节点附加样式类。",
      type: "string / string",
    },
    {
      name: "teams / items",
      description: "兼容旧版草稿的工作区别名；新代码统一使用 workspaces。",
      type: "TeamSwitcherTeam[]",
    },
    {
      name: "onChange / onSelect",
      description: "兼容旧版切换回调；新代码统一使用 onValueChange。",
      type: "(id, team) => void | Promise<unknown>",
    },
    {
      name: "align",
      description: "为兼容旧版保留。Arc 对齐版本中面板始终与 360px 触发器同宽并贴在下方。",
    },
    {
      name: "onCreate / onManage",
      description: "已弃用。内联创建流程由组件维护，管理工作区入口应放在应用外壳中。",
      type: "() => void",
    },
  ],
  a11y: [
    "触发器是带 aria-haspopup=\"dialog\" 与 aria-expanded 的按钮；切换期间同时设置 aria-busy，可访问名称包含当前工作区、套餐与成员数。",
    "搜索框是 combobox，始终持有焦点并拥有下方 listbox，通过 aria-activedescendant 指向键盘高亮项；方向键、Home、End、Enter 与 Cmd/Ctrl+1 到 9 都可完成整套操作。",
    "当前工作区使用 aria-selected 与勾选图标双重表达，不只依赖颜色。Escape 依次返回列表、清空搜索、关闭菜单并把焦点交还触发器。",
    "切换成功、失败以及模拟操作都通过礼貌 live region 播报；失败同时用图标和文字显示错误。减少动效时保留淡入淡出，取消滑动高亮、位移和缩放。",
  ],
} satisfies ItemDocs;
