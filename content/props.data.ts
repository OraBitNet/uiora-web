export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export const props: Record<string, PropRow[]> = {
  "crm-contacts": [
    { name: "contacts", type: "CrmContact[]", description: "联系人记录。" },
    { name: "defaultContacts", type: "CrmContact[]", defaultValue: "内置示例数据", description: "非受控初始联系人。" },
    { name: "onContactsChange", type: "(contacts) => void", description: "联系人变化回调。" },
    { name: "stages", type: "string[]", defaultValue: '["Qualified", "Proposal", "Negotiation", "Won"]', description: "交易阶段。" },
    { name: "selectedId", type: "string", description: "受控记录 ID。" },
    { name: "defaultSelectedId", type: "string", description: "初始记录 ID。" },
    { name: "onSelectedChange", type: "(id) => void", description: "记录选择变化回调。" },
    { name: "currentUser", type: "string", defaultValue: '"Ryan Sullivan"', description: "当前用户名称。" },
    { name: "currentUserEmail", type: "string", defaultValue: '"ryan@vela.so"', description: "当前用户邮箱。" },
    { name: "owners", type: "CrmOwner[]", description: "负责人列表。" },
    { name: "defaultTasks", type: "CrmTask[]", description: "初始跟进任务。" },
    { name: "onTasksChange", type: "(tasks) => void", description: "任务变化回调。" },
    { name: "today", type: "string", defaultValue: '"2026-11-12"', description: "相对日期基准。" },
    { name: "workspace", type: "string", defaultValue: '"Vela"', description: "工作区名称。" },
    { name: "monthlyTarget", type: "number", defaultValue: "250000", description: "月度成交目标。" },
    { name: "defaultView", type: '"all" | "mine" | "starred" | "cold"', defaultValue: '"all"', description: "默认联系人视图。" },
    { name: "defaultPage", type: '"people" | "companies" | "deals" | "tasks"', defaultValue: '"people"', description: "默认页面。" },
    { name: "currency", type: "string", defaultValue: '"USD"', description: "货币代码。" },
    { name: "locale", type: "string", defaultValue: '"en-US"', description: "格式化区域。" },
    { name: "title", type: "string", defaultValue: '"Contacts"', description: "联系人页面标题。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  button: [
    {
      name: "variant",
      type: '"primary" | "secondary" | "ghost" | "danger"',
      defaultValue: '"primary"',
      description:
        "视觉权重。primary 使用前景色填充，secondary 与 danger 使用表面与描边，ghost 完全透明。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "控件高度：32 / 38 / 42。触屏主操作优先用 lg。",
    },
    {
      name: "loading",
      type: "boolean",
      defaultValue: "false",
      description:
        "显示转圈并用 aria-busy / aria-disabled 标记，保留键盘焦点并阻止重复提交。",
    },
    {
      name: "asChild",
      type: "boolean",
      defaultValue: "false",
      description:
        "把样式与按压缩放交给唯一的子元素，用于链接或 Radix 触发器；此模式不渲染 loading 指示。",
    },
    {
      name: "...props",
      type: "ButtonHTMLAttributes",
      description: "其余属性透传给底层元素，包括 disabled 与 onClick。",
    },
  ],
  "action-button": [
    {
      name: "label",
      type: "string",
      description: "空闲状态的标签，同时作为可访问名称。",
    },
    {
      name: "onAction",
      type: "() => void | Promise<void>",
      description: "按下时执行。返回 Promise 时，pending 状态持续到 settle。",
    },
    {
      name: "pendingLabel",
      type: "string",
      defaultValue: '"Saving"',
      description: "执行中的标签。",
    },
    {
      name: "successLabel",
      type: "string",
      defaultValue: '"Saved"',
      description: "执行成功后的标签。",
    },
    {
      name: "resetAfterMs",
      type: "number",
      defaultValue: "2400",
      description: "成功后回到空闲的延迟。设为 0 时保留成功状态。",
    },
    {
      name: "onActionError",
      type: "(error: unknown) => void",
      description: "执行失败时调用，按钮回到空闲状态。",
    },
    {
      name: "...props",
      type: "ButtonHTMLAttributes",
      description: "其余属性透传给按钮，onClick 除外。",
    },
  ],
  "split-button": [
    {
      name: "label",
      type: "string",
      description: "主操作标签。标签变化时逐字形变。",
    },
    {
      name: "actions",
      type: "SplitButtonAction[]",
      description:
        "菜单项：{ label, onSelect?, disabled?, destructive?, icon? }。",
    },
    {
      name: "onClick",
      type: "() => void",
      description: "点击主操作时执行。",
    },
    {
      name: "icon",
      type: "ReactNode",
      description: "主操作左侧图标。不同图标之间会交叉淡入。",
    },
    {
      name: "variant",
      type: '"primary" | "secondary"',
      defaultValue: '"primary"',
      description: "两半的视觉权重。",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "同时禁用主操作与菜单触发器。",
    },
  ],
  "button-group": [
    {
      name: "items",
      type: "ButtonGroupItem[]",
      description:
        "按顺序排列的分段：{ id, label, reserve?, icon?, iconOnly?, content?, onSelect?, href?, disabled? }。",
    },
    {
      name: "label",
      type: "string",
      description: "整组的可访问名称，例如“文档操作”。",
    },
    {
      name: "menu",
      type: "{ label: string; items: ...[] }",
      description:
        "在末尾追加一个下拉分段。label 是触发器的可访问名称，菜单项包含 id、label、icon、onSelect、href、disabled、destructive。",
    },
    {
      name: "variant",
      type: '"outline" | "solid"',
      defaultValue: '"outline"',
      description: "outline 使用表面与细边框；solid 使用前景色填充。",
    },
    {
      name: "size",
      type: '"sm" | "md"',
      defaultValue: '"md"',
      description: "对应小号与中号按钮高度。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "垂直排列时，上下方向键在分段之间移动。",
    },
    {
      name: "collapseLabels",
      type: "boolean",
      defaultValue: "true",
      description:
        "水平空间不足时，带图标的分段收起文字，只保留图标与可访问名称。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用所有分段与菜单。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      description: "作用在整组外层的类名与内联样式。",
    },
  ],
  "floating-button-group": [
    {
      name: "items",
      type: "(FloatingButtonGroupItem | { type: \"separator\"; id?: string })[]",
      description:
        "按顺序排列的按钮：{ id, label, icon?, iconOnly?, onSelect?, disabled?, pressed?, shortcut?, reserveLabels? }，或一条分隔线。",
    },
    {
      name: "label",
      type: "string",
      description: "工具条的可访问名称，例如“画布操作”。",
    },
    {
      name: "variant",
      type: '"muted" | "floating"',
      defaultValue: '"muted"',
      description:
        "muted 安静地落在页面上；floating 抬起托盘，适合选区或画布工具条。",
    },
    {
      name: "size",
      type: '"sm" | "md"',
      defaultValue: '"md"',
      description: "按钮高度 30 或 36px，托盘内边距与圆角随之匹配。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "水平或垂直排列，方向键跟随方向。",
    },
    {
      name: "iconOnly",
      type: "boolean",
      defaultValue: "false",
      description: "所有带图标的项目只显示图标，标签进入 Tooltip。",
    },
    {
      name: "tooltipSide",
      type: '"top" | "bottom" | "left" | "right"',
      description: "Tooltip 的打开方向。默认行用 top，列用 right。",
    },
    {
      name: "onAction",
      type: "(id: string) => void",
      description: "在项目自身的 onSelect 之后调用，统一处理所有动作。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      description: "作用在托盘外层的类名与内联样式。",
    },
  ],
  "expanding-button-group": [
    {
      name: "items",
      type: "ExpandingButtonGroupItem[]",
      description:
        "动作列表：{ id, label, icon, onSelect?, doneLabel?, tone?, disabled? }。onSelect 可返回 false 或 Promise。",
    },
    {
      name: "label",
      type: "string",
      description: "工具条的可访问名称，例如“消息操作”。",
    },
    {
      name: "size",
      type: '"sm" | "md"',
      defaultValue: '"md"',
      description: "按钮高度 28 或 36px，图标 14 或 16px。",
    },
    {
      name: "defaultExpanded",
      type: "string | null",
      description:
        "静止时显示标签的动作 id。指针与焦点离开后回到这个动作。",
    },
    {
      name: "onAction",
      type: "(id: string) => void",
      description: "动作执行时调用，早于项目自身的 onSelect。",
    },
    {
      name: "confirmDuration",
      type: "number",
      defaultValue: "1400",
      description: "成功确认停留的毫秒数。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      description: "作用在工具条外层的类名与内联样式。",
    },
  ],
  "copy-button": [
    {
      name: "value",
      type: "string",
      description: "要复制的文本。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Copy"',
      description: "空闲标签，同时作为可访问名称。",
    },
    {
      name: "iconOnly",
      type: "boolean",
      defaultValue: "false",
      description: "隐藏文字，只显示图标。",
    },
    {
      name: "variant",
      type: '"outline" | "plain"',
      defaultValue: '"outline"',
      description: "带边框或不带边框。",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "禁用按钮。",
    },
    {
      name: "onCopied",
      type: "() => void",
      description: "复制成功后调用。",
    },
    {
      name: "className",
      type: "string",
      description: "附加在按钮上的类名。",
    },
  ],
  "confirm-morph": [
    {
      name: "label",
      type: "ReactNode",
      description: "静止状态的标签，例如“删除项目”。",
    },
    {
      name: "icon",
      type: "ReactNode",
      description: "静止标签前的普通图标。",
    },
    {
      name: "prompt",
      type: "ReactNode",
      description: "确认时的问题，默认在标签后加问号。",
    },
    {
      name: "confirmLabel / cancelLabel",
      type: "string",
      defaultValue: '"Delete" / "Cancel"',
      description: "确认与取消按钮的文字。",
    },
    {
      name: "pendingLabel / doneLabel / errorLabel / retryLabel",
      type: "string",
      description: "执行中、成功、失败与重试时显示的文字。",
    },
    {
      name: "undoLabel / undoingLabel",
      type: "string",
      defaultValue: '"Undo" / "Restoring"',
      description: "Undo 与撤销执行中的文字。",
    },
    {
      name: "tone",
      type: '"danger" | "neutral"',
      defaultValue: '"danger"',
      description:
        "danger 用于破坏性动作；neutral 用于重要但可逆的动作。静止按钮始终中性。",
    },
    {
      name: "confirmMode",
      type: '"press" | "hold" | "countdown"',
      defaultValue: '"press"',
      description: "确认方式：直接按下、按住或倒计时。",
    },
    {
      name: "holdDuration / countdown",
      type: "number",
      defaultValue: "1000 / 3",
      description: "按住时长（毫秒）与倒计时秒数。",
    },
    {
      name: "onConfirm / onUndo / onCancel",
      type: "() => void | Promise<unknown>",
      description:
        "确认、撤销与取消回调。返回 Promise 时显示 pending 面；reject 显示错误与重试。",
    },
    {
      name: "state / defaultState / onStateChange",
      type: "ConfirmMorphState",
      description:
        "受控或非受控状态：idle、confirming、pending、done、error。",
    },
    {
      name: "confirmTimeout / resultTimeout",
      type: "number",
      defaultValue: "6000 / 5000",
      description:
        "未回答的确认与结果停留时间。悬停会暂停，设为 0 关闭。",
    },
    {
      name: "cancelOnOutsidePress / disabled",
      type: "boolean",
      defaultValue: "true / false",
      description: "点击外部是否取消确认，以及是否禁用静止按钮。",
    },
  ],
  "hold-to-confirm": [
    {
      name: "label",
      type: "string",
      description: "指令与动作，例如“按住删除项目”。",
    },
    {
      name: "onConfirm",
      type: "() => void",
      description: "按住完成时调用一次。",
    },
    {
      name: "confirmedLabel",
      type: "string",
      defaultValue: '"Done"',
      description: "完成后的标签。",
    },
    {
      name: "duration",
      type: "number",
      defaultValue: "1200",
      description: "按住时长（毫秒）。",
    },
    {
      name: "icon",
      type: "ReactNode",
      defaultValue: "<Trash2 />",
      description: "前置图标，完成后换成绘制的勾。",
    },
    {
      name: "tone",
      type: '"danger" | "neutral"',
      defaultValue: '"danger"',
      description: "填充颜色。",
    },
    {
      name: "confirmed",
      type: "boolean",
      description:
        "受控的完成状态。设回 false 可重置；不传时由组件自己维护。",
    },
    {
      name: "onHoldChange",
      type: "(holding: boolean) => void",
      description: "按住开始与结束时调用，可用于提示“继续按住”。",
    },
    {
      name: "...props",
      type: "ButtonHTMLAttributes",
      description: "其余属性透传给按钮，children 与 onClick 除外。",
    },
  ],
  "action-swap": [
    {
      name: "states",
      type: "ActionSwapState[]",
      description:
        "按顺序排列的状态：{ id, label, icon?, tone?, pendingLabel?, holdFor? }。至少两个。",
    },
    {
      name: "value / defaultValue",
      type: "string",
      description: "受控或非受控的当前状态 id，默认第一个。",
    },
    {
      name: "onValueChange",
      type: "(value: string, state: ActionSwapState) => void",
      description: "提交到新状态时调用。",
    },
    {
      name: "onAction",
      type: "(next, current) => void | PromiseLike<unknown>",
      description:
        "按下时执行。返回 Promise 时显示 working；reject 显示 failureLabel 并保持原状态。",
    },
    {
      name: "failureLabel",
      type: "string",
      defaultValue: '"Try again"',
      description: "失败后 1.8 秒内显示的标签。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "高度与内边距。",
    },
    {
      name: "...props",
      type: "ButtonHTMLAttributes",
      description: "其余属性透传给按钮，children、onClick、onChange 与 value 除外。",
    },
  ],
  "icon-morph": [
    {
      name: "name",
      type: '"menu" | "play" | "plus" | "copy" | "theme" | "chevron" | "bell" | "heart"',
      description: "选择要渲染的双状态图标。",
    },
    {
      name: "state",
      type: "boolean",
      defaultValue: "false",
      description:
        "第二个状态：菜单到关闭、播放到暂停、加号或复制到勾、太阳到月亮、箭头转向、铃铛开启、爱心点亮。",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "24",
      description: "渲染尺寸（px）。",
    },
    {
      name: "strokeWidth",
      type: "number",
      defaultValue: "1.75",
      description: "24 单位网格上的描边宽度。",
    },
    {
      name: "...props",
      type: "SVGProps<SVGSVGElement>",
      description: "其余属性透传给 svg。",
    },
  ],
  "swipe-actions": [
    {
      name: "SwipeActions label",
      type: "string",
      description: "必填，列表的可访问名称。",
    },
    {
      name: "SwipeActions children",
      type: "ReactNode",
      description:
        "必填，直接子元素是 SwipeActionsRow，按条目 id 设 key；移除一项时高度收拢。",
    },
    {
      name: "SwipeActions className",
      type: "string",
      description: "追加在外层表面上的类名。",
    },
    {
      name: "SwipeActionsRow label",
      type: "string",
      description: "必填，这一行「更多操作」按钮的名称，通常用条目标题。",
    },
    {
      name: "SwipeActionsRow leading",
      type: "SwipeAction[]",
      defaultValue: "[]",
      description: "左侧操作，右滑露出；整行滑动时第一个提交。",
    },
    {
      name: "SwipeActionsRow trailing",
      type: "SwipeAction[]",
      defaultValue: "[]",
      description: "右侧操作，左滑露出；整行滑动时最后一个提交。",
    },
    {
      name: "SwipeActionsRow fullSwipe",
      type: "boolean",
      defaultValue: "true",
      description: "允许长滑或快滑直接提交最外侧的操作。",
    },
    {
      name: "SwipeActionsRow children",
      type: "ReactNode",
      description: "必填，行内容，高度不小于 64。",
    },
    {
      name: "SwipeActionsRow className",
      type: "string",
      description: "追加在这一行上的类名。",
    },
    {
      name: "SwipeAction label / icon / onSelect",
      type: "string / ReactNode / () => void",
      description:
        "必填。露出操作与菜单共用同一份动作；移除条目就在 onSelect 里做，不要另建菜单。",
    },
    {
      name: "SwipeAction tone",
      type: '"neutral" | "accent" | "danger"',
      defaultValue: '"neutral"',
      description: "露出操作的填充。危险动作配一个说明结果的标签。",
    },
    {
      name: "SwipeAction keepRow",
      type: "boolean",
      description:
        "操作后弹回原位而不是滑走，用于「标记未读」这类不删除条目的动作。",
    },
  ],
  reactions: [
    {
      name: "options",
      type: "ReactionOption[]",
      description:
        "必填，面板提供的全部回应，例如 { id, label, icon }。icon 传 Lucide 组件而不是元素。",
    },
    {
      name: "value",
      type: "Reaction[]",
      description:
        "受控值，胶囊顺序与它一致；计数归零的回应会离开回应条。",
    },
    {
      name: "defaultValue",
      type: "Reaction[]",
      defaultValue: "[]",
      description: "非受控初值。",
    },
    {
      name: "onValueChange",
      type: "(next: Reaction[], change: { id: string; reacted: boolean }) => void",
      description: "返回下一份回应列表，以及产生这次变化的那一项。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Reactions"',
      description: "回应条的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "dropdown-menu": [
    {
      name: "label",
      type: "string",
      description:
        "必填，触发器文字，同时作为可访问名称。标签变化时逐字形变，触发器宽度随之弹到新宽度。",
    },
    {
      name: "items",
      type: "DropdownItem[]",
      description:
        "必填，按顺序排列的菜单项：{ label, onSelect?, disabled?, icon?, destructive?, separatorBefore? }。label 同时作为 key，保持唯一。",
    },
    {
      name: "icon",
      type: "ReactNode",
      description: "触发器左侧的图标，对读屏器隐藏。",
    },
  ],
  "context-menu": [
    {
      name: "children",
      type: "ReactNode",
      description: "必填，被包裹的目标内容；目标本身会成为一个 Tab 停点。",
    },
    {
      name: "items",
      type: "ContextMenuItem[]",
      description:
        "必填，菜单项：{ id, label, icon?, onSelect?, disabled?, destructive?, checked? }。没有图标且 checked 为 true 时显示勾。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Context menu"',
      description: "目标与菜单共用的可访问名称，例如「文件操作」。",
    },
  ],
  "user-menu": [
    {
      name: "user",
      type: "UserMenuUser",
      description:
        "必填，{ name, email, plan?, avatarSrc?, avatarSrcSet? }。没有头像时回退到首字母；plan 显示为小号强调标记。",
    },
    {
      name: "items",
      type: "UserMenuItem[]",
      defaultValue: "[]",
      description:
        "账户入口：{ label, icon?, keys?, onSelect? }，保持三到四项。keys 显示快捷键提示。",
    },
    {
      name: "showName",
      type: "boolean",
      defaultValue: "false",
      description: "640px 以上在头像旁显示姓名与箭头；手机上只显示头像。",
    },
    {
      name: "theme / defaultTheme",
      type: '"light" | "dark" | "system"',
      defaultValue: '"system"',
      description: "受控或非受控的主题偏好。",
    },
    {
      name: "onThemeChange",
      type: "(theme: ThemePreference) => void",
      description:
        "只报告选择，应用到页面由业务决定；菜单保持打开。",
    },
    {
      name: "showTheme",
      type: "boolean",
      defaultValue: "true",
      description: "显示浅色、深色与跟随系统三选一的内联开关。",
    },
    {
      name: "status / defaultStatus",
      type: '"available" | "busy" | "away"',
      defaultValue: '"available"',
      description:
        "在线状态。传入 status 或 onStatusChange 时显示状态点与内联状态开关。",
    },
    {
      name: "onStatusChange",
      type: "(status: UserStatus) => void",
      description: "选择状态时调用，菜单保持打开。",
    },
    {
      name: "onSignOut",
      type: "() => void | Promise<unknown>",
      description:
        "退出登录。返回 Promise 时菜单保持打开，条目显示转圈，settle 后关闭。",
    },
    {
      name: "signOutKeys",
      type: "string[]",
      description: "退出登录条目上的快捷键提示。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      defaultValue: "false",
      description: "受控或非受控的打开状态；初始打开时不会抢焦点。",
    },
    {
      name: "align",
      type: '"start" | "center" | "end"',
      defaultValue: '"end"',
      description: "桌面面板相对触发器的对齐方式。",
    },
    {
      name: "portal",
      type: "boolean",
      defaultValue: "true",
      description:
        "桌面面板渲染到 body。传 false 时留在触发器包裹层内，适合受限预览；移动端抽屉始终使用 body。",
    },
    {
      name: "ref",
      type: "Ref<HTMLButtonElement>",
      description: "转发到触发器按钮，用于关闭后把焦点交还。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在触发器上的类名。",
    },
    {
      name: "PresenceDot status",
      type: '"available" | "busy" | "away" | "offline"',
      description:
        "独立导出的状态点，可用于其他位置的头像。每个状态同时有形状与颜色。",
    },
  ],
  input: [
    {
      name: "label",
      type: "string",
      description: "必填，可见标签，通过 htmlFor 与输入框关联。",
    },
    {
      name: "description",
      type: "string",
      description:
        "字段下方的说明，通过 aria-describedby 关联；文案里的数字会按增减方向滚动。",
    },
    {
      name: "error",
      type: "string",
      description:
        "错误文案，设置 aria-invalid 并以 role=\"alert\" 的行展示；为空时不占高度。",
    },
    {
      name: "...props",
      type: "InputHTMLAttributes<HTMLInputElement>",
      description:
        "其余属性透传给原生 input，包括 ref、type、value、onChange、placeholder 与 disabled。",
    },
  ],
  "form-field": [
    {
      name: "label",
      type: "ReactNode",
      description:
        "必填，可见标签，通过 htmlFor 指向控件；子元素自带 id 时以该 id 为准。",
    },
    {
      name: "children",
      type: "ReactElement | ((control: FormFieldControlProps) => ReactNode)",
      description:
        "单个控件元素，可以是原生 input、textarea、select 或库内 Select；也可以传渲染函数，把组件给出的 id 与 aria 属性展开到自定义控件上。",
    },
    {
      name: "hint",
      type: "ReactNode",
      description:
        "控件下方的辅助说明，与 error、success 共用同一行，出现消息时就地替换。",
    },
    {
      name: "error",
      type: "ReactNode",
      description:
        "校验文案，任何真值都会设置 aria-invalid 并把控件边框转为危险色；清除后 success 或 hint 回到该行。",
    },
    {
      name: "success",
      type: "ReactNode",
      description:
        "正向确认，例如“用户名可用”；存在 error 时忽略，error 清除后再显示。",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description:
        "给控件设置 aria-required，并在标签右侧显示 Required 标记；标记对读屏器隐藏，不加原生 required 以避免浏览器气泡。",
    },
    {
      name: "optional",
      type: "boolean",
      defaultValue: "false",
      description:
        "改为在标签右侧显示 Optional 标记，标记会被读作标签的一部分；与 required 同时传入时 required 优先。",
    },
    {
      name: "maxLength",
      type: "number",
      description:
        "显示“当前/上限”字数；上限是软性的，超出不清空输入，而是把计数与控件标记为超限。",
    },
    {
      name: "count",
      type: "number",
      description:
        "无法从控件读取长度时提供的当前字数；默认由组件从冒泡的输入事件或子元素的 value 自行统计。",
    },
    {
      name: "id",
      type: "string",
      description: "控件 id，省略时自动生成；子元素自带 id 时以子元素的为准。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用控件，并把标签转为弱化色。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLDivElement>",
      description: "其余属性透传到外层 div，包括 className 与 style。",
    },
  ],
  textarea: [
    {
      name: "label",
      type: "string",
      description: "必填，可见标签，通过 htmlFor 与多行输入框关联。",
    },
    {
      name: "description",
      type: "string",
      description:
        "字段下方的说明，通过 aria-describedby 关联，适合放实时字数；其中的数字会滚动更新。",
    },
    {
      name: "error",
      type: "string",
      description:
        "错误文案，设置 aria-invalid 并以 role=\"alert\" 的行展示。",
    },
    {
      name: "...props",
      type: "TextareaHTMLAttributes<HTMLTextAreaElement>",
      description:
        "其余属性透传给原生 textarea，包括 ref、rows、value、onChange 与 maxLength。",
    },
  ],
  "password-field": [
    {
      name: "label",
      type: "string",
      description: "必填，可见标签，通过 htmlFor 与输入框关联。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "messages",
      type: "Partial<{ showPassword: string; hidePassword: string }>",
      defaultValue: '{ showPassword: "Show password", hidePassword: "Hide password" }',
      description:
        "显示与隐藏切换按钮的名称，用于翻译或改写；只传需要覆盖的字段。",
    },
    {
      name: "...props",
      type: 'Omit<InputHTMLAttributes<HTMLInputElement>, "type">',
      description:
        "其余属性透传给输入框，包括 ref、value、onChange、name 与 autoComplete。密码框的 type 由组件自己维护。",
    },
  ],
  "password-strength": [
    {
      name: "label",
      type: "string",
      description: "必填，可见标签，通过 htmlFor 与输入框关联。",
    },
    {
      name: "value / defaultValue",
      type: "string",
      description: "受控值或非受控初值，默认空字符串。",
    },
    {
      name: "onValueChange",
      type: "(value: string, strength: PasswordStrengthResult) => void",
      description:
        "每次变化时调用，同时给出 { level, label, met } 评分，可用 level 控制提交按钮是否可用。",
    },
    {
      name: "rules",
      type: "PasswordRule[]",
      defaultValue: "defaultPasswordRules",
      description:
        "规则清单：{ id, label, test, remaining? }。强度是已满足规则在四段上的比例。",
    },
    {
      name: "error",
      type: "string",
      description:
        "错误文案，设置 aria-invalid，并在每次出现新错误时让字段抖动一次。",
    },
    {
      name: "revealed / onRevealedChange",
      type: "boolean / (revealed: boolean) => void",
      description: "受控的显示状态与变更回调。",
    },
    {
      name: "messages",
      type: "PasswordStrengthMessagesInput",
      defaultValue: "defaultPasswordStrengthMessages",
      description:
        "全部内置文案：levels 的五个强度词、showPassword、meterLabel、noPassword、rulesLabel、ruleMet、ruleNotMet、remainingPrefix / remainingSuffix 与 summary。只传需要修改的部分。",
    },
    {
      name: "shortLength",
      type: "number",
      defaultValue: "8",
      description: "少于此长度时强度计停在第一段并显示“太短”。",
    },
    {
      name: "countCharacters",
      type: "(password: string) => number",
      defaultValue: "countCodePoints",
      description:
        "shortLength 的计数方式，默认按码点计数，让一个 emoji 只算一个字符。",
    },
    {
      name: "...props",
      type: 'Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "children">',
      description:
        "其余属性透传给输入框，包括 ref、name、autoComplete 与 disabled。",
    },
    {
      name: "具名导出",
      type: "estimateStrength / defaultPasswordRules / createPasswordRules",
      description:
        "另提供在服务端或表单外复用的评分函数、默认规则与自定义长度规则的工厂函数。",
    },
  ],
  "search-field": [
    {
      name: "label",
      type: "string",
      description: "必填，可见标签，通过 htmlFor 与搜索框关联。",
    },
    {
      name: "value",
      type: "string",
      description: "必填，当前搜索词。组件始终受控。",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description:
        "每次输入与清空时调用；清空会传入空字符串并把焦点交还输入框。",
    },
    {
      name: "...props",
      type: 'Omit<InputHTMLAttributes<HTMLInputElement>, "type">',
      description:
        "其余属性透传给输入框，包括 ref、placeholder、name 与 disabled。",
    },
  ],
  "expanding-search": [
    {
      name: "label",
      type: "string",
      description:
        "必填，同时命名图标按钮、输入框与结果列表，例如“搜索项目与文档”。",
    },
    {
      name: "items",
      type: "ExpandingSearchItem[]",
      description:
        "必填，可搜索条目：{ id, title, meta?, group?, icon?, keywords? }。按标题与关键词在本地过滤。",
    },
    {
      name: "suggestions",
      type: "ExpandingSearchItem[]",
      defaultValue: "[]",
      description: "尚未输入时展示的建议，例如最近访问。",
    },
    {
      name: "suggestionsLabel",
      type: "string",
      defaultValue: '"Recent"',
      description: "建议分组的标题。",
    },
    {
      name: "placeholder",
      type: "string",
      description: "输入框占位文案，默认使用 label。",
    },
    {
      name: "onSelect",
      type: "(item: ExpandingSearchItem) => void",
      description: "选中结果时调用，随后搜索框收回图标。",
    },
    {
      name: "onExpandedChange",
      type: "(expanded: boolean) => void",
      description: "展开与收回时调用。",
    },
    {
      name: "expandedWidth",
      type: "number",
      defaultValue: "360",
      description: "展开后的最大宽度，不会超过容器。",
    },
    {
      name: "maxResults",
      type: "number",
      defaultValue: "6",
      description: "最多展示的结果数量。",
    },
    {
      name: "anchor",
      type: '"start" | "center" | "end"',
      defaultValue: '"end"',
      description:
        "图标停靠的位置，输入框向另一侧生长；居中时两侧同时展开。",
    },
    {
      name: "emptyHint",
      type: "string",
      defaultValue: '"Try a shorter word or check the spelling."',
      description: "无结果时的提示文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "inline-edit": [
    {
      name: "value",
      type: "string",
      description: "必填，已保存的值；非编辑状态下外部传入的新值会替换当前文本。",
    },
    {
      name: "onSave",
      type: "(next: string) => void | Promise<unknown>",
      description:
        "必填，保存新值。返回 Promise 时展示保存中，reject 时回滚并允许重试。",
    },
    {
      name: "label",
      type: "string",
      description: "必填，可访问名称，例如“项目名称”。",
    },
    {
      name: "validate",
      type: "(next: string) => string | null | undefined",
      description: "返回错误文案时阻止保存，并把错误挂在字段上。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '""',
      description: "值为空时显示的占位文案。",
    },
    {
      name: "multiline",
      type: "boolean",
      defaultValue: "false",
      description:
        "换行并随内容增高；Enter 仍然保存，Shift+Enter 插入换行。",
    },
    {
      name: "variant",
      type: '"title" | "body"',
      defaultValue: '"title"',
      description: "字号风格：title 用于名称与标题，body 用于描述。",
    },
    {
      name: "as",
      type: '"span" | "p" | "h1" | "h2" | "h3"',
      defaultValue: '"span"',
      description: "承载文本的元素，让标题在页面结构里仍然是标题。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "number-field": [
    {
      name: "label",
      type: "string",
      description: "必填，可见标签，同时作为两个步进按钮的可访问名称。",
    },
    {
      name: "value",
      type: "number",
      description: "受控值。",
    },
    {
      name: "defaultValue",
      type: "number",
      defaultValue: "0",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      type: "(value: number) => void",
      description: "每次提交步进、拖动或合法输入时调用。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "下界。设为负数后输入框接受负号。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "Number.MAX_SAFE_INTEGER",
      description: "上界。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "步进值，其精度同时决定默认小数位。",
    },
    {
      name: "largeStep",
      type: "number",
      defaultValue: "step * 10",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的说明文案。",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "禁用输入与步进按钮。",
    },
    {
      name: "id",
      type: "string",
      description: "输入框 id，省略时自动生成。",
    },
    {
      name: "prefix",
      type: "string | ((value: number) => string)",
      description: "数字前的文案，例如货币符号。",
    },
    {
      name: "suffix",
      type: "string | ((value: number) => string)",
      description: "数字后的文案，函数形式可按值变化，例如单复数单位。",
    },
    {
      name: "scrub",
      type: "boolean",
      defaultValue: "false",
      description: "横向拖动标签连续调整数值。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "格式化区域，默认固定，保证服务端与客户端渲染一致。",
    },
    {
      name: "formatOptions",
      type: "{ minimumFractionDigits?: number; maximumFractionDigits?: number; useGrouping?: boolean }",
      description: "小数位与千分位设置，默认跟随 step 的精度。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "控件高度、字号与默认宽度。",
    },
    {
      name: "limitHint",
      type: 'boolean | ((edge: "min" | "max", limit: number) => string)',
      defaultValue: "true",
      description:
        "触及上下限时在标签旁给出提示；false 关闭，函数形式可自定义文案。",
    },
  ],
  "money-input": [
    {
      name: "label",
      type: "string",
      description: "必填，字段标签。",
    },
    {
      name: "hideLabel",
      type: "boolean",
      defaultValue: "false",
      description: "标签只保留给读屏器。",
    },
    {
      name: "value",
      type: "number | null",
      description: "受控金额，以最小货币单位计（USD 为分、JPY 为元）；null 表示空。",
    },
    {
      name: "defaultValue",
      type: "number | null",
      defaultValue: "null",
      description: "非受控时的初始金额。",
    },
    {
      name: "onValueChange",
      type: "(value: number | null, details: MoneyInputDetails) => void",
      description: "返回最小单位金额，并附带当前币种、主要单位与格式化文本。",
    },
    {
      name: "currency",
      type: "string",
      description: "受控的 ISO 4217 币种代码，例如 USD。",
    },
    {
      name: "defaultCurrency",
      type: "string",
      defaultValue: '"USD"',
      description: "非受控时的初始币种。",
    },
    {
      name: "onCurrencyChange",
      type: "(currency: string) => void",
      description: "切换币种时调用，金额按主要单位换算后保留。",
    },
    {
      name: "currencies",
      type: "string[]",
      defaultValue:
        '["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "INR"]',
      description: "币种菜单里的代码。只传一个代码时不显示菜单。",
    },
    {
      name: "min",
      type: "number",
      description: "最小金额，以最小货币单位计，失焦时校验。",
    },
    {
      name: "max",
      type: "number",
      description: "最大金额，超出时输入被拒绝并给出轻微提示。",
    },
    {
      name: "quickAdd",
      type: "number[]",
      defaultValue: "[10, 50, 100]",
      description: "以主要单位为单位的快捷加数按钮。传空数组隐藏。",
    },
    {
      name: "step",
      type: "number",
      description:
        "方向键每次移动的最小单位数，默认一个主要单位，Shift 时十倍。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "格式化区域，默认固定，保证服务端与客户端渲染一致。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的说明文案。",
    },
    {
      name: "error",
      type: "string",
      description: "替换内置的范围提示。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用输入、币种菜单与快捷加数。",
    },
    {
      name: "name",
      type: "string",
      description: "为原生表单追加一个携带最小单位金额的隐藏输入。",
    },
    {
      name: "id",
      type: "string",
      description: "输入框 id，省略时自动生成。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "onBlur",
      type: "(event: FocusEvent<HTMLInputElement>) => void",
      description: "输入框失焦时调用，此时小数位已归位。",
    },
  ],
  "phone-input": [
    {
      name: "label",
      type: "string",
      description: "必填，字段标签。",
    },
    {
      name: "hideLabel",
      type: "boolean",
      defaultValue: "false",
      description: "标签只保留给读屏器。",
    },
    {
      name: "value",
      type: "string",
      description: "受控号码，E.164 形式；空字符串清空字段。",
    },
    {
      name: "defaultValue",
      type: "string",
      description: "非受控时的初始号码。",
    },
    {
      name: "onValueChange",
      type: "(value: string, details: PhoneInputDetails) => void",
      description:
        "每次编辑返回 E.164 号码（没有数字时为空）与国家、格式化文本、状态与是否有效。",
    },
    {
      name: "country",
      type: "string",
      description: "受控的国家 ISO 代码。",
    },
    {
      name: "defaultCountry",
      type: "string",
      defaultValue: '"US"',
      description: "在选择国家或输入国际号码之前使用的 ISO 代码。",
    },
    {
      name: "onCountryChange",
      type: "(iso: string) => void",
      description: "国家变化时调用，粘贴国际号码导致的切换也会触发。",
    },
    {
      name: "countries",
      type: "string[]",
      description: "把选择器限制在这些 ISO 代码内。",
    },
    {
      name: "preferredCountries",
      type: "string[]",
      defaultValue: '["US", "CA", "GB"]',
      description: "在选择器顶部「建议」分组中优先出现的国家。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的说明文案。",
    },
    {
      name: "error",
      type: "string",
      description: "替换内置的校验提示。",
    },
    {
      name: "validate",
      type: "boolean",
      defaultValue: "true",
      description: "失焦后号码长度不符时给出提示。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用号码输入与国家选择。",
    },
    {
      name: "required",
      type: "boolean",
      description: "把号码输入标记为必填。",
    },
    {
      name: "name",
      type: "string",
      description: "为原生表单追加一个携带 E.164 号码的隐藏输入。",
    },
    {
      name: "id",
      type: "string",
      description: "号码输入框 id，省略时自动生成。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "onBlur",
      type: "(event: FocusEvent<HTMLInputElement>) => void",
      description: "号码输入框失焦时调用。",
    },
  ],
  "scrub-input": [
    {
      name: "label",
      type: "ReactNode",
      description:
        "必填，文本或 16px 图标，同时是拖动手柄；图标标签需要 aria-label。",
    },
    {
      name: "value",
      type: "number",
      description: "受控值。",
    },
    {
      name: "defaultValue",
      type: "number",
      defaultValue: "0",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      type: "(value: number, details: ScrubInputChangeDetails) => void",
      description: "每次变化都调用，包含拖动过程中的每一步。",
    },
    {
      name: "onValueCommit",
      type: "(value: number, details: ScrubInputChangeDetails) => void",
      description: "变化落定时调用一次：拖动结束、回车或失焦提交、按键步进。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "-Infinity",
      description: "下界。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "Infinity",
      description: "上界。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "方向键与拖动的单步距离。",
    },
    {
      name: "fineStep",
      type: "number",
      defaultValue: "step / 10",
      description: "按住 Alt 时的步长。",
    },
    {
      name: "coarseStep",
      type: "number",
      defaultValue: "step * 10",
      description: "按住 Shift 时的步长，并对齐到粗调网格。",
    },
    {
      name: "precision",
      type: "number",
      description: "保留的小数位，默认取 step 或 fineStep 的精度。",
    },
    {
      name: "pixelsPerStep",
      type: "number",
      defaultValue: "2",
      description: "拖动多少像素算一步。",
    },
    {
      name: "wrap",
      type: "boolean",
      defaultValue: "false",
      description: "到上界后回到下界，适合旋转角度；需要同时设置上下界。",
    },
    {
      name: "unit",
      type: "string",
      description: "数字后的单位；配合多个 units 时变成可点击切换的按钮。",
    },
    {
      name: "defaultUnit",
      type: "string",
      description: "非受控时的初始单位，默认取 unit 或 units 的第一项。",
    },
    {
      name: "units",
      type: "readonly string[]",
      description: "输入值允许携带的单位，例如 px、%；默认只有当前单位。",
    },
    {
      name: "onUnitChange",
      type: "(unit: string) => void",
      description: "输入单位或点击单位按钮切换时调用。",
    },
    {
      name: "resetValue",
      type: "number",
      description: "双击标签回到这个值。",
    },
    {
      name: "track",
      type: "boolean",
      defaultValue: "设置上下界时开启",
      description: "用一条安静的填充显示当前值在区间中的位置。",
    },
    {
      name: "size",
      type: '"sm" | "md"',
      defaultValue: '"md"',
      description: "字段高度。",
    },
    {
      name: "pointerLock",
      type: "boolean",
      defaultValue: "true",
      description: "浏览器允许时在拖动期间锁定指针。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "...props",
      type: "InputHTMLAttributes",
      description:
        "其余属性透传给输入框，value、type、size、min、max、step 等除外。",
    },
  ],
  "tag-input": [
    {
      name: "label",
      type: "string",
      description: "必填，可见标签，与内部的文本输入关联。",
    },
    {
      name: "value",
      type: "string[]",
      description: "受控标签列表。",
    },
    {
      name: "defaultValue",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时的初始标签。",
    },
    {
      name: "onValueChange",
      type: "(value: string[]) => void",
      description: "每次增删后返回完整列表。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Add a tag"',
      description: "没有标签时的占位文案。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的说明文案。",
    },
    {
      name: "id",
      type: "string",
      description: "输入框 id，省略时自动生成。",
    },
  ],
  "mention-input": [
    {
      name: "value",
      type: "MentionValue",
      description: "受控值，包含纯文本与带偏移量的提及数组。",
    },
    {
      name: "defaultValue",
      type: "MentionValue",
      description: "非受控时的初始值，默认空文本且没有提及。",
    },
    {
      name: "onChange",
      type: "(value: MentionValue) => void",
      description: "每次编辑都返回新文本，以及随之移动或失效的提及。",
    },
    {
      name: "people",
      type: "MentionPerson[]",
      description: "在 @ 之后提供的人选，包含 id、name 与可选 role、avatar。",
    },
    {
      name: "channels",
      type: "MentionChannel[]",
      description: "在 # 之后提供的频道，包含 id、name 与可选描述、成员数。",
    },
    {
      name: "onMentionAdd",
      type: "(mention: Mention) => void",
      description: "选择某条建议并成为提及后调用。",
    },
    {
      name: "onSubmit",
      type: "(value: MentionValue) => void",
      description: "开启 submitOnEnter 且文本非空时，回车调用。",
    },
    {
      name: "submitOnEnter",
      type: "boolean",
      defaultValue: "false",
      description: "回车提交、Shift+回车换行；输入法组词期间的回车不会提交。",
    },
    {
      name: "placeholder",
      type: "string",
      description: "空字段的占位文案。",
    },
    {
      name: "minRows",
      type: "number",
      defaultValue: "1",
      description: "起始行数。",
    },
    {
      name: "maxRows",
      type: "number",
      defaultValue: "8",
      description: "增高到这个行数后开始滚动。",
    },
    {
      name: "placement",
      type: '"auto" | "top" | "bottom"',
      defaultValue: '"auto"',
      description: "建议面板的展开方向，auto 会在下方空间不足时翻到光标上方。",
    },
    {
      name: "maxSuggestions",
      type: "number",
      defaultValue: "6",
      description: "一次展示的建议数量，匹配度高的排在前面。",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "禁用输入并淡化字段。",
    },
    {
      name: "name",
      type: "string",
      description: "透传给 textarea；表单值只有纯文本，保留 id 用 serializeMentions。",
    },
    {
      name: "id",
      type: "string",
      description: "透传给 textarea，供外部标签关联。",
    },
    {
      name: "aria-label",
      type: "string",
      description: "没有可见标签时使用的可访问名称。",
    },
    {
      name: "aria-describedby",
      type: "string",
      description: "帮助或错误文案的 id。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "shortcut-recorder": [
    {
      name: "label",
      type: "string",
      description: "必填，字段标签。",
    },
    {
      name: "hideLabel",
      type: "boolean",
      defaultValue: "false",
      description: "标签只保留给读屏器。",
    },
    {
      name: "value",
      type: "string | null",
      description:
        "受控快捷键，例如 mod+shift+k；mod 在 Apple 平台读作 Command，其余平台读作 Ctrl。",
    },
    {
      name: "defaultValue",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始快捷键。",
    },
    {
      name: "onValueChange",
      type: "(value: string | null, details: { replaced?: ShortcutBinding }) => void",
      description: "返回新快捷键；选择「仍然使用」后，replaced 是它原先占用的绑定。",
    },
    {
      name: "resetValue",
      type: "string | null",
      description: "重置按钮恢复的快捷键，默认为 defaultValue。",
    },
    {
      name: "bindings",
      type: "ShortcutBinding[]",
      defaultValue: "[]",
      description: "已被占用的快捷键，录制到它时会先征求确认。",
    },
    {
      name: "warnReserved",
      type: "boolean",
      defaultValue: "true",
      description: "同时提示浏览器或系统保留的组合键。",
    },
    {
      name: "requireModifier",
      type: "boolean",
      defaultValue: "true",
      description: "要求组合中包含 ⌘、Ctrl 或 ⌥；功能键始终允许。",
    },
    {
      name: "platform",
      type: '"mac" | "other"',
      description: "覆盖自动识别的平台。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Record shortcut"',
      description: "还没有快捷键时显示的文案。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的说明文案。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止录制。",
    },
    {
      name: "id",
      type: "string",
      description: "录制按钮的 id。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "ShortcutList.groups",
      type: "ShortcutListGroup[]",
      description:
        "必填，速查表内容：{ label, items: { label, shortcut, keywords? }[] }。",
    },
    {
      name: "ShortcutList.label",
      type: "string",
      defaultValue: '"Keyboard shortcuts"',
      description: "列表的可访问名称。",
    },
    {
      name: "ShortcutList.searchable",
      type: "boolean",
      defaultValue: "true",
      description: "显示搜索框。",
    },
    {
      name: "ShortcutList.searchPlaceholder",
      type: "string",
      defaultValue: '"Search shortcuts"',
      description: "搜索框的占位文案，同时作为其可访问名称。",
    },
    {
      name: "ShortcutList.highlightPressed",
      type: "boolean",
      defaultValue: "true",
      description: "按住修饰键时点亮对应的键帽，并淡出用不到它的行。",
    },
    {
      name: "ShortcutList.className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "ShortcutKeys.shortcut",
      type: "string",
      description: "必填，例如 mod+k。",
    },
    {
      name: "ShortcutKeys.pressed",
      type: "ReadonlySet<string>",
      description: "来自 usePressedKeys 的按住键集合，匹配的键帽会点亮。",
    },
    {
      name: "ShortcutKeys.size",
      type: '"sm" | "md"',
      defaultValue: '"md"',
      description: "键帽尺寸。",
    },
    {
      name: "ShortcutKeys.platform",
      type: '"mac" | "other"',
      description: "覆盖自动识别的平台。",
    },
    {
      name: "ShortcutKeys.className",
      type: "string",
      description: "追加在外层节点上的类名。",
    },
    {
      name: "ShortcutKbd.children",
      type: "ReactNode",
      description: "必填，键帽上的文字。",
    },
    {
      name: "ShortcutKbd.pressed",
      type: "boolean",
      defaultValue: "false",
      description: "把键帽画成按下并点亮的状态。",
    },
    {
      name: "ShortcutKbd.size",
      type: '"sm" | "md"',
      defaultValue: '"md"',
      description: "键帽尺寸。",
    },
    {
      name: "ShortcutKbd...props",
      type: "HTMLAttributes",
      description: "其余属性透传给 kbd 元素。",
    },
  ],

  select: [
    {
      name: "label",
      type: "string",
      description: "触发器的可见标签，同时作为控件的可访问名称。",
    },
    {
      name: "options",
      type: "{ value: string; label: string; disabled?: boolean }[]",
      description: "按列表顺序排列的选项。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select an option"',
      description: "没有选中值时显示的文字。",
    },
    {
      name: "description",
      type: "string",
      description: "触发器下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "id",
      type: "string",
      description: "触发器 id，省略时自动生成。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在触发器上的类名。",
    },
    {
      name: "...props",
      type: "Omit<SelectPrimitive.SelectProps, \"children\">",
      description:
        "透传给下拉根节点，包括 value、defaultValue、onValueChange、open、onOpenChange、name、required 与 disabled；ref 指向触发器按钮。",
    },
  ],
  combobox: [
    {
      name: "label",
      type: "string",
      description: "可见标签，同时用作列表的名称。",
    },
    {
      name: "options",
      type: "ComboboxOption[]",
      description:
        "选项列表，每项为 { value, label, disabled?, keywords? }；keywords 也参与匹配。",
    },
    {
      name: "value",
      type: "string",
      description: "受控的选中值，空字符串表示未选中。",
    },
    {
      name: "defaultValue",
      type: "string",
      defaultValue: '""',
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "选中或清空时调用，清空传空字符串。",
    },
    {
      name: "description",
      type: "string",
      description: "输入框下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Search or select…"',
      description: "没有选中值时的占位文字；输入筛选期间占位仍是它。",
    },
    {
      name: "emptyMessage",
      type: "string",
      defaultValue: '"No matches found"',
      description: "筛选无结果时状态行的文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在控件外层容器上的类名。",
    },
    {
      name: "...props",
      type: 'Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "placeholder">',
      description:
        "透传给输入框，包括 ref、id、name、disabled 与 onFocus。",
    },
  ],
  "multi-select": [
    {
      name: "label",
      type: "string",
      description: "可见标签，同时用作列表的名称。",
    },
    {
      name: "options",
      type: "MultiSelectOption[]",
      description: "按列表顺序排列的选项，每项为 { value, label, disabled? }。",
    },
    {
      name: "value",
      type: "string[]",
      description: "受控的已选值。",
    },
    {
      name: "defaultValue",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时的初始选中值。",
    },
    {
      name: "onValueChange",
      type: "(value: string[]) => void",
      description: "选择变化时调用，传入完整的选中数组。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select options"',
      description: "没有选中项时的文字。",
    },
    {
      name: "description",
      type: "string",
      description: "触发器下方的说明文案。",
    },
    {
      name: "maxVisible",
      type: "number",
      defaultValue: "2",
      description: "触发器里最多显示几个 chip，其余收进 +N 计数。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用触发器并隐藏清空按钮。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "morph-select": [
    {
      name: "label",
      type: "string",
      description: "可见标签，同时是触发器与列表的可访问名称。",
    },
    {
      name: "hideLabel",
      type: "boolean",
      defaultValue: "false",
      description: "标签只留给读屏器，不显示在界面上。",
    },
    {
      name: "items",
      type: "MorphSelectItem[]",
      description:
        "按显示顺序排列的选项 { value, label, icon?, meta?, keywords?, disabled? }，或分组 { label, options }。",
    },
    {
      name: "value",
      type: "string | null",
      description: "受控的选中值。",
    },
    {
      name: "defaultValue",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始选中值。",
    },
    {
      name: "onValueChange",
      type: "(value: string, option: MorphSelectOption) => void",
      description: "选中时同时给出值与完整选项。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select"',
      description: "没有选中值时触发器显示的文字。",
    },
    {
      name: "searchable",
      type: 'boolean | "auto"',
      defaultValue: '"auto"',
      description:
        "展开时用搜索框替代触发器；auto 在选项超过八个时自动开启。",
    },
    {
      name: "searchPlaceholder",
      type: "string",
      description: "搜索框占位文字，默认先取当前选中标签，再退回「Search」。",
    },
    {
      name: "panelWidth",
      type: "number",
      defaultValue: "272",
      description: "展开面板的宽度，像素；不会窄于触发器。",
    },
    {
      name: "maxListHeight",
      type: "number",
      defaultValue: "296",
      description: "选项列表滚动前的高度上限，像素。",
    },
    {
      name: "align",
      type: '"start" | "end"',
      defaultValue: '"start"',
      description: "展开时保持不动的一侧。",
    },
    {
      name: "name",
      type: "string",
      description: "提供隐藏 input，用于原生表单提交。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用触发器。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "chip-group": [
    {
      name: "options",
      type: "{ value: string; label: string }[]",
      description: "按顺序排列的 chip 选项。",
    },
    {
      name: "value",
      type: "string[]",
      description: "受控的已选值。",
    },
    {
      name: "onValueChange",
      type: "(value: string[]) => void",
      description: "选择变化时调用，结果按选项顺序排列。",
    },
    {
      name: "label",
      type: "string",
      description: "分组的可访问名称，例如「主题」。",
    },
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "true",
      description: "允许同时选中多个；单选模式下仍可取消当前选中。",
    },
    {
      name: "maxVisible",
      type: "number",
      defaultValue: "Infinity",
      description: "折叠前显示的 chip 数量；已选中的 chip 始终保留在可见区。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在分组上的类名。",
    },
  ],
  switch: [
    {
      name: "label",
      type: "string",
      description: "显示在轨道右侧的文字，同时作为可访问名称。",
    },
    {
      name: "checked",
      type: "boolean",
      description: "受控的开关状态。",
    },
    {
      name: "defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description: "非受控时的初始状态。",
    },
    {
      name: "onCheckedChange",
      type: "(checked: boolean) => void",
      description: "状态变化时调用。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用开关，仍保留可读的当前状态。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在按钮上的类名。",
    },
  ],
  checkbox: [
    {
      name: "label",
      type: "string",
      description: "方框右侧的标签，点击标签等同于点击方框。",
    },
    {
      name: "description",
      type: "string",
      description: "标签下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "checked",
      type: 'boolean | "indeterminate"',
      description: "受控状态，支持半选。",
    },
    {
      name: "defaultChecked",
      type: 'boolean | "indeterminate"',
      defaultValue: "false",
      description: "非受控时的初始状态。",
    },
    {
      name: "onCheckedChange",
      type: '(checked: boolean | "indeterminate") => void',
      description: "状态变化时调用。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用勾选，标签与说明仍然可读。",
    },
  ],
  "radio-group": [
    {
      name: "label",
      type: "string",
      description: "分组名称，渲染为 fieldset 的 legend。",
    },
    {
      name: "options",
      type: "{ value: string; label: string; description?: string }[]",
      description: "按顺序排列的可见选项，说明显示在标签下方。",
    },
    {
      name: "value",
      type: "string",
      description: "受控的选中值。",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "选择变化时调用。",
    },
    {
      name: "name",
      type: "string",
      description: "表单字段名，默认使用组件实例的 id。",
    },
  ],
  "radio-cards": [
    {
      name: "options",
      type: "RadioCardOption[]",
      description:
        "选项卡片 { value, label, description?, meta?, icon?, disabled?, disabledReason? }。",
    },
    {
      name: "value",
      type: "string | null",
      description: "受控的选中值。",
    },
    {
      name: "defaultValue",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始选中值。",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "选择变化时调用。",
    },
    {
      name: "layout",
      type: '"grid" | "list"',
      defaultValue: '"grid"',
      description: "网格排列或整行列表。",
    },
    {
      name: "minColumnWidth",
      type: "number",
      defaultValue: "180",
      description: "网格列的最小宽度，低于它就减少一列。",
    },
    {
      name: "name",
      type: "string",
      description: "表单字段名，写入隐藏 input。",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description: "标记隐藏 input 为必填。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整组卡片。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "segmented-control": [
    {
      name: "options",
      type: "Segment[]",
      description: "分段 { value, label, accessory? }，accessory 显示在标签之后。",
    },
    {
      name: "value",
      type: "string",
      description: "受控的选中值。",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "选择变化时调用。",
    },
    {
      name: "label",
      type: "string",
      description: "分组的可访问名称。",
    },
    {
      name: "onOptionIntent",
      type: "(value: string) => void",
      description: "指针或焦点到达某个分段时调用，可在选中前预加载内容。",
    },
    {
      name: "fullWidth",
      type: "boolean",
      defaultValue: "false",
      description: "填满容器宽度并等分给每个分段。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  rating: [
    {
      name: "label",
      type: "string",
      description: "评分项的名称，同时用于星级的可访问描述。",
    },
    {
      name: "value",
      type: "number",
      description: "受控的评分值。",
    },
    {
      name: "defaultValue",
      type: "number",
      defaultValue: "0",
      description: "非受控时的初始值。",
    },
    {
      name: "onChange",
      type: "(value: number) => void",
      description: "提交评分时调用，0 表示已清除。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "5",
      description: "星星数量。",
    },
    {
      name: "readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "只读展示，不接收指针与键盘输入。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用评分。",
    },
    {
      name: "description",
      type: "string",
      description: "星星下方的说明文字。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "星星尺寸。",
    },
    {
      name: "allowHalf",
      type: "boolean",
      defaultValue: "false",
      description: "允许半星，指针与方向键都按半星移动。",
    },
    {
      name: "allowClear",
      type: "boolean",
      defaultValue: "true",
      description: "再次点击当前值或按 Backspace、Delete 清除评分。",
    },
    {
      name: "showValue",
      type: "boolean",
      defaultValue: "true",
      description: "在星星旁显示当前值的文字说明。",
    },
    {
      name: "valueLabels",
      type: "readonly string[]",
      description: "每个整星对应的词，默认从 Poor 到 Excellent。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"Not rated"',
      description: "没有评分时显示在星星旁的文字。",
    },
    {
      name: "name",
      type: "string",
      description: "表单字段名，写入隐藏 input。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "toggle-group": [
    {
      name: "type",
      type: '"single" | "multiple"',
      defaultValue: '"single"',
      description: "单选时按压态独占，多选时各项独立开关。",
    },
    {
      name: "value",
      type: "string | null | readonly string[]",
      description: "受控的按下列表，单选时是字符串。",
    },
    {
      name: "defaultValue",
      type: "string | null | readonly string[]",
      description: "非受控时的初始按下列表。",
    },
    {
      name: "onValueChange",
      type: "(value: string | string[]) => void",
      description: "按下状态变化时调用，类型跟随 type。",
    },
    {
      name: "label",
      type: "string",
      description: "分组的可访问名称。",
    },
    {
      name: "size",
      type: '"sm" | "md"',
      defaultValue: '"md"',
      description: "选项高度。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整组开关。",
    },
    {
      name: "ToggleGroupItem",
      type: "ToggleGroupItemProps",
      description:
        "单个开关：value、label、children 与 disabled。只显示图标时必须提供 label。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "billing-toggle": [
    {
      name: "value",
      type: "string",
      description: "受控的计费周期。",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "周期变化时调用。",
    },
    {
      name: "options",
      type: "BillingToggleOption[]",
      description:
        "周期选项 { value, label, badge?, activeBadge? }，默认按月与按年。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Billing period"',
      description: "分组的可访问名称。",
    },
    {
      name: "size",
      type: '"md" | "lg"',
      defaultValue: '"md"',
      description: "轨道高度。",
    },
    {
      name: "BillingPrice",
      type: "BillingPriceProps",
      description:
        "价格展示：amount、currency、period、was 与 decimals，切换周期时数字滚动到新金额。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  slider: [
    {
      name: "label",
      type: "string",
      description: "可见标签，同时作为滑钮与区间的可访问名称。",
    },
    {
      name: "value",
      type: "number | [number, number]",
      description: "受控值。传数组即为双滑钮区间，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      type: "number | [number, number]",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      type: "(value: number | [number, number]) => void",
      description: "拖动或按键改变数值时调用，每一步都会触发。",
    },
    {
      name: "onValueCommit",
      type: "(value: number | [number, number]) => void",
      description: "松手或按键结束后调用一次，适合放置请求等重活。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "最小值。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "最大值。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "步长。小数步长会自动保留对应位数。",
    },
    {
      name: "largeStep",
      type: "number",
      description: "PageUp、PageDown 与 Shift 加方向键的步长，默认是十分之一量程。",
    },
    {
      name: "marks",
      type: "(number | SliderMark)[]",
      description:
        "轨道上的刻度；带 label 的刻度同时打印在下方，点击可跳到该值。",
    },
    {
      name: "minStepsBetweenThumbs",
      type: "number",
      defaultValue: "0",
      description: "双滑钮之间至少间隔多少个步长。",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: "格式化读数、气泡与读屏播报的数值。",
    },
    {
      name: "showValue",
      type: "boolean",
      defaultValue: "true",
      description: "在标签右侧显示数值；拖动与聚焦时气泡仍会出现。",
    },
    {
      name: "thumbLabels",
      type: "[string, string]",
      description: "区间两个滑钮的可访问名称，默认由 label 派生。",
    },
    {
      name: "start",
      type: "ReactNode",
      description: "轨道左侧的内容，例如音量图标或静音按钮。",
    },
    {
      name: "end",
      type: "ReactNode",
      description: "轨道右侧的内容。",
    },
    {
      name: "name",
      type: "string",
      description: "随表单提交时使用的字段名，每个滑钮一个隐藏 input。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个控件。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "elastic-slider": [
    {
      name: "label",
      type: "string",
      description: "可见标签，同时作为滑钮的可访问名称。",
    },
    {
      name: "value",
      type: "number",
      description: "受控值。",
    },
    {
      name: "defaultValue",
      type: "number",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      type: "(value: number) => void",
      description: "拖动或按键改变数值时调用。",
    },
    {
      name: "onValueCommit",
      type: "(value: number) => void",
      description: "松手或按键后调用一次。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "最小值。越界时轨道会被拉长，松手回弹。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "最大值。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "步长。",
    },
    {
      name: "largeStep",
      type: "number",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
    },
    {
      name: "marks",
      type: "(number | ElasticSliderMark)[]",
      description: "卡点：拖过时会吸附并短暂停留，带 label 的卡点打印在下方。",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: "格式化读数、气泡与读屏播报。",
    },
    {
      name: "showValue",
      type: "boolean",
      defaultValue: "true",
      description: "在标签右侧显示数值。",
    },
    {
      name: "startIcon",
      type: "ReactNode",
      description: "左端图标，被拉过左端时会随轨道一起外移。",
    },
    {
      name: "endIcon",
      type: "ReactNode",
      description: "右端图标。",
    },
    {
      name: "name",
      type: "string",
      description: "随表单提交的字段名。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个控件。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "range-histogram-slider": [
    {
      name: "label",
      type: "string",
      description: "可见标签，并作为两个滑钮名称的前缀。",
    },
    {
      name: "data",
      type: "number[]",
      description: "参与统计的原始数据，例如所有房源的价格。",
    },
    {
      name: "value",
      type: "[number, number]",
      description: "受控区间，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      type: "[number, number]",
      description: "非受控时的初始区间。",
    },
    {
      name: "onValueChange",
      type: "(value: [number, number]) => void",
      description: "拖动或按键改变区间时调用。",
    },
    {
      name: "onValueCommit",
      type: "(value: [number, number]) => void",
      description: "松手或按键后调用一次。",
    },
    {
      name: "min",
      type: "number",
      description: "区间下限，默认取数据中的最小值。",
    },
    {
      name: "max",
      type: "number",
      description: "区间上限，默认取数据中的最大值。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "步长。",
    },
    {
      name: "bins",
      type: "number",
      defaultValue: "32",
      description: "直方图的柱子数量。",
    },
    {
      name: "snapToBins",
      type: "boolean",
      defaultValue: "true",
      description: "松手时吸附到最近的柱体边缘，区间不会切在柱子中间。",
    },
    {
      name: "minStepsBetweenThumbs",
      type: "number",
      defaultValue: "1",
      description: "两个滑钮之间至少间隔多少个步长。",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: "格式化读数与读屏播报。",
    },
    {
      name: "thumbLabels",
      type: "[string, string]",
      description: "两个滑钮的可访问名称。",
    },
    {
      name: "name",
      type: "string",
      description: "随表单提交的字段名，每个滑钮一个隐藏 input。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个控件。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "ruler-slider": [
    {
      name: "label",
      type: "string",
      description: "可见标签，同时是控件的可访问名称。",
    },
    {
      name: "value",
      type: "number",
      description: "受控值。",
    },
    {
      name: "defaultValue",
      type: "number",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      type: "(value: number) => void",
      description: "拖动、甩动或按键改变数值时调用。",
    },
    {
      name: "onValueCommit",
      type: "(value: number) => void",
      description: "刻度尺停稳后调用一次。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "最小值。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "最大值。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "一个小刻度的值，刻度尺始终停在刻度上。",
    },
    {
      name: "largeStep",
      type: "number",
      description: "PageUp、PageDown 与 Shift 加方向键的步长，默认一个大刻度。",
    },
    {
      name: "majorEvery",
      type: "number",
      defaultValue: "10",
      description: "两个带标签的大刻度之间有几个小刻度。",
    },
    {
      name: "spacing",
      type: "number",
      defaultValue: "10",
      description: "小刻度之间的像素间距，越大越好控制。",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: "格式化读数、刻度标签与读屏播报。",
    },
    {
      name: "unit",
      type: "string",
      description: "读数后的单位，例如 cm，会一起被读屏播报。",
    },
    {
      name: "name",
      type: "string",
      description: "随表单提交的字段名。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个控件。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "window-range": [
    {
      name: "data",
      type: "readonly number[]",
      description: "窗口背后的序列，从 min 到 max 均匀铺开，传新数组即可换一条曲线。",
    },
    {
      name: "value",
      type: "[number, number]",
      description: "受控窗口 [开始, 结束]，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      type: "[number, number]",
      description: "非受控时的初始窗口，默认取最后四分之一。",
    },
    {
      name: "onValueChange",
      type: "(value: [number, number]) => void",
      description: "拖动、滑行或按键改变窗口时调用。",
    },
    {
      name: "onValueCommit",
      type: "(value: [number, number]) => void",
      description: "窗口停稳后调用一次，适合拉取报表数据。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "定义域起点。",
    },
    {
      name: "max",
      type: "number",
      description: "定义域终点，默认取最后一个数据下标。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "两端吸附的步长，从 min 算起。",
    },
    {
      name: "largeStep",
      type: "number",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
    },
    {
      name: "minSpan",
      type: "number",
      description: "窗口最窄宽度（结束减开始）。",
    },
    {
      name: "maxSpan",
      type: "number",
      description: "窗口最宽宽度。",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: "格式化起止读数与读屏播报，例如把日期下标格式化为 Aug 31。",
    },
    {
      name: "formatSpan",
      type: "((span: number) => string) | null",
      description: "格式化中间的跨度读数，传 null 隐藏。",
    },
    {
      name: "ticks",
      type: "{ value: number; label: string }[]",
      description: "图表下方的刻度标签，例如每月一号。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Date range"',
      description: "分组名称，并作为三个滑钮名称的前缀。",
    },
    {
      name: "live",
      type: "boolean",
      defaultValue: "false",
      description: "在最新数据点上显示呼吸圆点，表示数据仍在写入。",
    },
    {
      name: "accent",
      type: "string",
      description: "窗口边框的颜色；曲线与端点仍使用第一组序列色。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "112",
      description: "图表高度，取值 64 到 240。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个控件。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
  ],
  "lens-range": [
    {
      name: "label",
      type: "string",
      defaultValue: '"Range"',
      description: "刻度上方的可见标签，并作为分组与两个滑钮的名称。",
    },
    {
      name: "value",
      type: "[number, number]",
      description: "受控区间，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      type: "[number, number]",
      description: "非受控时的初始区间，默认取中间一半。",
    },
    {
      name: "onValueChange",
      type: "(value: [number, number]) => void",
      description: "拖动、按键或选择预设时调用。",
    },
    {
      name: "onValueCommit",
      type: "(value: [number, number]) => void",
      description: "松手、按键或选择预设后调用一次。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "最小值。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "最大值。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "吸附步长；预设值可以不在步长上，会被精确采用。",
    },
    {
      name: "largeStep",
      type: "number",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
    },
    {
      name: "minStepsBetweenThumbs",
      type: "number",
      defaultValue: "0",
      description: "两个滑钮之间至少间隔多少个步长。",
    },
    {
      name: "presets",
      type: "{ value: number; label: string }[]",
      description: "带磁吸卡点的参考值，刻度上显示为停止点，下方显示为可点击的标签。",
    },
    {
      name: "magnet",
      type: "number",
      defaultValue: "16",
      description: "预设的吸附半径，单位为像素；设为 0 关闭吸附。",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: "格式化气泡、预设名称与读屏播报。",
    },
    {
      name: "thumbLabels",
      type: "[string, string]",
      description: "两个滑钮的可访问名称。",
    },
    {
      name: "accent",
      type: "string",
      description: "区间内刻度与吸附中的停止点的颜色。",
    },
    {
      name: "name",
      type: "string",
      description: "随表单提交的字段名，最小值在前。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个控件。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
  ],
  calendar: [
    {
      name: "value",
      type: "Date",
      description: "当前选中的日期。",
    },
    {
      name: "onChange",
      type: "(date: Date) => void",
      description: "选择某一天时调用。",
    },
    {
      name: "month",
      type: "Date",
      description: "受控的可见月份。",
    },
    {
      name: "onMonthChange",
      type: "(month: Date) => void",
      description: "切换月份时返回新月份的第一天。",
    },
    {
      name: "minDate",
      type: "Date",
      description: "可选的最早日期。",
    },
    {
      name: "maxDate",
      type: "Date",
      description: "可选的最晚日期。",
    },
    {
      name: "disabledDates",
      type: "(date: Date) => boolean",
      description: "返回 true 即禁用该日期，例如周末。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "月份、星期与日期的本地化名称。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "showToday",
      type: "boolean",
      defaultValue: "false",
      description: "显示「今天」按钮，回到当月并在允许时选中今天。",
    },
  ],
  "date-picker": [
    {
      name: "label",
      type: "string",
      description: "可见标签，同时关联触发器。",
    },
    {
      name: "value",
      type: "Date",
      description: "当前选中的日期。",
    },
    {
      name: "onChange",
      type: "(date: Date | undefined) => void",
      description: "选择日期时调用；清空按钮返回 undefined。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的帮助文案。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select a date"',
      description: "没有值时显示的占位文本。",
    },
    {
      name: "minDate",
      type: "Date",
      description: "可选的最早日期。",
    },
    {
      name: "maxDate",
      type: "Date",
      description: "可选的最晚日期。",
    },
    {
      name: "disabledDates",
      type: "(date: Date) => boolean",
      description: "返回 true 即禁用该日期。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "日期格式与月历的本地化设置。",
    },
    {
      name: "format",
      type: "Intl.DateTimeFormatOptions",
      defaultValue: '{ month: "short", day: "numeric", year: "numeric" }',
      description: "触发器上日期的显示格式。",
    },
    {
      name: "showToday",
      type: "boolean",
      description: "在月历头部加入「今天」按钮。",
    },
    {
      name: "...props",
      type: 'Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onChange">',
      description: "其余属性透传给触发器，包括 id、disabled 与 className。",
    },
  ],
  "date-range-picker": [
    {
      name: "value",
      type: "DateRange | null",
      description: "受控区间，{ start, end } 为包含首尾的整天；null 表示未选。",
    },
    {
      name: "defaultValue",
      type: "DateRange | null",
      defaultValue: "null",
      description: "非受控时的初始区间。",
    },
    {
      name: "onChange",
      type: "(range: DateRange) => void",
      description: "点击应用时返回新区间。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Date range"',
      description: "触发器与面板的可访问名称。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select dates"',
      description: "没有选择时的触发器文案。",
    },
    {
      name: "presets",
      type: "DateRangePreset[]",
      defaultValue: "defaultDateRangePresets",
      description: "快捷项：{ label, range: (today) => DateRange }。",
    },
    {
      name: "minDate",
      type: "Date",
      description: "可选的最早日期。",
    },
    {
      name: "maxDate",
      type: "Date",
      description: "可选的最晚日期。",
    },
    {
      name: "weekStartsOn",
      type: "0 | 1",
      defaultValue: "0",
      description: "0 为周日，1 为周一。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "月份标题与日期标签的本地化设置。",
    },
    {
      name: "months",
      type: '"auto" | 1 | 2',
      defaultValue: '"auto"',
      description: "强制单月或双月；auto 在容器宽度足够时显示两个月。",
    },
    {
      name: "boundary",
      type: "() => HTMLElement | null",
      description: "面板需要停留其内的元素，默认使用视口。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "time-picker": [
    {
      name: "label",
      type: "string",
      description: "可见标签。",
    },
    {
      name: "value",
      type: "string",
      description: "受控时间，24 小时制的 \"HH:mm\"。",
    },
    {
      name: "defaultValue",
      type: "string",
      defaultValue: '"09:00"',
      description: "非受控时的初始时间。",
    },
    {
      name: "onChange",
      type: "(value: string) => void",
      description: "返回新的 \"HH:mm\" 值。",
    },
    {
      name: "description",
      type: "string",
      description: "字段下方的帮助文案。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select a time"',
      description: "没有值时显示的占位文本。",
    },
    {
      name: "minuteStep",
      type: "1 | 5 | 10 | 15 | 30",
      defaultValue: "15",
      description: "相邻选项之间的分钟间隔。",
    },
    {
      name: "format",
      type: '"12h" | "24h"',
      defaultValue: '"12h"',
      description: "显示格式；存储值始终是 24 小时制。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用触发器。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "color-picker": [
    {
      name: "value",
      type: "string",
      description: "受控颜色，支持 hex、rgb()、hsl() 与 oklch()。",
    },
    {
      name: "defaultValue",
      type: "string",
      defaultValue: '"#2F6BFF"',
      description: "非受控时的初始颜色。",
    },
    {
      name: "onValueChange",
      type: "(hex: string) => void",
      description: "以大写 hex 返回颜色，非不透明时附带两位 alpha。",
    },
    {
      name: "background",
      type: "string",
      defaultValue: '"#FFFFFF"',
      description: "对比度读数所依据的背景色。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Color"',
      description: "色块上的名称，例如「强调色」。",
    },
    {
      name: "swatches",
      type: "ColorSwatch[]",
      description: "受控的收藏色：{ id, color }。",
    },
    {
      name: "defaultSwatches",
      type: "ColorSwatch[]",
      description: "非受控时的初始收藏色，默认没有。",
    },
    {
      name: "onSwatchesChange",
      type: "(swatches: ColorSwatch[]) => void",
      description: "收藏色新增、重排或删除时调用。",
    },
    {
      name: "maxSwatches",
      type: "number",
      defaultValue: "7",
      description: "最多保存的颜色数量，超出时移除最早的一个。",
    },
    {
      name: "defaultFormat",
      type: '"hex" | "rgb" | "hsl" | "oklch"',
      defaultValue: '"hex"',
      description: "文本字段首先展示的格式。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "emoji-picker": [
    {
      name: "onSelect",
      type: "(selection: EmojiSelection, event: MouseEvent | KeyboardEvent) => void",
      description:
        "点击、Enter 或 Space 选择时调用；selection 含 emoji、base、name 与 skinTone，可用 event.shiftKey 保持弹层打开。",
    },
    {
      name: "skinTone",
      type: "0 | 1 | 2 | 3 | 4 | 5",
      description: "受控肤色：0 为默认黄色，1 到 5 由浅到深。",
    },
    {
      name: "defaultSkinTone",
      type: "0 | 1 | 2 | 3 | 4 | 5",
      description: "尚未存储任何选择时的肤色。",
    },
    {
      name: "onSkinToneChange",
      type: "(tone: SkinTone) => void",
      description: "在肤色菜单中选择时调用。",
    },
    {
      name: "storageKey",
      type: "string | null",
      defaultValue: '"arc-emoji-picker"',
      description: "最近使用与肤色的 localStorage 键；传 null 仅保留在内存中。",
    },
    {
      name: "recentLimit",
      type: "number",
      defaultValue: "27",
      description: "保留的最近使用表情数量。",
    },
    {
      name: "defaultRecent",
      type: "string[]",
      defaultValue: "18 个常用表情",
      description: "尚未选择过时显示在 Popular 下的默认项。",
    },
    {
      name: "columns",
      type: "number",
      description: "每行表情数量，默认按宽度铺满 36px 单元格且不少于 6 列。",
    },
    {
      name: "autoFocus",
      type: "boolean",
      defaultValue: "false",
      description: "挂载时聚焦搜索框。",
    },
    {
      name: "searchPlaceholder",
      type: "string",
      defaultValue: '"Search emoji"',
      description: "搜索框占位文本。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Emoji picker"',
      description: "选择器分组的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点上的类名，可通过 --emoji-picker-width / --emoji-picker-height 改变尺寸。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
  ],
  "rich-text-editor": [
    {
      name: "value",
      type: "string",
      description:
        "受控 HTML。只在与编辑器上一次输出的值不同时才重写内容，因此把 onChange 的 html 回填是安全的。",
    },
    {
      name: "defaultValue",
      type: "string",
      description: "非受控时的初始 HTML，载入时会先净化。",
    },
    {
      name: "defaultMarkdown",
      type: "string",
      description: "没有 HTML 初始值时使用的 Markdown 初始内容。",
    },
    {
      name: "onChange",
      type: "(value: RichTextValue) => void",
      description:
        "每次编辑后调用，返回干净的 html、markdown、纯文本与是否为空。",
    },
    {
      name: "onHistoryChange",
      type: "(state: { canUndo: boolean; canRedo: boolean }) => void",
      description: "上报自有撤销栈是否还能后退或前进，便于自建工具栏。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"开始输入"',
      description: "内容为空时显示的占位文本。",
    },
    {
      name: "blockHint",
      type: "string",
      defaultValue: '"输入 / 唤起插入菜单"',
      description: "光标所在空行上显示的提示。",
    },
    {
      name: "readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "关闭编辑、浮层与快捷键，同时把编辑面标记为只读。",
    },
    {
      name: "autoFocus",
      type: "boolean",
      defaultValue: "false",
      description: "挂载后聚焦编辑器，并把光标放到末尾。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: '"编辑器"',
      description: "编辑面的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点上的类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
  ],
  "signature-pad": [
    {
      name: "signer",
      type: "string",
      description: "印在基线下方、基线之外的签名人姓名。",
    },
    {
      name: "hint",
      type: "string",
      defaultValue: '"在此签名"',
      description: "落笔前显示在基线上的提示。",
    },
    {
      name: "defaultColor",
      type: '"black" | "blue" | "violet"',
      defaultValue: '"black"',
      description: "初始墨水颜色，颜色本身取自主题 token。",
    },
    {
      name: "defaultWidth",
      type: '"fine" | "medium" | "bold"',
      defaultValue: '"medium"',
      description: "初始笔触粗细。",
    },
    {
      name: "onChange",
      type: "(strokes: InkStroke[]) => void",
      description: "每次变化后回传笔画，包括撤销、重做与清除。",
    },
    {
      name: "fileName",
      type: "string",
      defaultValue: '"signature"',
      description: "导出文件名的前缀，不含扩展名。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"签名板"',
      description: "绘制区域的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点上的类名。",
    },
  ],
  "file-dropzone": [
    {
      name: "accept",
      type: "string",
      description:
        '与原生 accept 写法一致的类型限制，例如 ".pdf,image/*"，不符合的文件会被拒绝并给出原因。',
    },
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "true",
      description: "是否允许一次添加多个文件。",
    },
    {
      name: "maxFiles",
      type: "number",
      defaultValue: "5",
      description: "列表最多容纳的文件数。",
    },
    {
      name: "onFilesChange",
      type: "(files: File[]) => void",
      description: "列表变化时回传当前的 File 对象。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"添加文件"',
      description: "投放区的主提示。",
    },
    {
      name: "description",
      type: "string",
      defaultValue: '"拖入文件，或从设备中选择"',
      description: "投放区的次提示。",
    },
    {
      name: "defaultItems",
      type: "FileDropzoneItem[]",
      description: "挂载时已存在的行，例如之前的上传记录，不播放入场动画。",
    },
    {
      name: "onUpload",
      type: "(item, options: { onProgress: (percent: number) => void; signal: AbortSignal }) => Promise<void>",
      description:
        "逐个上传新文件。用 onProgress 汇报进度，成功时 resolve，失败时 reject 一个 Error，其 message 会成为该行的失败原因；移除行会 abort signal。",
    },
    {
      name: "maxSize",
      type: "number",
      description: "字节数上限。超过的文件直接失败并给出大小原因，不会上传。",
    },
    {
      name: "listPlacement",
      type: '"below" | "inside"',
      defaultValue: '"below"',
      description: "文件列表渲染在投放区下方还是嵌入其边缘。",
    },
    {
      name: "note",
      type: "string",
      description: "替换描述下方的小字，默认根据类型与大小上限生成。",
    },
    {
      name: "dropLabel",
      type: "string",
      description: "文件悬停在投放区时替换主提示的文案。",
    },
    {
      name: "compactAt",
      type: "number",
      description: "列表达到该数量后，投放区折叠成一条细栏。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点上的类名。",
    },
  ],
  "avatar-upload": [
    {
      name: "name",
      type: "string",
      description: "姓名，用于没有照片时的首字母回退。",
    },
    {
      name: "src",
      type: "string",
      description: "当前照片地址，变化时替换展示的照片。",
    },
    {
      name: "onUpload",
      type: "(image: Blob, context: { report; signal; original }) => Promise<string | void>",
      description:
        "接收裁剪后的方形图片。用 report 汇报 0 到 1 的进度填充进度环，在首次 report 之前进度环保持旋转；resolve 存储后的地址，或什么都不返回以继续使用本地裁剪结果；reject 会显示错误与重试。",
    },
    {
      name: "onRemove",
      type: "() => void",
      description: "点击移除后调用；不传时隐藏移除按钮。",
    },
    {
      name: "onError",
      type: '(error: { code: "type" | "size" | "decode" | "upload"; message: string }) => void',
      description: "每次展示错误文案时调用，便于记录或埋点。",
    },
    {
      name: "accept",
      type: "string[]",
      defaultValue: '["image/png", "image/jpeg", "image/webp"]',
      description: "允许的 MIME 类型，默认提示会据此生成。",
    },
    {
      name: "maxSize",
      type: "number",
      defaultValue: "5242880",
      description: "文件大小上限，默认 5 MB，在解码图片之前检查。",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "88",
      description: "非裁剪状态下头像的直径，裁剪圆固定为 184。",
    },
    {
      name: "outputSize",
      type: "number",
      defaultValue: "512",
      description:
        "传给 onUpload 的方形图片边长。PNG 保持 PNG 以保留透明，其余转为 JPEG 92%。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"头像"',
      description: "头像旁的标题，同时是整组的可访问名称。",
    },
    {
      name: "hint",
      type: "ReactNode",
      description: "辅助说明，默认由允许的类型与大小上限生成。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止选择、拖入与移除。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点上的类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
  ],
  tabs: [
    {
      name: "value",
      type: "string",
      description: "受控的当前标签值。",
    },
    {
      name: "defaultValue",
      type: "string",
      description: "非受控时的初始标签值。",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "标签变化时回调；同时更新内部方向，决定面板滑入的方向。",
    },
    {
      name: "...props",
      type: "TabsProps",
      description: "其余属性透传给底层 Root，例如 activationMode 与 className。",
    },
    {
      name: "TabsList · ...props",
      type: "TabsListProps",
      description: "标签条属性，包含 aria-label 与 loop；溢出时自动出现左右滚动按钮。",
    },
    {
      name: "TabsTrigger · value",
      type: "string",
      description: "必填，与对应 TabsContent 的 value 一致。",
    },
    {
      name: "TabsContent · value",
      type: "string",
      description: "必填，与对应 TabsTrigger 的 value 一致。",
    },
    {
      name: "TabsContent · forceMount",
      type: "boolean",
      description: "保持面板挂载并跳过进出场动画。",
    },
  ],
  breadcrumb: [
    {
      name: "items",
      type: "{ label: string; href?: string; onClick?: (event: MouseEvent) => void }[]",
      description: "从根到当前页的路径；有 href 渲染链接，只有 onClick 渲染按钮。",
    },
    {
      name: "ariaLabel",
      type: "string",
      defaultValue: '"Breadcrumb"',
      description: "导航地标的可访问名称。",
    },
  ],
  pagination: [
    {
      name: "page",
      type: "number",
      description: "当前页，从 1 开始；越界时按范围钳制。",
    },
    {
      name: "pageCount",
      type: "number",
      description: "总页数；为 0 时渲染空的 nav。",
    },
    {
      name: "onPageChange",
      type: "(page: number) => void",
      description: "请求跳转到的页码。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Pagination"',
      description: "导航地标的可访问名称。",
    },
  ],
  "mega-menu-morph": [
    {
      name: "items",
      type: "MegaMenuItem[]",
      description: "页头分区，按顺序排列；带 groups 或 feature 的分区打开菜单，否则是普通链接。",
    },
    {
      name: "brand",
      type: "{ name: string; mark?: ReactNode; href?: string }",
      description: "页头起始的标记与名称。",
    },
    {
      name: "actions",
      type: "MegaMenuAction[]",
      description: "末端动作，variant 为 primary 或 quiet；折叠时 primary 留在栏内。",
    },
    {
      name: "value",
      type: "string | null",
      description: "受控的展开项，null 表示全部收起。",
    },
    {
      name: "defaultValue",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始展开项。",
    },
    {
      name: "onValueChange",
      type: "(value: string | null) => void",
      description: "悬停、点击、键盘、Escape、焦点离开或外部按下导致展开与关闭时回调。",
    },
    {
      name: "current",
      type: "string",
      description: "当前页所在分区；触发项显示短强调线，普通链接带 aria-current=\"page\"。",
    },
    {
      name: "openDelay",
      type: "number",
      defaultValue: "90",
      description: "指针在触发项上停留多久后首次展开，单位毫秒。",
    },
    {
      name: "closeDelay",
      type: "number",
      defaultValue: "240",
      description: "指针离开页头与菜单后的宽限时间，单位毫秒。",
    },
    {
      name: "collapseBelow",
      type: 'number | "auto"',
      defaultValue: '"auto"',
      description: "折叠阈值；auto 按整行自然宽度测量，放不下时折叠为手风琴面板。",
    },
    {
      name: "showSafeArea",
      type: "boolean",
      defaultValue: "false",
      description: "绘制从指针到菜单顶部两角的安全三角，便于调试悬停行为。",
    },
    {
      name: "onNavigate",
      type: "(destination: MegaMenuDestination) => void",
      description: "每个目的地统一回调；设置后阻止默认跳转，菜单与面板仍会关闭。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Main"',
      description: "导航地标的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点上的类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式；可用 --mm-bar-h 改栏高、--mm-sheet-max 限制折叠面板高度。",
    },
  ],
  "toc-progress": [
    {
      name: "items",
      type: "TocProgressItem[]",
      description: "按文档顺序的标题，level 决定折线车道与标签缩进。",
    },
    {
      name: "scrollContainer",
      type: "RefObject<HTMLElement | null> | HTMLElement | null",
      description: "滚动文章的元素；缺省取首个标题最近的滚动祖先，再退回页面。",
    },
    {
      name: "offset",
      type: "number",
      defaultValue: "96",
      description: "标题算作已到达的顶部判定线，通常是吸顶高度加余量。",
    },
    {
      name: "activeId",
      type: "string",
      description: "受控的当前标题；缺省跟随阅读位置。",
    },
    {
      name: "onActiveChange",
      type: "(id: string) => void",
      description: "标记到达新标题时回调。",
    },
    {
      name: "onNavigate",
      type: "(id: string) => void",
      description: "选择标题时、文章滚动前回调，可用于更新 URL 哈希。",
    },
    {
      name: "readingTime",
      type: "number",
      description: "全文阅读分钟数；缺省按容器词数估算。",
    },
    {
      name: "title",
      type: "string",
      defaultValue: '"On this page"',
      description: "列表上方的标题，同时是导航名称；传空字符串隐藏。",
    },
    {
      name: "showTimeLeft",
      type: "boolean",
      defaultValue: "true",
      description: "在标题旁显示剩余分钟，读完显示完成文案与勾选图标。",
    },
    {
      name: "formatTimeLeft",
      type: "(minutes: number) => string",
      description: "剩余时间的文案格式，默认英文，可按界面语言覆盖。",
    },
    {
      name: "doneLabel",
      type: "string",
      defaultValue: '"Finished"',
      description: "全文读完后的文案。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"On this page"',
      description: "title 为空时导航的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点上的类名；可用 --toc-accent 改描边与标记颜色。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
  ],
  accordion: [
    {
      name: "items",
      type: "{ title: string; content: ReactNode }[]",
      description: "分区列表，每项含标题与内容。",
    },
    {
      name: "defaultOpen",
      type: "number",
      defaultValue: "0",
      description: "初始展开的分区索引；传 -1 表示全部收起。",
    },
    {
      name: "size",
      type: '"md" | "lg"',
      defaultValue: '"md"',
      description: "字号尺度。lg 适合页面级常见问题：问题用大字号、答案用正文。",
    },
  ],
  "expandable-card": [
    {
      name: "title",
      type: "string",
      description: "卡片标题，也是展开按钮与卡片的可访问名称。",
    },
    {
      name: "description",
      type: "string",
      description: "标题下方的一句话摘要，展开时随字数变化滚动切换。",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "展开后显示的详细内容。",
    },
    {
      name: "defaultExpanded",
      type: "boolean",
      defaultValue: "false",
      description: "初始是否展开。",
    },
    {
      name: "width",
      type: "number",
      description: "收起时的最大宽度（px），居中且不超过容器；省略时填满容器。",
    },
    {
      name: "expandedWidth",
      type: "number",
      description: "展开时的最大宽度（px），让卡片向外扩展更多空间；默认等于 width。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点（article）类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
    {
      name: "...props",
      type: 'ComponentPropsWithoutRef<"article">',
      description: "其余 article 属性透传。",
    },
  ],
  "expandable-text": [
    {
      name: "children",
      type: "ReactNode",
      description: "要展示的文本；纯文本、段落或内联链接都可以。",
    },
    {
      name: "lines",
      type: "number",
      defaultValue: "3",
      description: "收起时显示的行数。",
    },
    {
      name: "expanded",
      type: "boolean",
      description: "受控展开状态。",
    },
    {
      name: "defaultExpanded",
      type: "boolean",
      defaultValue: "false",
      description: "非受控时的初始展开状态。",
    },
    {
      name: "onExpandedChange",
      type: "(expanded: boolean) => void",
      description: "展开状态变化时回调。",
    },
    {
      name: "moreLabel",
      type: "string",
      defaultValue: '"Read more"',
      description: "收起时的展开按钮文案。",
    },
    {
      name: "lessLabel",
      type: "string",
      defaultValue: '"Show less"',
      description: "展开后的收起按钮文案。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLDivElement>",
      description: "其余属性透传给根节点。",
    },
  ],
  "resizable-panels": [
    {
      name: "label",
      type: "string",
      description: "组的可访问名称。",
    },
    {
      name: "children",
      type: "ResizablePanel[]",
      description: "按顺序排列的面板；每个面板用下面的 ResizablePanel 属性配置。",
    },
    {
      name: "onLayoutChange",
      type: "(sizes: number[]) => void",
      description: "拖动、折叠与重置时实时回调各面板的百分比份额。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点类名。",
    },
    {
      name: "ResizablePanel.id",
      type: "string",
      description: "面板的稳定 id，同时用于分隔条的 aria-controls。",
    },
    {
      name: "ResizablePanel.label",
      type: "string",
      description: "面板名称，用于分隔条的可访问名称。",
    },
    {
      name: "ResizablePanel.defaultSize",
      type: "number",
      description: "初始份额，按相对比例分配，无需合计为 100。",
    },
    {
      name: "ResizablePanel.minSize",
      type: "number",
      description: "开始阻力的宽度（px），低于它内容改为裁剪并淡出而不是重排。",
    },
    {
      name: "ResizablePanel.maxSize",
      type: "number",
      description: "面板的最大宽度（px）。",
    },
    {
      name: "ResizablePanel.collapsible",
      type: "boolean",
      description: "允许拖过最小值或快速甩动时收起，分隔条随即显示恢复标签。",
    },
    {
      name: "ResizablePanel.defaultCollapsed",
      type: "boolean",
      description: "初始是否收起。",
    },
    {
      name: "ResizablePanel.className",
      type: "string",
      description: "面板节点类名。",
    },
  ],
  "scroll-area": [
    {
      name: "orientation",
      type: '"vertical" | "horizontal" | "both"',
      defaultValue: '"vertical"',
      description: "可滚动的轴。",
    },
    {
      name: "fade",
      type: "number",
      defaultValue: "28",
      description: "边缘渐隐长度（px）；0 关闭渐隐。",
    },
    {
      name: "scrollbars",
      type: '"auto" | "always"',
      defaultValue: '"auto"',
      description: "auto 在滚动或悬停时显示滚动条；always 在溢出时常驻。",
    },
    {
      name: "hideDelay",
      type: "number",
      defaultValue: "900",
      description: "停止滚动后滚动条停留的时长（ms）。",
    },
    {
      name: "maxHeight",
      type: 'CSSProperties["maxHeight"]',
      description: "视口最大高度，适合随内容增长的纵向区域。",
    },
    {
      name: "snap",
      type: 'CSSProperties["scrollSnapType"]',
      description: '传给视口的 scroll-snap-type，例如 "x mandatory"；子项自行设置 scroll-snap-align。',
    },
    {
      name: "label",
      type: "string",
      description: "可访问名称；提供后视口成为可聚焦、可按键滚动的 region。",
    },
    {
      name: "wheelToHorizontal",
      type: "boolean",
      defaultValue: "true",
      description: "把纵向滚轮转为横向滚动，用于横向区域。",
    },
    {
      name: "viewportClassName",
      type: "string",
      description: "视口节点的类名。",
    },
    {
      name: "viewportStyle",
      type: "CSSProperties",
      description: "视口节点的内联样式。",
    },
    {
      name: "onScroll",
      type: "(event: UIEvent<HTMLDivElement>) => void",
      description: "滚动事件回调。",
    },
    {
      name: "onEdgeChange",
      type: "(edges: ScrollAreaEdges) => void",
      description: "内容开始或停止超出某条边时回调。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLDivElement>",
      description: "其余属性透传给根节点。",
    },
  ],
  dialog: [
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      defaultValue: "false",
      description: "受控或非受控的开合状态；关闭动画期间内容保持挂载。",
    },
    {
      name: "DialogTrigger / DialogClose",
      type: "Radix 原语",
      description:
        "打开与关闭对话框的触发器，asChild 时把样式与按压缩放交给子元素。",
    },
    {
      name: "title",
      type: "string",
      description: "对话框标题，同时用作可访问名称。",
    },
    {
      name: "description",
      type: "string",
      description: "标题下方的一句说明。",
    },
    {
      name: "...props",
      type: "DialogContentProps",
      description:
        "其余属性透传给 Radix 内容节点，包括 className 与 onPointerDownOutside。",
    },
  ],
  drawer: [
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      defaultValue: "false",
      description: "受控或非受控的开合状态。",
    },
    {
      name: "DrawerTrigger / DrawerClose",
      type: "Radix 原语",
      description: "打开与关闭抽屉的触发器，可交给子元素承担。",
    },
    {
      name: "title / description",
      type: "string / string",
      description: "抽屉标题与副文案；标题同时作为可访问名称。",
    },
    {
      name: "side",
      type: '"left" | "right" | "top" | "bottom"',
      defaultValue: '"right"',
      description: "面板贴附的边；拖动超出阈值或按 Escape 关闭。",
    },
    {
      name: "container",
      type: "HTMLElement | null",
      description:
        "把抽屉渲染在指定元素内并贴合其边缘；该元素需 position: relative 与 overflow: hidden。",
    },
    {
      name: "...props",
      type: "DrawerContentProps",
      description: "其余属性透传给 Radix 内容节点。",
    },
  ],
  "bottom-sheet": [
    {
      name: "trigger",
      type: "ReactNode",
      description: "打开面板的控件；关闭后焦点返回它。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      defaultValue: "false",
      description: "受控或非受控的开合状态。",
    },
    {
      name: "title / description",
      type: "string / string",
      description: "面板标题与副文案；标题同时作为可访问名称。",
    },
    {
      name: "detents",
      type: "number[]",
      defaultValue: "[0.45, 0.92]",
      description: "静止高度，按视口高度的比例给出；面板不会超过其中最高的档位。",
    },
    {
      name: "initialDetent",
      type: "number",
      defaultValue: "0",
      description: "打开时停靠的档位索引，默认最小档。",
    },
    {
      name: "onDetentChange",
      type: "(index: number) => void",
      description: "档位变化时回调。",
    },
    {
      name: "closeLabel",
      type: "string",
      defaultValue: '"Close"',
      description: "关闭按钮的可访问名称。",
    },
    {
      name: "...props",
      type: "className / children",
      description: "面板类名与内容。",
    },
  ],
  popover: [
    {
      name: "Popover / PopoverTrigger / PopoverClose",
      type: "Radix 原语",
      description:
        "根、触发器与关闭按钮；触发器不做按压缩放，避免打开时测量的位置漂移。",
    },
    {
      name: "align",
      type: '"start" | "center" | "end"',
      defaultValue: '"start"',
      description: "面板相对触发器的对齐方式。",
    },
    {
      name: "sideOffset",
      type: "number",
      defaultValue: "6",
      description: "面板与触发器之间的间距（px）。",
    },
    {
      name: "collisionPadding",
      type: "number",
      defaultValue: "10",
      description: "面板与视口边缘保持的距离（px）。",
    },
    {
      name: "...props",
      type: "PopoverContentProps",
      description: "其余属性透传给 Radix 内容节点，包括 className。",
    },
  ],
  "hover-card": [
    {
      name: "children",
      type: "ReactElement",
      description: "触发元素，例如提及按钮或链接；必须可聚焦并接受 ref。",
    },
    {
      name: "content",
      type: "ReactNode",
      description: "预览内容；HoverCardProfile 面向人物，其他只读内容同样可用。",
    },
    {
      name: "side / align",
      type: '"top" | "bottom" | "left" | "right" / "start" | "center" | "end"',
      defaultValue: '"bottom" / "start"',
      description: "预览卡相对触发器的方向与对齐。",
    },
    {
      name: "openDelay / closeDelay",
      type: "number",
      defaultValue: "500 / 140",
      description: "首次悬停的延迟与离开后的宽限，便于指针移入卡片。",
    },
    {
      name: "HoverCardProfile",
      type: "组件",
      description:
        "人物预览：{ name, role, avatar?, bio, stats?, meta }，stats 为 { label, value } 列表。",
    },
  ],
  tooltip: [
    {
      name: "content",
      type: "ReactNode",
      description: "气泡内容；文本变化时交叉淡入并弹性调整尺寸。",
    },
    {
      name: "children",
      type: "ReactElement",
      description: "触发元素，必须可聚焦并接受 ref。",
    },
    {
      name: "side",
      type: '"top" | "bottom" | "left" | "right"',
      defaultValue: '"top"',
      description: "气泡相对触发器的方向。",
    },
  ],
  "confirm-popover": [
    {
      name: "children",
      type: "ReactNode",
      description: "静止状态的触发内容；卡片打开时原位隐藏。",
    },
    {
      name: "title / description",
      type: "ReactNode / ReactNode",
      description: "卡片标题与说明。",
    },
    {
      name: "confirmText",
      type: "string",
      description: "要求输入的确认词；大小写与首尾空格不敏感。",
    },
    {
      name: "confirmLabel / cancelLabel",
      type: "string",
      defaultValue: '"Delete" / "Cancel"',
      description: "确认与取消按钮的文字。",
    },
    {
      name: "pendingLabel / successLabel",
      type: "string",
      defaultValue: '"Deleting" / "Deleted"',
      description: "执行中与成功后的文字。",
    },
    {
      name: "errorTitle / retryLabel",
      type: "string",
      defaultValue: '"That didn\'t work" / "Try again"',
      description: "失败标题与重试按钮文字。",
    },
    {
      name: "tone",
      type: '"danger" | "neutral"',
      defaultValue: '"danger"',
      description: "确认按钮的填充色。",
    },
    {
      name: "onConfirm",
      type: "(ctx: ConfirmPopoverContext) => void | Promise<unknown>",
      description:
        "确认后执行；ctx.setProgress(0..1) 推进进度条，ctx.signal 用于中断。返回 Promise 时进入执行中。",
    },
    {
      name: "onCancel / onDone / onError",
      type: "() => void",
      description: "取消、完成与失败回调。",
    },
    {
      name: "open / defaultOpen / onOpenChange / onPhaseChange",
      type: "boolean / boolean / (open: boolean) => void / (phase: ConfirmPopoverPhase) => void",
      description: "受控或非受控的开合与阶段回调：idle、confirming、working、success、error。",
    },
    {
      name: "align / side / width",
      type: '"start" | "center" | "end" / "bottom" | "top" | "auto" / number',
      defaultValue: '"start" / "auto" / 320',
      description: "卡片对齐、优先方向与宽度；空间不足时自动翻转。",
    },
    {
      name: "resultDuration / disabled",
      type: "number / boolean",
      defaultValue: "1600 / false",
      description: "成功后停留的毫秒数与禁用状态。",
    },
  ],
  "share-access": [
    {
      name: "title",
      type: "string",
      defaultValue: '"Q3 launch plan"',
      description: "共享对象的名称；标题显示为 Share “title”，并作为面板的可访问名称。",
    },
    {
      name: "members / defaultMembers / onMembersChange",
      type: "ShareAccessMember[] / ShareAccessMember[] / (members: ShareAccessMember[]) => void",
      description:
        "成员：{ id, email, name?, src?, role, pending? }。受控或非受控。",
    },
    {
      name: "access / defaultAccess / onAccessChange",
      type: '"restricted" | "link"',
      defaultValue: '"restricted"',
      description: "通用访问范围：仅拥有访问权限的人，或任何持链接的人。",
    },
    {
      name: "linkRole / defaultLinkRole / onLinkRoleChange",
      type: "ShareRole",
      defaultValue: '"viewer"',
      description: "持链接者的角色：editor、commenter 或 viewer。",
    },
    {
      name: "directory",
      type: "ShareAccessContact[]",
      description: "邀请建议：{ email, name?, src? }，输入时按邮箱过滤。",
    },
    {
      name: "link",
      type: "string",
      description: "分享链接文本。",
    },
    {
      name: "selfId",
      type: "string",
      description: "当前用户的成员 id；该行标记「you」且不可移除。",
    },
    {
      name: "defaultInviteRole",
      type: "ShareRole",
      defaultValue: '"editor"',
      description: "新邀请成员的默认角色。",
    },
    {
      name: "onInvite / onCopyLink / onDone",
      type: "(contacts, role) => void | Promise<unknown> / () => void | Promise<unknown> / () => void",
      description: "邀请、复制链接与完成回调；返回 Promise 时显示进行中。",
    },
  ],
  alert: [
    {
      name: "tone",
      type: '"info" | "success" | "warning" | "danger"',
      defaultValue: '"info"',
      description:
        "语气决定图标与强调色；danger 会把根节点切换为 alert，其余语气保持 status。",
    },
    {
      name: "title",
      type: "string",
      description: "标题行，同时用于推断关闭按钮的可访问名称。",
    },
    {
      name: "children",
      type: "ReactNode",
      description:
        "说明内容；文本变化时旧文案淡出、新文案淡入并弹性调整高度，不会跳变。",
    },
    {
      name: "open",
      type: "boolean",
      defaultValue: "true",
      description: "受控显隐；隐藏时折叠高度并淡出，内容在动画结束后才移出。",
    },
    {
      name: "onDismiss",
      type: "() => void",
      description:
        "显示关闭按钮。非受控时先播放折叠动画，再调用回调；传入 open 后由调用方决定何时隐藏。",
    },
    {
      name: "…rest",
      type: "HTMLAttributes<HTMLDivElement>",
      description: "其余属性透传到根节点，可挂 role、id 或测试属性。",
    },
  ],
  toast: [
    {
      name: "title",
      type: "string",
      description: "主文案；变化时旧标题淡出、新标题淡入并弹性调整卡片高度。",
    },
    {
      name: "description",
      type: "string",
      description: "可选的补充说明，位于标题下方，同样参与高度过渡。",
    },
    {
      name: "open",
      type: "boolean",
      defaultValue: "true",
      description: "受控显隐；关闭时向下淡出，也可向左或向右拖甩关闭。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      description:
        "关闭回调。只有在传入此回调时才启动 duration 自动关闭计时；用户拖甩或点关闭时立即调用。",
    },
    {
      name: "duration",
      type: "number",
      defaultValue: "4500",
      description: "自动关闭前的毫秒数；小于等于 0 时关闭自动计时，只能手动关闭。",
    },
  ],
  "toast-stack": [
    {
      name: "toast / update / dismiss",
      type: "(options: ToastOptions) => string / (id, patch) => void / (id?: string) => void",
      description:
        "来自 useToastStack。toast 显示一条并返回 id；update 原位移形为新的类型与文案并重启计时；dismiss 关闭一条或全部。",
    },
    {
      name: "ToastOptions",
      type: '{ id?, type?, title, description?, action?, duration? }',
      description:
        "type 为 success、info、warning、error 或 loading；传 action 时在卡片内显示操作按钮。loading 默认等待 update；duration 传 Infinity 可常驻。",
    },
    {
      name: "duration / limit",
      type: "number / number",
      description:
        "ToastStackProvider 的基础存活时长与队列上限；警告与错误停留时间更长，超出上限的最旧一条被丢弃。",
    },
    {
      name: "label / position",
      type: "string / \"bottom-left\" | \"bottom-right\" | \"bottom-center\"",
      defaultValue: '"Notifications" / "bottom-right"',
      description: "区域的访问名称与停靠角；触屏上居中显示。",
    },
    {
      name: "contained / visibleToasts",
      type: "boolean / number",
      defaultValue: "false / 3",
      description:
        "contained 时贴最近的定位祖先而不是视口，适合预览；visibleToasts 控制折叠时最多露出几条。",
    },
    {
      name: "hotkey",
      type: "boolean",
      defaultValue: "true",
      description: "Alt+T 把焦点送到最前面的一条并展开堆叠，名称里会标注该快捷键。",
    },
  ],
  "announcement-bar": [
    {
      name: "messages",
      type: "Announcement[]",
      description:
        "公告数组：{ id, message, action?, countdown? }。action 渲染为链接或按钮；countdown 为 { to, label? }，到点触发 onCountdownEnd。",
    },
    {
      name: "id",
      type: "string",
      description:
        "记住关闭状态所用的键，写入 localStorage；换 id 即可向所有人重新展示。可用 clearAnnouncementDismissal 清除。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      defaultValue: "true",
      description: "受控或非受控显隐；关闭时高度平滑折叠，下方页面随之上移。",
    },
    {
      name: "index / defaultIndex / onIndexChange",
      type: "number / number / (index: number) => void",
      defaultValue: "0",
      description: "当前消息下标；上一条从上方进入，下一条从下方进入，方向与切换方向一致。",
    },
    {
      name: "interval / autoPlay",
      type: "number / boolean",
      defaultValue: "6000 / true",
      description:
        "每条停留的毫秒数与是否自动轮播；悬停、聚焦、标签页隐藏时暂停，减弱动效时默认停止轮播。",
    },
    {
      name: "controls / dismissible",
      type: "boolean / boolean",
      defaultValue: "false / true",
      description: "多条消息时显示上一条、下一条与暂停环；dismissible 控制关闭按钮。",
    },
    {
      name: "tone",
      type: '"neutral" | "inverted"',
      defaultValue: '"neutral"',
      description: "中性表面或反色表面；反色适合压在图片或深色页头上。",
    },
    {
      name: "onAction / onCountdownEnd",
      type: "(announcement: Announcement) => void / (announcement: Announcement) => void",
      description: "点击行动号召与倒计时归零时回调。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Announcements"',
      description: "区域的可访问名称。",
    },
  ],
  "cookie-consent": [
    {
      name: "categories",
      type: "CookieCategory[]",
      description:
        "分类：{ id, label, description?, required?, defaultEnabled? }。required 恒为开且不能切换；非必需分类默认关闭。",
    },
    {
      name: "value / defaultValue / onChange",
      type: "Record<string, boolean> | null / same / (value, { action, updatedAt }) => void",
      defaultValue: "null",
      description:
        "受控或非受控选择；null 表示尚未决定。action 为 accept-all、reject-all、save 或 reset。",
    },
    {
      name: "storageKey / version",
      type: "string / string",
      defaultValue: '"1"',
      description:
        "把选择写入 localStorage 的键；version 变化时重新征询。可用 readCookieConsent 在服务端安全读取。",
    },
    {
      name: "preferencesOpen / defaultPreferencesOpen / onPreferencesOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      defaultValue: "false",
      description: "偏好面板的开合；同一表面在条、面板与悬浮按钮之间弹性变形。",
    },
    {
      name: "policy / labels",
      type: "{ label, href?, onClick? } / Partial<CookieConsentLabels>",
      description:
        "政策链接与九处文案覆盖：message、customize、acceptAll、rejectAll、save、preferencesTitle、preferencesDescription、reopen、alwaysOn、close。",
    },
    {
      name: "position / strategy / reopenSide",
      type: '"bottom" | "bottom-left" | "bottom-right" / "fixed" | "absolute" / "left" | "right"',
      defaultValue: '"bottom" / "fixed"',
      description:
        "停靠位置与定位方式；absolute 贴最近的定位祖先，适合预览。reopenSide 决定折叠后小按钮所在的角。",
    },
    {
      name: "showReopenButton",
      type: "boolean",
      defaultValue: "true",
      description: "保存选择后保留一个小按钮，方便随时改主意。",
    },
    {
      name: "ref",
      type: "Ref<CookieConsentHandle>",
      description:
        "暴露 openPreferences、closePreferences 与 reset，可从页脚的「Cookie 设置」打开或重新征询。",
    },
  ],
  "undo-toast": [
    {
      name: "items / defaultItems / onItemsChange",
      type: "T[] / T[] / (items: T[]) => void",
      description: "受控或非受控的行数据；移除后保留原下标，撤销时回到原位。",
    },
    {
      name: "label",
      type: "string",
      description: "列表的可访问名称，也是公告中提到的区域。",
    },
    {
      name: "getKey / renderItem",
      type: "(item: T) => string / (item: T, context: UndoRowContext) => ReactNode",
      description:
        "行键与行渲染。context 提供 removed、restoring、restoredAt、index 与 remove(kind)。",
    },
    {
      name: "actions / noun",
      type: "UndoAction[] / [string, string]",
      defaultValue: "归档与删除 / 按动作推断",
      description:
        "行操作 { id, label, done, icon? } 与单复数名词，如 [\"message\", \"messages\"]，用于汇总提示。",
    },
    {
      name: "duration / pauseOnHover",
      type: "number / boolean",
      defaultValue: "6000 / true",
      description: "撤销窗口的毫秒数与悬停、聚焦、标签页隐藏时暂停倒计时。",
    },
    {
      name: "onRemove / onUndo / onCommit",
      type: "(item, kind) => void / (entries) => void | Promise<void>",
      description:
        "移除即时回调，以及撤销或超时保留后的回调；返回 Promise 时显示提交中，失败则回滚。",
    },
    {
      name: "undoShortcut",
      type: "boolean",
      defaultValue: "true",
      description: "支持 Cmd/Ctrl+Z 全局撤销；在输入框内不接管，Escape 直接把当前批次保留。",
    },
    {
      name: "toastPlacement / empty / ref",
      type: '"container" | "viewport" / ReactNode / Ref<UndoToastHandle>',
      defaultValue: '"container"',
      description:
        "提示贴容器底部还是视口；empty 为空列表占位。ref 暴露 remove、undo 与 commit。",
    },
    {
      name: "UndoToastRow",
      type: "{ title, leading?, description?, snippet?, meta?, actions?, shortcuts?, onShortcut?, label?, unread? }",
      description:
        "列表行：可聚焦的 group，title 与 description 同行，snippet 作第三行；悬停或聚焦时用操作替换 meta 行；shortcuts 映射动作 id 到单键。",
    },
    {
      name: "UndoToastRowAction",
      type: "{ label, icon, onClick?, shortcut? }",
      description: "行内图标按钮，带可访问名称，shortcut 会显示在 tooltip 中。",
    },
  ],
  progress: [
    {
      name: "value",
      type: "number",
      defaultValue: "0",
      description: "已完成量，按 max 折算为百分比；越界自动钳制在 0 到 max 之间。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "总量；非正数按 100 处理，确保进度比例始终可计算。",
    },
    {
      name: "label",
      type: "string",
      description: "进度条上方的标签，同时作为可访问名称；不传时读屏器读到「Progress」。",
    },
    {
      name: "showValue",
      type: "boolean",
      defaultValue: "false",
      description: "在右侧显示百分比计数，完成时并列出现勾选图标，计数宽度预留以免跳动。",
    },
    {
      name: "…div props",
      type: "React.HTMLAttributes<HTMLDivElement>",
      description: "其余属性透传到根元素，可用于挂 aria-label、id 或样式类。",
    },
  ],
  skeleton: [
    {
      name: "label",
      type: "string",
      defaultValue: '"Loading content"',
      description: "占位区的可访问名称，以 role=\"status\" 与 aria-busy 播报加载中。",
    },
    {
      name: "lines",
      type: "number",
      defaultValue: "3",
      description: "文本行数，范围 1–6；首行更宽更粗，末行略短以贴近真实排版。",
    },
    {
      name: "avatar",
      type: "boolean",
      defaultValue: "false",
      description: "是否在左侧显示圆形头像占位。",
    },
    {
      name: "loading",
      type: "boolean",
      defaultValue: "true",
      description: "与 children 搭配：true 显示占位，false 交叉淡出到真实内容。",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "加载完成后展示的真实内容；不传时只渲染静态占位。",
    },
    {
      name: "className",
      type: "string",
      description: "外部类名，与内部样式合并，常用于控制宽度。",
    },
  ],
  stepper: [
    {
      name: "steps",
      type: "StepperStep[]",
      description: "步骤数组 { id, label, description?, error? }；error 会把该步的标记变成警示并替换说明。",
    },
    {
      name: "current",
      type: "number",
      description: "进行中的步骤下标；设置为 steps.length 表示整个流程已完成。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "横向排在内容上方，纵向排在内容侧边。",
    },
    {
      name: "onStepSelect",
      type: "(index: number) => void",
      description: "点击或键盘选择已完成步骤时回调；不传则退化为只读指示器。",
    },
    {
      name: "details",
      type: '"all" | "current"',
      defaultValue: '"all"',
      description: "只显示当前步骤的说明以适配紧凑空间；错误始终显示。",
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      description: "只显示标记，标签保留给读屏器；横向在窄于 30rem 时自动切换并显示当前步骤标签。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Progress"',
      description: "步骤指示器的可访问名称。",
    },
    {
      name: "completeLabel",
      type: "string",
      defaultValue: '"All steps complete"',
      description: "全部完成后播报，并在紧凑说明中显示的文案。",
    },
    {
      name: "className",
      type: "string",
      description: "外部类名，与内部样式合并。",
    },
  ],
  countdown: [
    {
      name: "target",
      type: "Date | number | string",
      description:
        "目标时刻。数字为 epoch 毫秒；带 Z 或偏移的 ISO 字符串精确；无偏移的字符串按 timeZone 解释，结果不依赖访客本地时区。",
    },
    {
      name: "timeZone",
      type: "string",
      description: "无偏移目标字符串的 IANA 时区，如「America/Los_Angeles」，跨夏令时按目标日期换算。",
    },
    {
      name: "units",
      type: "CountdownUnit[]",
      defaultValue: '["days", "hours", "minutes", "seconds"]',
      description: "显示的单元，从大到小；最大单元吸收余量，因此省略 days 时小时可超过 24。",
    },
    {
      name: "variant",
      type: '"large" | "compact"',
      defaultValue: '"large"',
      description: "大号数字带单位标签，或用于横幅与表格的单行紧凑形态。",
    },
    {
      name: "completeLabel",
      type: "ReactNode",
      defaultValue: '"Live now"',
      description: "倒计时归零后数字变形为的内容。",
    },
    {
      name: "onComplete",
      type: "() => void",
      description: "挂载期间到达零点时触发一次，标签页隐藏时也准时。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Time remaining"',
      description: "可访问名称，例如「Keynote starts in」。",
    },
    {
      name: "clock",
      type: "() => number",
      defaultValue: "Date.now",
      description: "时钟源（epoch 毫秒），可传入服务端同步时间以校正设备时间。",
    },
    {
      name: "className / ref",
      type: "string / Ref<HTMLDivElement>",
      description: "外部类名与根元素 ref。",
    },
  ],
  "usage-meter": [
    {
      name: "label",
      type: "string",
      description: "被度量的对象，如「Workspace storage」，同时作为区域的可见标题。",
    },
    {
      name: "segments",
      type: "UsageMeterSegment[]",
      description: "按顺序显示的用量段 { id, label, value }；id 变化才替换，值变化则平滑重排。最多四段最清晰。",
    },
    {
      name: "limit",
      type: "number",
      description: "套餐上限，与 segments 使用同一单位。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "显示单位，如 GB。",
    },
    {
      name: "decimals",
      type: "number",
      defaultValue: "1",
      description: "小数位数。",
    },
    {
      name: "freeLabel",
      type: "string",
      defaultValue: '"Free"',
      description: "剩余额度的名称。",
    },
    {
      name: "overLabel",
      type: "string",
      defaultValue: '"Over limit"',
      description: "超出上限时的状态文案。",
    },
    {
      name: "warnAt",
      type: "number",
      defaultValue: "0.9",
      description: "达到上限的多少比例时切换为临近满额警示。",
    },
  ],
  "onboarding-checklist": [
    {
      name: "title",
      type: "string",
      description: "清单标题。",
    },
    {
      name: "doneTitle",
      type: "string",
      defaultValue: '"You’re all set"',
      description: "全部完成后的标题。",
    },
    {
      name: "steps",
      type: "OnboardingStep[]",
      description:
        "步骤数组 { id, title, description?, actionLabel?, onAction? }；有 actionLabel 时按钮执行，否则手动勾选。",
    },
    {
      name: "defaultCompleted",
      type: "string[]",
      defaultValue: "[]",
      description: "初始已完成的步骤 id。",
    },
    {
      name: "onCompletedChange",
      type: "(completed: string[]) => void",
      description: "已完成集合变化时回调。",
    },
    {
      name: "defaultHidden",
      type: "boolean",
      defaultValue: "false",
      description: "初始是否折叠为一条进度行。",
    },
    {
      name: "onHiddenChange",
      type: "(hidden: boolean) => void",
      description: "折叠状态变化时回调。",
    },
    {
      name: "className",
      type: "string",
      description: "外部类名，与内部样式合并。",
    },
  ],
  avatar: [
    {
      name: "name",
      type: "string",
      description: "全名。作为可访问名称，并在没有照片时取前两个词的首字母。",
    },
    {
      name: "src",
      type: "string",
      description: "照片地址。加载完成前保持隐藏，解码后淡入；加载失败时回退到首字母。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "xl"',
      defaultValue: '"md"',
      description: "头像直径：28 / 36 / 48 / 88px，状态点随之缩放。",
    },
    {
      name: "status",
      type: '"online" | "offline"',
      description: "右下角状态点。在线使用成功色，离线使用弱化色。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLSpanElement>",
      description: "其余属性透传给根节点。",
    },
  ],
  "avatar-group": [
    {
      name: "members",
      type: "AvatarGroupMember[]",
      description:
        "按展示顺序排列的成员 { name, src?, status? }；name 同时作为 key，请保持唯一。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "4",
      description: "折叠进溢出计数之前展示的头像数量。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "头像直径：28 / 36 / 48px。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"团队成员"',
      description: "整组的可访问名称，也用于溢出计数「还有 N 位…」的描述。",
    },
  ],
  badge: [
    {
      name: "tone",
      type: '"neutral" | "success" | "info" | "warning" | "danger"',
      defaultValue: '"neutral"',
      description: "状态角色。每种色调都是语义 token 的柔和着色，文字使用同色。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "高度 20 / 24 / 28px，文字 11 / 12 / 14px。",
    },
    {
      name: "icon",
      type: "ReactNode",
      description:
        "前置图标，按尺寸缩放到 12 / 14 / 16px 并绘制为色调颜色；图标组件变化时交叉淡入。",
    },
    {
      name: "dot",
      type: "boolean",
      defaultValue: "false",
      description: "前置状态圆点，使用色调颜色。设置 icon 时忽略。",
    },
    {
      name: "color",
      type: '"teal" | "sky" | "orchid" | "violet" | "rose" | "amber"',
      description: "来自共享 --tone-* 调色板的分类颜色，用于方法标签等，会覆盖 tone。",
    },
    {
      name: "outline",
      type: "boolean",
      defaultValue: "false",
      description: "在色调颜色上绘制发丝边框，默认关闭。",
    },
    {
      name: "pill",
      type: "boolean",
      defaultValue: "false",
      description: "完全圆角两端，替代默认的 5 / 6 / 7px 圆角。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLSpanElement>",
      description: "其余属性透传给根节点。",
    },
  ],
  kbd: [
    {
      name: "keys",
      type: 'string | readonly string[]',
      description:
        '快捷键，写作 "mod+shift+p" 或 ["mod", "enter"]。mod 在 Apple 平台读作 ⌘，其余平台读作 Ctrl。',
    },
    {
      name: "children",
      type: "ReactNode",
      description: "keys 未设置时的单个自定义键帽，例如 <Kbd>Esc</Kbd>；纯字符串也能配合 listen 使用。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "键帽高度 18 / 22 / 28px。正文中用 sm，菜单和列表用 md，醒目提示用 lg。",
    },
    {
      name: "platform",
      type: '"auto" | "mac" | "pc"',
      defaultValue: '"auto"',
      description: "绘制哪种平台的符号。auto 在注水后按访客平台校正，避免闪烁。",
    },
    {
      name: "listen",
      type: "boolean",
      defaultValue: "false",
      description:
        "页面上任意位置按住对应键时按下每个键帽；输入框、可编辑区域与组合输入中不接管。",
    },
    {
      name: "pressed",
      type: "boolean",
      defaultValue: "false",
      description: "按下全部键帽，例如点击触发同一动作后保持 150ms。",
    },
    {
      name: "onTrigger",
      type: "(event: KeyboardEvent) => void",
      description:
        "listen 开启时完整快捷键匹配即调用；浏览器默认行为被阻止，按键重复会被忽略。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLElement>",
      description: "其余属性透传给根节点。",
    },
  ],
  "presence-stack": [
    {
      name: "people",
      type: "PresencePerson[]",
      description:
        "当前在这里的所有人 { id, name, src?, status?, detail? }，按展示顺序排列；增删、排序或状态变化都会驱动动画。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "4",
      description: "折叠进 +N 计数之前展示的头像数量。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "头像直径：28 / 36 / 44px。重叠量、状态点与姓名标签随之缩放。",
    },
    {
      name: "align",
      type: '"start" | "end"',
      defaultValue: '"start"',
      description: "整组的锚定方向。end 时头像贴右边缘向左生长，适合页头右侧。",
    },
    {
      name: "selfId",
      type: "string",
      description: "当前用户的 id，在姓名标签与名单中标记「你」。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"People here now"',
      description: "整组按钮的可访问名称，人数会附加在后面。",
    },
    {
      name: "heading",
      type: "string",
      defaultValue: '"Here now"',
      description: "名单弹层的标题，与滚动的人数一起展示。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      description: "名单弹层的受控与非受控开关，形态与 Radix Popover 一致。",
    },
    {
      name: "onPersonSelect",
      type: "(person: PresencePerson) => void",
      description: "让名单每一行成为按钮，选择后自动关闭，例如跟随对方光标。",
    },
    {
      name: "announce",
      type: "boolean",
      defaultValue: "true",
      description: "在礼貌的实时区域播报加入与离开。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      description: "根节点类名与内联样式；--presence-ring 可覆盖头像描边色。",
    },
  ],
  card: [
    {
      name: "title",
      type: "string",
      description: "必填，卡片标题，同时是快速查看的触发按钮文案。",
    },
    {
      name: "description",
      type: "string",
      description: "标题下方的一句话说明。",
    },
    {
      name: "media",
      type: "ReactNode",
      description: "顶部视觉，例如图片或图形；指针悬停时轻微放大。",
    },
    {
      name: "action",
      type: "ReactNode",
      description: "页脚末尾的控件，例如按钮；点击它不会打开快速查看。",
    },
    {
      name: "avatar",
      type: "ReactNode",
      description: "页脚前导的小视觉，例如归属人的头像。",
    },
    {
      name: "meta",
      type: "ReactNode",
      description: "卡片归属，例如归属人姓名。",
    },
    {
      name: "status",
      type: "string",
      description:
        "归属行下方的短状态，例如「2 小时前更新」；变化时逐词上浮，并由礼貌区域播报。",
    },
    {
      name: "details",
      type: "ReactNode",
      description:
        "快速查看内容。设置后整张卡片都能展开成更大的视图，Escape 或关闭控件把它收回原位。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open: boolean) => void",
      description: "快速查看的受控与非受控开关，形态与 Radix Dialog 一致。",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "说明与页脚之间的补充内容。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLElement>",
      description: "其余属性透传给根节点。",
    },
  ],
  "spotlight-card": [
    {
      name: "tone",
      type: '"neutral" | "accent"',
      defaultValue: '"accent"',
      description: "聚光颜色。accent 使用强调色，neutral 使用前景色保持单色表面。",
    },
    {
      name: "spotlight",
      type: "boolean",
      defaultValue: "true",
      description: "关闭指针跟踪与聚光层，适合静态展示或 reduced motion 场景。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLDivElement>",
      description: "其余属性透传给根节点，包括 children、className、style 与事件处理器。",
    },
  ],
  "metric-card": [
    {
      name: "label",
      type: "string",
      description: "指标名，位于数值上方；变化时逐词上浮。",
    },
    {
      name: "value",
      type: "number",
      description: "当前读数；变化时数字逐位滚动，增位与减位都会补间。",
    },
    {
      name: "suffix",
      type: "string",
      description: "紧跟在数值后的单位，例如 %。",
    },
    {
      name: "change",
      type: "string",
      description:
        "变化量文案，例如 +18.4%；以 + 开头显示为正向，以 - 开头显示为负向；省略时不显示。",
    },
    {
      name: "context",
      type: "string",
      description: "变化量的对照说明，位于卡片底部；变化时逐词上浮。",
    },
  ],
  "empty-state": [
    {
      name: "title",
      type: "string",
      description: "必填，主文案，说明当前为什么是空的。",
    },
    {
      name: "description",
      type: "string",
      description: "必填，补充说明，告诉用户下一步能做什么。",
    },
    {
      name: "action",
      type: "ReactNode",
      description: "引导动作，例如新建按钮。",
    },
    {
      name: "icon",
      type: "ReactNode",
      description: "自定义图标，默认是一个文件夹。",
    },
    {
      name: "label",
      type: "string",
      description: "区域的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "metric-ticker": [
    {
      name: "metrics",
      type: "readonly TickerMetric[]",
      description:
        "指标列表 { id, label, value, format?, delta?, positive?, history?, caption? }；id 用于跨更新匹配同一个指标。",
    },
    {
      name: "overflow",
      type: '"marquee" | "scroll"',
      defaultValue: '"marquee"',
      description:
        "放不下时的行为：缓慢跑马灯，或可横向滚动的吸附列表；减少动态效果时始终使用滚动。",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "32",
      description: "跑马灯速度，像素每秒。",
    },
    {
      name: "flashDuration",
      type: "number",
      defaultValue: "1600",
      description: "变化量保持强调的时长，毫秒。",
    },
    {
      name: "historyLength",
      type: "number",
      defaultValue: "24",
      description: "未传 history 时自行保留的折线点数。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "数字格式化的 locale，默认固定，保证服务端与客户端一致。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Live metrics"',
      description: "整条指标带的区域名称。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      description: "根节点类名与内联样式。",
    },
  ],
  "line-chart": [
    {
      name: "data",
      type: "readonly LineChartDatum[]",
      description:
        "数据点 { key, label, axisLabel?, values }；values 以序列 key 对应数值，缺失值在折线上留空。",
    },
    {
      name: "series",
      type: "readonly LineChartSeries[]",
      description:
        "序列 { key, label, color?, dashed?, area? }；key 与每个数据点 values 的字段同名。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在每个数值后的单位，例如 人。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "220",
      description: "绘图区高度，像素。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化读数栏、提示与表格中的数值。",
    },
    {
      name: "formatTick",
      type: "(value: number) => string",
      description: "格式化 y 轴刻度；缺省为紧凑数字。",
    },
    {
      name: "hiddenSeries",
      type: "readonly string[]",
      description: "受控的隐藏序列 key 列表。",
    },
    {
      name: "defaultHiddenSeries",
      type: "readonly string[]",
      description: "非受控时的初始隐藏序列。",
    },
    {
      name: "onHiddenSeriesChange",
      type: "(hidden: string[]) => void",
      description: "图例切换隐藏状态时回调。",
    },
    {
      name: "onActiveChange",
      type: "(index: number | null, datum: LineChartDatum | null) => void",
      description: "键盘或指针移动读数点时回调；清除时两个参数都为 null。",
    },
    {
      name: "loading",
      type: "boolean",
      defaultValue: "false",
      description: "变暗并显示占位网格，同时播报加载状态。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无该区间的数据"',
      description: "无数据时的占位文案。",
    },
    {
      name: "legend",
      type: "boolean",
      description: "是否显示可点击图例；缺省在两组及以上序列时显示。",
    },
    {
      name: "categoryLabel",
      type: "string",
      defaultValue: '"日期"',
      description: "分类轴名称，用于数值文本与表格表头。",
    },
    {
      name: "curve",
      type: '"smooth" | "linear"',
      defaultValue: '"smooth"',
      description: "折线插值方式：平滑或直线。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 元素。",
    },
  ],
  "bar-chart": [
    {
      name: "data",
      type: "readonly BarChartDatum[]",
      description:
        "柱数据 { key, label, axisLabel?, value }；key 用于跨更新匹配同一根柱。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "period",
      type: "string",
      description: "标题下方的说明，例如日期范围。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在数值后的单位。",
    },
    {
      name: "averageLabel",
      type: "string",
      defaultValue: '"日均"',
      description: "均值线的文字标签。",
    },
    {
      name: "valueLabel",
      type: "string",
      defaultValue: '"合计"',
      description: "汇总数值的名称，也是表格表头。",
    },
    {
      name: "categoryLabel",
      type: "string",
      defaultValue: '"日期"',
      description: "分类轴名称，用于读数文本与表格表头。",
    },
    {
      name: "showAverage",
      type: "boolean",
      defaultValue: "true",
      description: "是否绘制均值的虚线。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "176",
      description: "绘图区高度，像素。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化汇总、读数与表格中的数值。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 元素。",
    },
  ],
  sparkline: [
    {
      name: "data",
      type: "readonly number[]",
      description: "折线数值，按时间从旧到新。",
    },
    {
      name: "label",
      type: "string",
      description: "序列的可访问名称。",
    },
    {
      name: "value",
      type: "number",
      description: "头部展示的当前值；缺省取最后一个点。",
    },
    {
      name: "change",
      type: "number",
      description:
        "相对上一周期的变化，按小数传入（0.12 读作 12%）；正负决定变化标签的方向与颜色。",
    },
    {
      name: "tone",
      type: '"accent" | "success" | "warning" | "danger"',
      defaultValue: '"accent"',
      description: "线条颜色；状态色同时作用于变化标签。",
    },
    {
      name: "width",
      type: "number",
      defaultValue: "160",
      description: "未测量前首次渲染使用的备用宽度，像素。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "52",
      description: "绘图区高度，像素。",
    },
    {
      name: "labels",
      type: "readonly string[]",
      description: "每个点的标签，显示在提示中并被读数器朗读。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化所有数值；缺省保留最多两位小数。",
    },
    {
      name: "area",
      type: "boolean",
      defaultValue: "true",
      description: "是否填充折线下方的面积。",
    },
    {
      name: "interactive",
      type: "boolean",
      defaultValue: "true",
      description: "启用悬停、拖拽与键盘读数；关闭后只作为静态缩略图。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
  ],
  "donut-chart": [
    {
      name: "data",
      type: "readonly DonutChartDatum[]",
      description:
        "扇区数据 { key, label, value, color? }；value 必须为正数，零与负数会被丢弃。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在数值后的单位。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化中心、图例与表格中的数值。",
    },
    {
      name: "totalLabel",
      type: "string",
      defaultValue: '"合计"',
      description: "无激活扇区时中心的汇总名称。",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "208",
      description: "圆环直径，像素。",
    },
    {
      name: "thickness",
      type: "number",
      defaultValue: "24",
      description: "圆环带宽，像素。",
    },
    {
      name: "groupBelow",
      type: "number",
      defaultValue: "0.04",
      description: "占比低于该值的分类并入「其他」扇区。",
    },
    {
      name: "maxSegments",
      type: "number",
      defaultValue: "6",
      description: "最多绘制的扇区数，包含「其他」。",
    },
    {
      name: "otherLabel",
      type: "string",
      defaultValue: '"其他"',
      description: "汇总小占比的分类名称。",
    },
    {
      name: "activeKey",
      type: "string | null",
      description: "受控的激活扇区 key。",
    },
    {
      name: "defaultActiveKey",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始激活扇区。",
    },
    {
      name: "onActiveChange",
      type: "(key: string | null) => void",
      description: "激活扇区变化时回调。",
    },
    {
      name: "hiddenKeys",
      type: "readonly string[]",
      description: "受控的隐藏分类 key 列表。",
    },
    {
      name: "defaultHiddenKeys",
      type: "readonly string[]",
      defaultValue: "[]",
      description: "非受控时的初始隐藏分类。",
    },
    {
      name: "onHiddenKeysChange",
      type: "(keys: string[]) => void",
      description: "隐藏分类变化时回调。",
    },
    {
      name: "legendAction",
      type: '"toggle" | "select"',
      defaultValue: '"toggle"',
      description: "点击图例行时隐藏该扇区，或将其固定为激活状态。",
    },
    {
      name: "legend",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示图例；关闭后圆环本身承担键盘浏览。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无数据"',
      description: "没有可绘制扇区时的占位文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 元素。",
    },
  ],
  streamgraph: [
    {
      name: "data",
      type: "readonly StreamgraphDatum[]",
      description:
        "时间轴数据点 { key, label, axisLabel?, values }；values 以序列 key 对应数值。",
    },
    {
      name: "series",
      type: "readonly StreamgraphSeriesInput[]",
      description:
        "序列 { key, label, color? }；堆叠顺序中第一个可见序列居中。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在读数后的单位。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "260",
      description: "绘图区高度，像素。",
    },
    {
      name: "offset",
      type: '"wiggle" | "silhouette" | "zero"',
      defaultValue: '"wiggle"',
      description: "堆叠基线：漂移居中、对称轮廓或贴轴。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化读数与表格中的数值。",
    },
    {
      name: "hiddenSeries",
      type: "readonly string[]",
      description: "受控的隐藏序列 key 列表。",
    },
    {
      name: "defaultHiddenSeries",
      type: "readonly string[]",
      description: "非受控时的初始隐藏序列。",
    },
    {
      name: "onHiddenSeriesChange",
      type: "(hidden: string[]) => void",
      description: "序列开关变化时回调。",
    },
    {
      name: "onActiveChange",
      type: "(index: number | null, seriesKey: string | null) => void",
      description: "激活数据点或序列变化时回调。",
    },
    {
      name: "legend",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示序列开关行。",
    },
    {
      name: "directLabels",
      type: "boolean",
      defaultValue: "true",
      description: "空间足够时是否在图层内直接绘制序列名称。",
    },
    {
      name: "categoryLabel",
      type: "string",
      defaultValue: '"日期"',
      description: "分类轴名称，用于说明与隐藏表格。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无该区间的数据"',
      description: "无数据时的占位文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
  ],
  "brush-chart": [
    {
      name: "data",
      type: "readonly BrushChartDatum[]",
      description: "按日期升序排列的点 { date, value }；至少两个点才能绘制。",
    },
    {
      name: "label",
      type: "string",
      description: "整图名称，也是四个键盘滑块的名称前缀。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在提示、朗读与隐藏表格数值后的单位。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化数值。",
    },
    {
      name: "formatTick",
      type: "(value: number) => string",
      description: "格式化纵轴刻度。",
    },
    {
      name: "formatDate",
      type: "(date: Date) => string",
      description: "格式化坐标轴、手柄与朗读中的日期；缺省为中文月日。",
    },
    {
      name: "annotations",
      type: "readonly BrushChartAnnotation[]",
      description: "在主图上用第二序列色和文字标注的注释点。",
    },
    {
      name: "range",
      type: "readonly [number, number]",
      description: "受控窗口，[起点, 终点] 的 epoch 毫秒。",
    },
    {
      name: "defaultRange",
      type: "readonly [number, number]",
      description: "非受控时的初始窗口；缺省为完整区间。",
    },
    {
      name: "onRangeChange",
      type: "(range: [number, number]) => void",
      description: "窗口变化时回调，单位为 epoch 毫秒。",
    },
    {
      name: "minSpan",
      type: "number",
      defaultValue: "604800000",
      description: "窗口最小跨度（终点减起点），毫秒；默认七天。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "240",
      description: "主图高度，像素。",
    },
    {
      name: "overviewHeight",
      type: "number",
      defaultValue: "52",
      description: "概览条高度，像素。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无数据"',
      description: "数据不足时的占位文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 元素。",
    },
  ],
  "waffle-chart": [
    {
      name: "data",
      type: "readonly WaffleCategory[]",
      description: "分类 { key, label, value, color? }；每格代表总体的等分份额。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在数值后的单位。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化图例与表格中的数值。",
    },
    {
      name: "rows",
      type: "number",
      defaultValue: "10",
      description: "网格行数。",
    },
    {
      name: "columns",
      type: "number",
      defaultValue: "10",
      description: "网格列数。",
    },
    {
      name: "accentKey",
      type: "string",
      description: "使用强调色的分类 key；缺省为第一个分类。",
    },
    {
      name: "activeKey",
      type: "string | null",
      description: "受控的激活分类 key。",
    },
    {
      name: "defaultActiveKey",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始激活分类。",
    },
    {
      name: "onActiveChange",
      type: "(key: string | null) => void",
      description: "激活分类变化时回调。",
    },
    {
      name: "legend",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示分类图例。",
    },
    {
      name: "decimals",
      type: "number",
      defaultValue: "0",
      description: "占比文字保留的小数位。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无数据"',
      description: "无数据时的占位文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 元素。",
    },
  ],
  "slope-chart": [
    {
      name: "data",
      type: "readonly SlopeChartDatum[]",
      description: "对比项 { key, label, start, end, color? }；key 跨更新保持不变。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "startLabel",
      type: "string",
      description: "起点一列的标题。",
    },
    {
      name: "endLabel",
      type: "string",
      description: "终点一列的标题。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化标签、提示与表格中的数值。",
    },
    {
      name: "formatChange",
      type: "(change: number, item: SlopeChartDatum) => string",
      description: "格式化带符号的变化量；缺省为带正负号的数字。",
    },
    {
      name: "height",
      type: "number",
      description: "绘图区高度，像素；缺省每行 44。",
    },
    {
      name: "highlightKey",
      type: "string | null",
      defaultValue: "null",
      description: "无激活项时保持强调的项 key。",
    },
    {
      name: "activeKey",
      type: "string | null",
      description: "受控的激活项 key。",
    },
    {
      name: "onActiveChange",
      type: "(key: string | null) => void",
      description: "激活项变化时回调。",
    },
    {
      name: "ranks",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示名次箭头与数字。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无数据"',
      description: "无数据时的占位文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 元素。",
    },
  ],
  gauge: [
    {
      name: "value",
      type: "number",
      description: "当前读数，位于 min 与 max 之间。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "刻度下限。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "刻度上限。",
    },
    {
      name: "label",
      type: "string",
      description: "可访问名称，同时显示在表盘中心。",
    },
    {
      name: "detail",
      type: "string",
      description: "表盘下方的次要说明，例如目标值。",
    },
    {
      name: "tone",
      type: '"accent" | "success" | "warning" | "danger"',
      defaultValue: '"accent"',
      description: "未命中任何阈值区间时使用的颜色。",
    },
    {
      name: "thresholds",
      type: "readonly GaugeThreshold[]",
      description: "阈值区间 { from, tone, label }；按 from 排序后绘制在轨道上并用于匹配读数。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
  ],
  "activity-heatmap": [
    {
      name: "days",
      type: "readonly ActivityHeatmapDay[]",
      description: "按日期从旧到新的记录 { date: 'YYYY-MM-DD', count }；缺失的日期按零处理。",
    },
    {
      name: "label",
      type: "string",
      description: "网格的可访问名称，例如「贡献」。",
    },
    {
      name: "period",
      type: "string",
      description: "显示在总量上方的时间范围，例如 2025 或近 12 个月。",
    },
    {
      name: "unit",
      type: "{ one: string; other: string }",
      defaultValue: '{ one: "次贡献", other: "次贡献" }',
      description: "单次与多次计数的名词。",
    },
    {
      name: "thresholds",
      type: "[number, number, number]",
      description: "1 至 3 级的计数上界；缺省取最繁忙日期的四分位。",
    },
    {
      name: "weekStartsOn",
      type: "0 | 1",
      defaultValue: "0",
      description: "每周起始日：0 为周日，1 为周一。",
    },
    {
      name: "selectedDate",
      type: "string",
      description: "受控的选中日期。",
    },
    {
      name: "onSelectDate",
      type: "(date: string) => void",
      description: "选中日期变化时回调。",
    },
    {
      name: "actions",
      type: "ReactNode",
      description: "标题行右侧的附加操作。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "日期与数字格式化的 locale；默认固定，保证服务端与客户端一致。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
  ],
  "animated-counter": [
    {
      name: "value",
      type: "number",
      description: "要展示的数值。",
    },
    {
      name: "label",
      type: "string",
      description: "数字上方的小标题。",
    },
    {
      name: "prefix",
      type: "string",
      defaultValue: '""',
      description: "数字前的文本，例如货币符号。",
    },
    {
      name: "suffix",
      type: "string",
      defaultValue: '""',
      description: "数字后的文本，例如单位。",
    },
    {
      name: "decimals",
      type: "number",
      defaultValue: "0",
      description: "固定的小数位数，限制在 0 到 8 之间。",
    },
    {
      name: "animateOnView",
      type: "boolean",
      defaultValue: "false",
      description: "首次进入约 60% 可视区时是否从零滚动到目标值。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "分组与小数点的 locale。",
    },
  ],
  ridgeline: [
    {
      name: "series",
      type: "readonly RidgelineSeriesInput[]",
      description: "分布序列 { id, label, values }，自上而下绘制，values 为原始观测值。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加到每个读数后的单位，例如 ms。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "覆盖默认的数值加单位格式化。",
    },
    {
      name: "domain",
      type: "readonly [number, number]",
      description: "共享的横轴范围；缺省为所有观测值的合并范围。",
    },
    {
      name: "overlap",
      type: "number",
      defaultValue: "2.4",
      description: "山脊峰高，以行高为单位。",
    },
    {
      name: "rowHeight",
      type: "number",
      defaultValue: "30",
      description: "两条山脊基线之间的垂直距离，像素。",
    },
    {
      name: "bandwidth",
      type: "number",
      description: "高斯核带宽；缺省按每条序列的 Silverman 规则计算。",
    },
    {
      name: "tint",
      type: "boolean",
      defaultValue: "true",
      description: "是否按中位数着色，由浅到深对应序列色。",
    },
    {
      name: "active",
      type: "string | null",
      description: "受控的抬升序列 id。",
    },
    {
      name: "defaultActive",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始抬升序列。",
    },
    {
      name: "onActiveChange",
      type: "(id: string | null) => void",
      description: "抬升序列变化时回调。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无数据"',
      description: "无有效观测值时的占位文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
  ],
  treemap: [
    {
      name: "data",
      type: "readonly TreemapNode[]",
      description: "树节点 { id, label, value?, color?, children? }；叶子节点使用 value。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化瓦片与表格中的数值。",
    },
    {
      name: "colorLabel",
      type: "string",
      description: "瓦片填充所编码的指标名；省略时按分支与层级着色。",
    },
    {
      name: "formatColor",
      type: "(value: number) => string",
      description: "格式化颜色图例中的指标值。",
    },
    {
      name: "colorDomain",
      type: "readonly [number, number]",
      description: "指标颜色的取值范围；缺省为叶子节点数值范围。",
    },
    {
      name: "focus",
      type: "string | null",
      description: "受控的聚焦节点 id；null 或省略表示根层级。",
    },
    {
      name: "defaultFocus",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始聚焦节点。",
    },
    {
      name: "onFocusChange",
      type: "(id: string | null) => void",
      description: "钻取或返回时回调。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "420",
      description: "绘图区高度，像素。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"暂无数据"',
      description: "无数据时的占位文案。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根 figure 上的类名。",
    },
  ],
  "split-bar": [
    {
      name: "segments",
      type: "readonly SplitSegment[]",
      description: "分段 { id, label, value, color? }；按 value 计算占比与宽度。",
    },
    {
      name: "title",
      type: "ReactNode",
      description: "标题内容。",
    },
    {
      name: "description",
      type: "ReactNode",
      description: "标题下方的补充说明。",
    },
    {
      name: "format",
      type: "Intl.NumberFormatOptions",
      description: "数值格式化选项。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在数值后的单位。",
    },
    {
      name: "totalLabel",
      type: "string",
      defaultValue: '"合计"',
      description: "汇总数值的名称。",
    },
    {
      name: "hidden",
      type: "readonly string[]",
      description: "受控的隐藏分段 id 列表。",
    },
    {
      name: "defaultHidden",
      type: "readonly string[]",
      defaultValue: "[]",
      description: "非受控时的初始隐藏分段。",
    },
    {
      name: "onHiddenChange",
      type: "(hidden: string[]) => void",
      description: "分段显隐变化时回调。",
    },
    {
      name: "legend",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示分段图例。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "数字格式化的 locale。",
    },
    {
      name: "label",
      type: "string",
      description: "根 figure 与条形组的可访问名称；缺省由标题推导。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根节点的内联样式。",
    },
  ],
  "sortable-data-table": [
    {
      name: "rows",
      type: "T[]",
      description: "表格的数据行，泛型 T 是行对象的形状；排序与选择都基于这份数组计算。",
    },
    {
      name: "columns",
      type: "DataColumn<T>[]",
      description:
        "列定义，泛型 T 与 rows 一致；每项含 key、label 与可选的 render、numeric、width，sortable 默认为 true，设为 false 可关闭该列排序。",
    },
    {
      name: "rowKey",
      type: "keyof T | ((row: T) => string)",
      description: "行的唯一键来源，用于排序动画、选择集合与行定位。",
    },
    {
      name: "caption",
      type: "string",
      defaultValue: '"Data table"',
      description: "表格标题，同时作为表格的可访问名称。",
    },
    {
      name: "emptyMessage",
      type: "string",
      defaultValue: '"No rows to show"',
      description: "没有数据时横跨整行显示的文案。",
    },
    {
      name: "defaultSort",
      type: "SortState",
      description: "首次渲染时使用的排序，形如 { key, direction }。",
    },
    {
      name: "onSortChange",
      type: "(sort: SortState) => void",
      description: "点击可排序表头后回传当前排序键与方向。",
    },
    {
      name: "selectable",
      type: "boolean",
      defaultValue: "false",
      description: "增加复选框列、点击行选择，以及带清除操作的计数行。",
    },
    {
      name: "selectedKeys",
      type: "string[]",
      description: "受控的已选行键；传入后选择状态完全跟随外部。",
    },
    {
      name: "defaultSelectedKeys",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时的初始已选行键。",
    },
    {
      name: "onSelectionChange",
      type: "(keys: string[]) => void",
      description: "选择变化时回传已选行键，顺序与当前排序后的行序一致。",
    },
    {
      name: "itemName",
      type: "{ one: string; other: string }",
      defaultValue: '{ one: "row", other: "rows" }',
      description: "计数行里的名词，按数量分单数与复数。",
    },
  ],
  "tree-table": [
    {
      name: "rows",
      type: "TreeTableRow<T>[]",
      description:
        "树形数据行，泛型 T 是行数据的形状；每行含 id、data 与可选的 children、hasChildren。",
    },
    {
      name: "columns",
      type: "TreeTableColumn<T>[]",
      description:
        "列定义，泛型 T 与 rows 一致；每项含 id、header、cell，以及可选的 sortValue、width、align、hideBelow。",
    },
    {
      name: "label",
      type: "string",
      description: "树形表格的无障碍名称。",
    },
    {
      name: "expanded",
      type: "string[]",
      description: "受控的展开行 id 集合。",
    },
    {
      name: "defaultExpanded",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时初始展开的行 id。",
    },
    {
      name: "onExpandedChange",
      type: "(ids: string[]) => void",
      description: "展开集合变化时回调。",
    },
    {
      name: "selectable",
      type: "boolean",
      defaultValue: "false",
      description: "增加复选框列，勾选父行会同时勾选其下所有行。",
    },
    {
      name: "selected",
      type: "string[]",
      description: "受控的已选行 id。",
    },
    {
      name: "defaultSelected",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时初始已选的行 id。",
    },
    {
      name: "onSelectedChange",
      type: "(ids: string[]) => void",
      description: "选择集合变化时回调。",
    },
    {
      name: "sort",
      type: "TreeTableSort | null",
      description:
        "受控排序 { columnId, direction }；只在同一父级内重排兄弟行，层级结构保持不变。",
    },
    {
      name: "defaultSort",
      type: "TreeTableSort | null",
      defaultValue: "null",
      description: "非受控时的初始排序。",
    },
    {
      name: "onSortChange",
      type: "(sort: TreeTableSort | null) => void",
      description: "排序变化时回调，第三次点击同一列回到 null 表示取消排序。",
    },
    {
      name: "loadChildren",
      type: "(row: TreeTableRow<T>) => Promise<TreeTableRow<T>[]>",
      description: "带 hasChildren 的行首次展开时按需加载子行，失败时显示重试行。",
    },
    {
      name: "rowLabel",
      type: "(data: T) => string",
      description: "为复选框命名，例如文件或团队名称。",
    },
    {
      name: "onRowActivate",
      type: "(row: TreeTableRow<T>) => void",
      description: "点击无子行的行，或在其上按 Enter 时触发；父行则切换展开。",
    },
    {
      name: "maxHeight",
      type: "number | string",
      description: "限制高度，标题行固定而表体滚动。",
    },
    {
      name: "emptyState",
      type: "ReactNode",
      description: "没有可见行时显示的内容。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "ref",
      type: "Ref<HTMLDivElement>",
      description: "根节点的引用。",
    },
    {
      name: "collectExpandableIds(rows, loaded?)",
      type: "(rows: TreeTableRow<T>[], loaded?: Record<string, TreeTableRow<T>[]>) => string[]",
      description:
        "一并导出的函数：返回所有可展开且子行已知的行 id；把按需加载得到的子行传进 loaded 也会被计入，用于全部展开。",
    },
  ],
  "tree-view": [
    {
      name: "nodes",
      type: "TreeNode[]",
      description: "树的节点，每项含 id、label 与可选的 children、icon。",
    },
    {
      name: "defaultExpandedIds",
      type: "string[]",
      defaultValue: "[]",
      description: "初始展开的分支 id，仅在非受控时生效。",
    },
    {
      name: "expandedIds",
      type: "string[]",
      description: "受控的展开集合；传入后必须同时处理 onExpandedChange。",
    },
    {
      name: "onExpandedChange",
      type: "(expandedIds: string[]) => void",
      description: "展开集合变化时回调。",
    },
    {
      name: "onSelect",
      type: "(node: TreeNode) => void",
      description: "节点被选中时回调，点击、回车或空格都会触发。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: '"File tree"',
      description: "树的可见名称，读屏进入树时播报。",
    },
  ],
  "reorderable-list": [
    {
      name: "items",
      type: "ReorderableItem[]",
      description: "可拖动的项，每项含 id、title 与可选的 detail 副标题；顺序由这份数组决定。",
    },
    {
      name: "onReorder",
      type: "(items: ReorderableItem[]) => void",
      description: "重排结果，用来把新顺序写回自己的状态。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Reorder items"',
      description: "列表组的可访问名称。",
    },
  ],
  "filter-toolbar": [
    {
      name: "filters",
      type: "FilterChip[]",
      description: "已生效的筛选，每项含 id、label 与可选的 value。",
    },
    {
      name: "onRemove",
      type: "(id: string) => void",
      description: "点击 chip 上的移除按钮时按 id 回调。",
    },
    {
      name: "onClearAll",
      type: "() => void",
      description: "点击 Clear all 时回调；不传时按钮仍会渲染，但不会移除筛选。",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "追加在操作区、Clear all 之前的自定义控件。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Active filters"',
      description: "工具条分组的可访问名称。",
    },
    {
      name: "addFilter",
      type: '{ fields: FilterField[]; onAdd: (filter: FilterChip, field: FilterField) => void; label?: string; align?: "start" | "end" }',
      description: "加入 Add filter 触发器：点开后先选字段再选取值。",
    },
  ],
  "code-block": [
    {
      name: "code",
      type: "string",
      description: "展示与复制的源码。",
    },
    {
      name: "filename",
      type: "string",
      description: "头部显示的文件名，同时进入区块的可访问名称。",
    },
    {
      name: "language",
      type: "string",
      defaultValue: '"tsx"',
      description: "头部语言标签与轻量语法高亮使用的语言标识，大小写与前导点会被归一化。",
    },
    {
      name: "maxLines",
      type: "number",
      description: "超过该行数时折叠，并在原位提供展开其余行的开关。",
    },
  ],
  "json-viewer": [
    {
      name: "data",
      type: "unknown",
      description: "要展示的数据，可以是对象、数组或原始值。",
    },
    {
      name: "rootName",
      type: "string",
      defaultValue: '"root"',
      description: "路径里根节点的名字，例如 root.users[0].name。",
    },
    {
      name: "defaultExpandDepth",
      type: "number",
      defaultValue: "1",
      description: "未传 defaultExpanded 时首次渲染展开到第几层。",
    },
    {
      name: "expanded",
      type: "string[]",
      description: "受控的展开分支路径。",
    },
    {
      name: "defaultExpanded",
      type: "string[]",
      description: "非受控时的初始展开路径，传入后覆盖 defaultExpandDepth。",
    },
    {
      name: "onExpandedChange",
      type: "(paths: string[]) => void",
      description: "展开集合变化时回调。",
    },
    {
      name: "searchable",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示搜索框与匹配计数。",
    },
    {
      name: "query",
      type: "string",
      description: "受控的搜索词。",
    },
    {
      name: "defaultQuery",
      type: "string",
      defaultValue: '""',
      description: "非受控时的初始搜索词。",
    },
    {
      name: "onQueryChange",
      type: "(query: string) => void",
      description: "搜索词变化时回调。",
    },
    {
      name: "pageSize",
      type: "number",
      defaultValue: "50",
      description: "长数组或长对象每页显示的子项数量。",
    },
    {
      name: "copyable",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示复制值与复制路径按钮。",
    },
    {
      name: "onCopy",
      type: "(detail: JsonViewerCopyDetail) => void",
      description: "复制成功后回传 { kind, path, text }，kind 为 value 或 path。",
    },
    {
      name: "onSelect",
      type: "(detail: { path: string; value: unknown; type: JsonValueType }) => void",
      description: "某一行成为当前行时触发。",
    },
    {
      name: "showPath",
      type: "boolean",
      defaultValue: "true",
      description: "是否在树下方显示当前行的路径。",
    },
    {
      name: "maxHeight",
      type: "number | string",
      defaultValue: "420",
      description: "树滚动区域的高度。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"JSON"',
      description: "树的可见名称。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  timeline: [
    {
      name: "events",
      type: "TimelineEvent[]",
      description:
        "活动条目，可乱序传入，最新一条排在最前。每项含 id、at（ISO 字符串或毫秒）、title，可选的 actor、meta、detail、avatar、icon 与 tone。",
    },
    {
      name: "now",
      type: "number",
      description: "计算相对时间与「今天」分组的参考时刻，单位毫秒；传入走动的时钟即可让标签保持新鲜。",
    },
    {
      name: "label",
      type: "string",
      description: "整个活动流的可访问名称。",
    },
    {
      name: "timeZone",
      type: "string",
      defaultValue: '"UTC"',
      description: "分组与时钟时间使用的时区；默认固定，保证服务端与客户端一致。",
    },
    {
      name: "locale",
      type: "string",
      defaultValue: '"en-US"',
      description: "日期与时间标签使用的语言区域。",
    },
    {
      name: "maxHeight",
      type: "number | string",
      description: "滚动区高度；不传时整条流随页面展开，并按页面滚动逐行揭示。",
    },
    {
      name: "scrollToNew",
      type: "boolean",
      defaultValue: "true",
      description: "新条目到达且列表已向下滚动时，滚回顶部并播报这条更新。",
    },
    {
      name: "defaultExpanded",
      type: "string[]",
      description: "初始展开的条目 id；带 detail 的行才可展开。",
    },
    {
      name: "headingLevel",
      type: "2 | 3 | 4 | 5 | 6",
      defaultValue: "3",
      description: "日期标签使用的标题层级，按页面大纲选择。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "comment-thread": [
    {
      name: "comments",
      type: "ThreadComment[]",
      description: "受控的评论树，可含 replies 嵌套；父评论的回复数由子树自动统计。",
    },
    {
      name: "defaultComments",
      type: "ThreadComment[]",
      description: "非受控初始评论树；留空时从这份数据开始，由组件自己维护。",
    },
    {
      name: "onCommentsChange",
      type: "(comments: ThreadComment[], event: CommentThreadEvent) => void",
      description: "评论树变化时回调，第一个参数始终是完整的新树，第二个参数说明变化类型（reply、edit、delete、react）。",
    },
    {
      name: "currentUser",
      type: "CommentAuthor",
      description: "当前读者，决定哪些评论可以就地编辑与删除，以及 composer 的头像。",
    },
    {
      name: "people",
      type: "CommentAuthor[]",
      defaultValue: "评论树里出现的人",
      description: "可以 @提及 的候选人；默认取整条线程里出现过的人。",
    },
    {
      name: "resolved",
      type: "boolean",
      description: "受控的已解决状态；为真时整帖折叠为带计数的 chip。",
    },
    {
      name: "defaultResolved",
      type: "boolean",
      description: "非受控的初始已解决状态。",
    },
    {
      name: "onResolvedChange",
      type: "(resolved: boolean) => void",
      description: "Resolve 或 Reopen 时回调，状态变化同时写入状态区域。",
    },
    {
      name: "title",
      type: "ReactNode",
      description: "卡片头展示的对象名称，例如「Hero headline」。",
    },
    {
      name: "reactions",
      type: "string[]",
      defaultValue: "👍、❤️、🎉、👀、🚀、✅",
      description: "反应选择器提供的表情。",
    },
    {
      name: "placeholder",
      type: "string",
      description: "composer 输入框的占位文案。",
    },
    {
      name: "maxDepth",
      type: "number",
      defaultValue: "2",
      description: "回复的最大层级；更深的回复会挂到允许的最深父评论下。",
    },
    {
      name: "nowLabel",
      type: "string",
      description: "新写评论显示的时间标签。",
    },
    {
      name: "labels",
      type: "CommentThreadLabels",
      description: "全部可见与播报文案；计数与名称是函数，方便按语言处理复数。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "chat-thread": [
    {
      name: "participants",
      type: "ChatParticipant[]",
      description: "会话参与者，每项含 id、name 与可选头像；消息通过 authorId 关联。",
    },
    {
      name: "currentUserId",
      type: "string",
      description: "当前用户的参与者 id，决定消息靠哪一侧、哪些回执与状态需要展示。",
    },
    {
      name: "messages",
      type: "ChatMessage[]",
      description: "受控消息列表，从旧到新；每项可含 text、attachments、reactions 与 status。",
    },
    {
      name: "defaultMessages",
      type: "ChatMessage[]",
      description: "非受控初始消息；发送后组件自行追加。",
    },
    {
      name: "typing",
      type: "string[]",
      description: "正在输入中的参与者 id，显示为「正在输入」指示。",
    },
    {
      name: "readBy",
      type: "Record<string, string>",
      description: "每位参与者已读到的最后一条消息 id；其头像停在该消息下并随回执滑动。",
    },
    {
      name: "onSend",
      type: "(draft: ChatDraft) => void | Promise<void>",
      description: "发送回调，收到文本与待发文件；非受控线程也会自行追加这条消息。",
    },
    {
      name: "onReact",
      type: "(messageId: string, emoji: string) => void",
      description: "选择或取消表情时回调。",
    },
    {
      name: "onRetry",
      type: "(messageId: string) => void",
      description: "失败消息的 Retry 回调。",
    },
    {
      name: "reactions",
      type: "string[]",
      defaultValue: "👍、❤️、😂、🎉、👀、🙏",
      description: "消息反应选择器提供的表情。",
    },
    {
      name: "placeholder",
      type: "string",
      description: "composer 输入框的占位文案。",
    },
    {
      name: "composer",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示 composer。",
    },
    {
      name: "allowAttachments",
      type: "boolean",
      description: "是否显示附件按钮并接受粘贴与拖放。",
    },
    {
      name: "accept",
      type: "string",
      description: "附件按钮允许的文件类型，与 input 的 accept 相同。",
    },
    {
      name: "groupWindow",
      type: "number",
      defaultValue: "300000",
      description: "同一人的消息间隔小于这个毫秒数时合并为一组。",
    },
    {
      name: "locale",
      type: "string",
      description: "日期分隔与时间标签使用的语言区域。",
    },
    {
      name: "label",
      type: "string",
      description: "消息记录的可访问名称。",
    },
    {
      name: "labels",
      type: "ChatThreadLabels",
      description: "全部可见与播报文案，含 composer 的发送、附件与移除文件名称。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "image-compare": [
    {
      name: "before",
      type: "ReactNode",
      description: "原始画面，显示在左（或上）；传入自带 alt 的图片，会被裁切铺满整块。",
    },
    {
      name: "after",
      type: "ReactNode",
      description: "结果画面，显示在右（或下）。",
    },
    {
      name: "position",
      type: "number",
      description: "受控的分隔条位置，按从左（或上）起的百分比计算。",
    },
    {
      name: "defaultPosition",
      type: "number",
      defaultValue: "50",
      description: "非受控初始位置，单位百分比。",
    },
    {
      name: "onPositionChange",
      type: "(position: number) => void",
      description: "拖拽、键盘或双击改变位置时回调。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "vertical 把两张画面上下叠放，并让分隔条动画摆成竖线，当前比例保持不变。",
    },
    {
      name: "labels",
      type: '[string, string] | false',
      defaultValue: '["Before", "After"]',
      description: "两侧角标文案，靠近分隔条时淡出；传 false 隐藏。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Before and after"',
      description: "分隔条的可访问名称。",
    },
    {
      name: "aspectRatio",
      type: "string",
      defaultValue: '"3 / 2"',
      description: "画框比例，写成 CSS aspect-ratio。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  carousel: [
    {
      name: "label",
      type: "string",
      description: "轮播的可访问名称，例如「From the studio」。",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "每个子节点就是一页。",
    },
    {
      name: "index",
      type: "number",
      description: "受控的当前页，与 onIndexChange 配对使用。",
    },
    {
      name: "defaultIndex",
      type: "number",
      defaultValue: "0",
      description: "非受控初始页。",
    },
    {
      name: "onIndexChange",
      type: "(index: number) => void",
      description: "当前页变化时回调。",
    },
    {
      name: "slideSize",
      type: "string",
      defaultValue: '"min(80cqw, 340px)"',
      description: "单页宽度，写成 CSS 长度；用 cqw 表示占轮播宽度的比例。",
    },
    {
      name: "slideLabel",
      type: "(index: number, count: number) => string",
      defaultValue: '"2 of 5"',
      description: "每页与其指示点的可读名称。",
    },
    {
      name: "interval",
      type: "number",
      description:
        "每页停留的毫秒数；提供后出现播放控件，悬停、聚焦与拖动时暂停，reduced motion 下不可用。",
    },
    {
      name: "autoplay",
      type: "boolean",
      defaultValue: "false",
      description: "挂载后立即开始轮播；默认关闭，让动效从阅读者开始。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "card-stack": [
    {
      name: "items",
      type: "T[]",
      description: "卡堆里的条目，泛型 T 是条目形状；按传入顺序从顶层开始决策。",
    },
    {
      name: "getKey",
      type: "(item: T) => string",
      description: "条目的唯一键，用于卡片定位与动画。",
    },
    {
      name: "getLabel",
      type: "(item: T) => string",
      description: "条目的短名称，用在卡片的可访问名称与播报里，例如「Lisbon」。",
    },
    {
      name: "renderCard",
      type: "(item: T) => ReactNode",
      description: "渲染一张卡片的内容。",
    },
    {
      name: "onDecide",
      type: "(item: T, decision: CardDecision) => void",
      description: "卡片被甩出或按钮决策后回调，decision 为 left 或 right。",
    },
    {
      name: "onUndo",
      type: "(item: T, decision: CardDecision) => void",
      description: "撤销上一张决策时回调。",
    },
    {
      name: "onReset",
      type: "() => void",
      description: "整堆重置时回调。",
    },
    {
      name: "labels",
      type: "{ left: string; right: string }",
      defaultValue: '{ left: "Pass", right: "Keep" }',
      description: "两侧动作名称，同时用于按钮与拖动时出现的印章。",
    },
    {
      name: "outcomes",
      type: "{ left: string; right: string }",
      defaultValue: '{ left: "passed", right: "kept" }',
      description: "播报时使用的过去式，例如「skipped」与「shortlisted」。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Cards"',
      description: "整堆卡片的可访问名称。",
    },
    {
      name: "renderEmpty",
      type: "(reset: () => void) => ReactNode",
      description: "全部决策完后的空态；参数是能把所有卡片放回来的函数。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
  ],
  "in-view-title": [
    {
      name: "text",
      type: "string",
      description: "标题文案。逐词类变体按空格拆词，逐字类变体保留原文。",
    },
    {
      name: "variant",
      type: '"word" | "line" | "blur" | "tracking" | "wipe"',
      defaultValue: '"blur"',
      description:
        "揭示样式：word 逐词从裁剪区升起，line 整行上移，blur 由模糊变清晰，tracking 字距由收紧展开，wipe 以柔边遮罩从左擦除。",
    },
    {
      name: "as",
      type: '"h1" | "h2" | "h3"',
      defaultValue: '"h2"',
      description: "渲染的标题层级，保持页面大纲正确。",
    },
    {
      name: "lines",
      type: "string[]",
      description: "line 变体的显式断行；不传时整段文字作为一行揭示。",
    },
    {
      name: "once",
      type: "boolean",
      defaultValue: "true",
      description: "只在首次进入视口时播放；设为 false 则每次进入都重播。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在包裹节点上的类名。",
    },
    {
      name: "id",
      type: "string",
      description: "透传给标题元素，供锚点与 aria-labelledby 引用。",
    },
  ],
  "text-reveal": [
    {
      name: "text",
      type: "string",
      description: "要揭示的句子，用 \\n 指定强制断行；换行处单独成行揭示。",
    },
    {
      name: "as",
      type: '"h1" | "h2" | "h3" | "p"',
      defaultValue: '"h2"',
      description: "渲染的元素；p 从更宽的模糊起步，读起来更接近正文。",
    },
    {
      name: "delay",
      type: "number",
      defaultValue: "0",
      description: "第一个词升起前的等待秒数。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "id",
      type: "string",
      description: "透传给标题或段落元素，供锚点引用。",
    },
  ],
  "text-morph": [
    {
      name: "children",
      type: "string",
      description: "当前标签，保持一到两个词、单行显示，形变只在传入的值之间发生。",
    },
    {
      name: "as",
      type: '"span" | "div" | "p" | "strong" | "h1" | "h2" | "h3"',
      defaultValue: '"span"',
      description: "外层包裹元素；内层字符与宽度由组件自己管理。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在外层元素上的类名。",
    },
    {
      name: "id",
      type: "string",
      description: "透传给外层元素。",
    },
  ],
  "text-shimmer": [
    {
      name: "children",
      type: "string",
      description: "状态文案，保持一行短句；文案变化时新文字在原位升起。",
    },
    {
      name: "active",
      type: "boolean",
      defaultValue: "true",
      description: "为 true 时高光持续扫过，为 false 时高光移出、文字回到实色。",
    },
    {
      name: "duration",
      type: "number",
      defaultValue: "1.8",
      description: "单次扫过所需的秒数，数值越大越平缓。",
    },
    {
      name: "as",
      type: '"span" | "p" | "div" | "h2" | "h3" | "h4"',
      defaultValue: '"span"',
      description: "渲染的元素。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名。",
    },
    {
      name: "id",
      type: "string",
      description: "透传给根节点元素。",
    },
  ],
  "wave-text": [
    {
      name: "children",
      type: "string",
      description: "要播放的文案，建议是标题或一行短句。",
    },
    {
      name: "variant",
      type: '"wave" | "bounce" | "scatter"',
      defaultValue: '"wave"',
      description: "字母的运动形状：wave 沿行滚过、bounce 原地弹跳、scatter 从随机位置散落；切换时只让字母归位，不重播。",
    },
    {
      name: "hover",
      type: "boolean",
      defaultValue: "true",
      description: "指针掠过字母时，从该字母向外扩散一圈涟漪；沿行移动会带起一小段跟随的涌动。触摸设备不触发。",
    },
    {
      name: "playOnView",
      type: "boolean",
      defaultValue: "true",
      description: "首次进入视口时自动播放一次。",
    },
    {
      name: "as",
      type: '"span" | "p" | "h1" | "h2" | "h3"',
      defaultValue: '"span"',
      description: "渲染的外层元素，按页面大纲选择标题层级。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根节点上的类名，字号与字体在这里设置。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "透传给根节点的内联样式。",
    },
    {
      name: "id",
      type: "string",
      description: "透传给根节点元素。",
    },
  ],
  "file-upload": [
    {
      name: "accept",
      type: "string",
      description: "逗号分隔的扩展名或 MIME 类型，支持 image/* 这类通配写法。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用拖放区与文件选择器。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Upload files"',
      description: "拖放区的标题，同时作为可访问名称的一部分。",
    },
    {
      name: "description",
      type: "string",
      defaultValue: '"Drop files here or browse from your device."',
      description: "标题下方的帮助文本，通过 aria-describedby 与拖放区关联。",
    },
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "true",
      description: "允许一次选择多个文件；关闭后新文件会替换原有列表。",
    },
    {
      name: "maxSize",
      type: "number",
      description: "单个文件的最大字节数，超出时保留在列表中并显示错误。",
    },
    {
      name: "value",
      type: "FileUploadItem[]",
      description: "受控文件列表；不传时由组件内部维护。",
    },
    {
      name: "onChange",
      type: "(files: FileUploadItem[]) => void",
      description: "文件新增、删除或校验结果变化时调用。",
    },
    {
      name: "onUpload",
      type: "(file, options) => Promise<void>",
      description:
        "逐文件上传。通过 options.onProgress 回报 0–100，完成后 resolve；remove 或替换时会触发 options.signal 中止。",
    },
  ],
  "command-palette": [
    {
      name: "items",
      type: "CommandItem[]",
      description:
        "可搜索的命令列表。每项包含唯一 id 与 label，可选 description、group、keywords、icon 与 shortcut。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Search commands"',
      description: "搜索输入框的占位文案。",
    },
    {
      name: "onSelect",
      type: "(item: CommandItem) => void",
      description: "点击命令或按 Enter 时调用，参数是原始命令对象。",
    },
    {
      name: "onClose",
      type: "() => void",
      description: "执行命令、搜索词为空时按 Escape，或点击关闭按钮触发。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Command palette"',
      description: "面板与输入框的可访问名称。",
    },
    {
      name: "autoFocus",
      type: "boolean",
      defaultValue: "false",
      description: "挂载后是否立即聚焦搜索输入框。",
    },
  ],
  "notification-center": [
    {
      name: "notifications",
      type: "NotificationItem[]",
      description:
        "初始通知列表。组件挂载后维护自己的副本；每项包含 id、title、time，可选 description、read、tone 与 actor。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Notifications"',
      description: "面板标题与铃铛触发器的可访问名称。",
    },
    {
      name: "onReadChange",
      type: "(item: NotificationItem, read: boolean) => void",
      description: "单条通知或 Mark all read 改变已读状态时调用。",
    },
    {
      name: "onDismiss",
      type: "(item: NotificationItem) => void",
      description: "单条通知被忽略或 Clear read 批量清除时调用。",
    },
    {
      name: "open",
      type: "boolean",
      description: "受控的面板打开状态；不传时由组件内部维护。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      description: "面板打开或关闭时调用。",
    },
    {
      name: "avoidCollisions",
      type: "boolean",
      defaultValue: "true",
      description: "空间不足时让面板翻转或平移以留在视口内。",
    },
  ],
  "status-dot": [
    {
      name: "status",
      type: '"online" | "busy" | "away" | "degraded" | "offline" | (string & {})',
      description: "状态预置，或任意自定义字符串；自定义时用 tone / shape / label 指定外观。",
    },
    {
      name: "label",
      type: "string",
      description: "标签文字。缺省用预置文案；自定义状态则把状态名首字母大写。",
    },
    {
      name: "showLabel",
      type: "boolean",
      defaultValue: "true",
      description: "是否在圆点旁显示标签；为 false 时标签仍以视觉隐藏方式保留给读屏器。",
    },
    {
      name: "tone",
      type: '"success" | "info" | "warning" | "danger" | "neutral"',
      description: "语义色，决定圆点颜色；预置已各自映射一种。",
    },
    {
      name: "shape",
      type: '"dot" | "ring" | "bar" | "moon" | "diamond"',
      description: "标记轮廓；所有形状共用一个元素，切换时原地形变。",
    },
    {
      name: "pulse",
      type: "boolean",
      description: "在线时的缓慢光晕，表示状态是实时的；仅 online 预置默认开启。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "圆点与描边尺寸：8 / 10 / 12px。",
    },
    {
      name: "color",
      type: "string",
      description: "用任意 CSS 颜色代替 tone 色。",
    },
    {
      name: "announce",
      type: "boolean",
      defaultValue: "false",
      description: "状态变化时用 aria-live 礼貌播报，适合单个重要状态，不要用在列表每一行。",
    },
    {
      name: "...props",
      type: "HTMLAttributes<HTMLSpanElement>",
      description: "其余属性透传给外层 span，包括 className 与 style。",
    },
  ],
  "theme-switcher": [
    {
      name: "theme",
      type: '"light" | "dark"',
      description: "当前外观。组件受控：由页面持有主题，并在 onThemeChange 中更新。",
    },
    {
      name: "variant",
      type: '"reveal" | "eclipse" | "split" | "rise"',
      defaultValue: '"reveal"',
      description: "新图标进入的方式：旋转、滑动、中缝展开或升起。",
    },
    {
      name: "onThemeChange",
      type: "(next: Theme, variant: ThemeSwitcherVariant, trigger: HTMLElement) => void",
      description: "切换回调，带回下一个主题、当前变体与触发元素，便于运行页面自己的视图过渡。",
    },
    {
      name: "label",
      type: "string",
      description: "可访问名称；缺省为 Switch to <下一主题> mode。",
    },
    {
      name: "iconOnly",
      type: "boolean",
      defaultValue: "false",
      description: "折叠为方形图标按钮，需要外部提供可访问名称。",
    },
  ],
  "slot-text": [
    {
      name: "value",
      type: "string | number",
      description: "要显示的值。数字经过 format；字符串原样渲染。",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: "数字格式化函数；缺省按 en-US 分组，12480 显示为 12,480。",
    },
    {
      name: "duration",
      type: "number",
      defaultValue: "0.9",
      description: "第一列滚轮滚动秒数，后续列依次叠加 stagger。",
    },
    {
      name: "stagger",
      type: "number",
      defaultValue: "0.07",
      description: "相邻列停下的间隔秒数，从左到右。",
    },
    {
      name: "spins",
      type: "number",
      defaultValue: "1",
      description: "数字落定前额外转的整圈数；0 直接滚到新值。",
    },
    {
      name: "align",
      type: '"start" | "end"',
      description: "长度变化时按哪端对齐；数字默认 end，999 到 1,000 在左侧增长。",
    },
    {
      name: "announce",
      type: "boolean",
      defaultValue: "false",
      description: "新值出现时用 aria-live 礼貌播报。",
    },
    {
      name: "className",
      type: "string",
      description: "附加到根 span 的类名。",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "根 span 的行内样式。",
    },
  ],
  beeswarm: [
    {
      name: "data",
      type: "BeeswarmItem[]",
      description:
        "数据点 { id, label, category, values, groups? }；id 保持稳定，指标或分组变化时圆点会平滑移动到新位置。",
    },
    {
      name: "metrics",
      type: "BeeswarmMetric[]",
      description:
        "可切换的指标 { key, label, scale?, format?, formatTick? }；key 对应每个数据点 values 中的字段。",
    },
    {
      name: "metric",
      type: "string",
      description: "当前指标 key。",
    },
    {
      name: "categories",
      type: "BeeswarmCategory[]",
      description: "分类 { key, label, color? }；key 对应数据点的 category。",
    },
    {
      name: "groupBy",
      type: "string | null",
      defaultValue: "null",
      description: "按数据点 groups 中的字段分行；为 null 时所有点在同一行。",
    },
    {
      name: "groupOrder",
      type: "Record<string, string[]>",
      description: "每个分组字段的行顺序；未列出的分组排在后面。",
    },
    {
      name: "label",
      type: "string",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "brush",
      type: "[number, number] | null",
      description: "受控的刷选区间，按指标值计算。",
    },
    {
      name: "defaultBrush",
      type: "[number, number] | null",
      defaultValue: "null",
      description: "非受控时的初始刷选区间。",
    },
    {
      name: "onBrushChange",
      type: "(range: [number, number] | null, selected: BeeswarmItem[]) => void",
      description: "刷选变化时回调，同时给出区间与选中的数据点。",
    },
    {
      name: "hiddenCategories",
      type: "string[]",
      description: "受控的隐藏分类 key 列表。",
    },
    {
      name: "defaultHiddenCategories",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时的初始隐藏分类。",
    },
    {
      name: "onHiddenCategoriesChange",
      type: "(hidden: string[]) => void",
      description: "点击图例切换分类时回调。",
    },
    {
      name: "summarize",
      type: "(items: BeeswarmItem[], brushed: boolean) => string",
      description: "自定义摘要文案。刷选时传入选中的数据点和 true，否则传入全部可见数据点和 false。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "340",
      description: "绘图区高度，像素。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"Nothing to show"',
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  "cart-fly": [
    {
      name: "count",
      type: "number",
      description: "受控的购物车数量。",
    },
    {
      name: "defaultCount",
      type: "number",
      defaultValue: "0",
      description: "非受控时的初始数量。",
    },
    {
      name: "onCountChange",
      type: "(count: number) => void",
      description: "数量变化时回调。",
    },
    {
      name: "onAdd",
      type: "(item: CartFlyItem) => void",
      description: "飞入副本落点并更新数量后回调，参数为被加入的商品。",
    },
    {
      name: "countLabel",
      type: "(count: number) => string",
      description: "把数量格式化为读屏文案，例如“购物车 3 件商品”。",
    },
    {
      name: "...props",
      type: "HTMLAttributes",
      description: "其余 HTML 属性透传给根容器。",
    },
  ],
  "chord-diagram": [
    {
      name: "groups",
      type: "ChordGroup[]",
      description: "沿圆环顺序排列的分组 { id, label, category? }。",
    },
    {
      name: "matrix",
      type: "number[][]",
      description: "matrix[i][j] 表示 groups[i] 流向 groups[j] 的数值；对角线忽略。",
    },
    {
      name: "label",
      type: "string",
      description: "描述流动内容，用作图表名称、摘要与数据表标题。",
    },
    {
      name: "categories",
      type: "ChordCategory[]",
      description: "分组色板 { id, label }；对应 groups 的 category。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化读数、提示与表格中的数值。",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "380",
      description: "最大直径，像素；容器更窄时自动缩小。",
    },
    {
      name: "active",
      type: "string | null",
      description: "受控的隔离分组 id；设置后只突出与该组相关的弦。",
    },
    {
      name: "defaultActive",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始隔离分组。",
    },
    {
      name: "onActiveChange",
      type: "(id: string | null) => void",
      description: "悬停或键盘切换分组时回调。",
    },
    {
      name: "legend",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示分组图例及各组发出的总量。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"No flows yet"',
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  "data-grid": [
    {
      name: "columns",
      type: "DataGridColumn[]",
      description:
        "列定义 { key, header, width?, type?, options?, pinned?, editable?, aggregate?, render? 等 }。render(value, row, display) 可在单元格中显示头像等自定义内容；复制和导出仍使用格式化文本。",
    },
    {
      name: "label",
      type: "string",
      description: "表格与导出文件的可访问名称。",
    },
    {
      name: "rows",
      type: "DataGridRow[]",
      description: "受控行数据；省略时由表格自己维护编辑结果。",
    },
    {
      name: "defaultRows",
      type: "DataGridRow[]",
      defaultValue: "[]",
      description: "非受控时的初始行数据。",
    },
    {
      name: "onRowsChange",
      type: "(rows: DataGridRow[]) => void",
      description: "行数据变化（编辑、粘贴、删除）时回调。",
    },
    {
      name: "dataSource",
      type: "DataGridDataSource",
      description: "服务端模式：按块请求行、排序、筛选与搜索。",
    },
    {
      name: "sort",
      type: "DataGridSort[]",
      description: "受控的多列排序。",
    },
    {
      name: "defaultSort",
      type: "DataGridSort[]",
      defaultValue: "[]",
      description: "非受控时的初始排序。",
    },
    {
      name: "onSortChange",
      type: "(sort: DataGridSort[]) => void",
      description: "排序变化时回调。",
    },
    {
      name: "filters",
      type: "DataGridFilters",
      description: "受控的列筛选。",
    },
    {
      name: "defaultFilters",
      type: "DataGridFilters",
      defaultValue: "{}",
      description: "非受控时的初始筛选。",
    },
    {
      name: "onFiltersChange",
      type: "(filters: DataGridFilters) => void",
      description: "筛选变化时回调。",
    },
    {
      name: "search",
      type: "string",
      description: "受控的全局搜索词。",
    },
    {
      name: "defaultSearch",
      type: "string",
      defaultValue: '""',
      description: "非受控时的初始搜索词。",
    },
    {
      name: "onSearchChange",
      type: "(search: string) => void",
      description: "搜索词变化时回调。",
    },
    {
      name: "selectedIds",
      type: "string[]",
      description: "受控的选中行 id。",
    },
    {
      name: "defaultSelectedIds",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时的初始选中行。",
    },
    {
      name: "onSelectionChange",
      type: "(ids: string[]) => void",
      description: "选中行变化时回调。",
    },
    {
      name: "hiddenColumns",
      type: "string[]",
      description: "受控的隐藏列 key。",
    },
    {
      name: "defaultHiddenColumns",
      type: "string[]",
      defaultValue: "[]",
      description: "非受控时的初始隐藏列。",
    },
    {
      name: "onHiddenColumnsChange",
      type: "(keys: string[]) => void",
      description: "列显隐变化时回调。",
    },
    {
      name: "pinnedColumns",
      type: "Record<string, DataGridPin>",
      description: "受控的列固定状态：left、right 或 null。",
    },
    {
      name: "defaultPinnedColumns",
      type: "Record<string, DataGridPin>",
      description: "非受控时的初始列固定状态。",
    },
    {
      name: "onPinnedColumnsChange",
      type: "(columns: Record<string, DataGridPin>) => void",
      description: "列固定状态变化时回调。",
    },
    {
      name: "density",
      type: "DataGridDensity",
      description: "受控的行密度。",
    },
    {
      name: "defaultDensity",
      type: "DataGridDensity",
      defaultValue: '"comfortable"',
      description: "非受控时的初始行密度。",
    },
    {
      name: "onDensityChange",
      type: "(density: DataGridDensity) => void",
      description: "行密度变化时回调。",
    },
    {
      name: "groupBy",
      type: "string | null",
      description: "受控的分组列 key；为 null 时不分组。",
    },
    {
      name: "defaultGroupBy",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始分组列。",
    },
    {
      name: "onGroupByChange",
      type: "(key: string | null) => void",
      description: "分组变化时回调。",
    },
    {
      name: "rowNumbers",
      type: "boolean",
      defaultValue: "true",
      description: "显示行号列。",
    },
    {
      name: "selectable",
      type: "boolean",
      defaultValue: "true",
      description: "显示行选择框并允许范围选择。",
    },
    {
      name: "editable",
      type: "boolean",
      defaultValue: "true",
      description: "允许双击编辑、粘贴和拖动填充柄。",
    },
    {
      name: "showToolbar",
      type: "boolean",
      defaultValue: "true",
      description: "显示搜索、筛选、分组与列设置工具条。",
    },
    {
      name: "showFooter",
      type: "boolean",
      defaultValue: "true",
      description: "显示行数与聚合汇总页脚。",
    },
    {
      name: "maxHeight",
      type: "number",
      defaultValue: "520",
      description: "滚动区域最大高度，像素。",
    },
    {
      name: "overscanRows",
      type: "number",
      defaultValue: "6",
      description: "虚拟化时上下额外渲染的行数。",
    },
    {
      name: "overscanColumns",
      type: "number",
      defaultValue: "240",
      description: "虚拟化时左右额外渲染的像素。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"No rows to show"',
      description: "无数据时的占位文案。",
    },
    {
      name: "loadingLabel",
      type: "string",
      defaultValue: '"Loading rows"',
      description: "加载中的播报文案。",
    },
    {
      name: "error",
      type: "string | null",
      description: "错误文案；设置后用错误状态替换表格。",
    },
    {
      name: "exportFileName",
      type: "string",
      description: "导出 CSV、JSON 或 XLSX 时使用的文件名。",
    },
    {
      name: "onDeleteRows",
      type: "(ids: string[]) => void",
      description: "删除选中行时回调，参数为行 id。",
    },
    {
      name: "onExport",
      type: "(format: DataGridExportFormat, rows: DataGridRow[]) => void",
      description: "导出时回调，参数为格式与当前行数据。",
    },
    {
      name: "rowLabel",
      type: "(row: DataGridRow, index: number) => string",
      description: "生成每行可访问名称的函数。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根容器上的类名。",
    },
  ],
  "funnel-chart": [
    {
      name: "stages",
      type: "FunnelStage[]",
      description:
        "漏斗阶段 { key, label, value?, values? }；values 按分段 key 提供数值。",
    },
    {
      name: "segments",
      type: "FunnelSegment[]",
      description: "分段 { key, label }，用于 total 与 split 视图。",
    },
    {
      name: "label",
      type: "string",
      description: "描述统计对象，用作图表名称、摘要、提示与表格标题。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在数值后的单位。",
    },
    {
      name: "view",
      type: '"total" | "split" | string',
      defaultValue: '"total"',
      description: "视图：total 合并为单带，split 按分段拆分，也可传单个分段 key。",
    },
    {
      name: "flow",
      type: "boolean",
      defaultValue: "true",
      description: "是否在漏斗中流动粒子。",
    },
    {
      name: "orientation",
      type: '"auto" | "horizontal" | "vertical"',
      defaultValue: '"auto"',
      description: "布局方向：auto 按容器宽度决定，或强制 horizontal / vertical。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "200",
      description: "水平模式下漏斗区域厚度，像素。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化提示与表格中的数值。",
    },
    {
      name: "activeIndex",
      type: "number | null",
      description: "受控的聚焦步骤索引。",
    },
    {
      name: "defaultActiveIndex",
      type: "number | null",
      defaultValue: "null",
      description: "非受控时的初始聚焦步骤。",
    },
    {
      name: "onActiveChange",
      type: "(index: number | null) => void",
      description: "聚焦步骤变化时回调。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"No data"',
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  "quantity-morph": [
    {
      name: "value",
      type: "number",
      description: "受控数量；为 0 或低于最小值时显示 Add 按钮。",
    },
    {
      name: "defaultValue",
      type: "number",
      defaultValue: "0",
      description: "非受控时的初始数量，默认 0。",
    },
    {
      name: "onValueChange",
      type: "(value: number) => void",
      description: "数量变化时回调。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "1",
      description: "最小数量。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "10",
      description: "最大数量。",
    },
    {
      name: "step",
      type: "number",
      defaultValue: "1",
      description: "每次加减的步长。",
    },
    {
      name: "removable",
      type: "boolean",
      defaultValue: "true",
      description: "在最小值时按减号移除商品，而不是拒绝操作。",
    },
    {
      name: "name",
      type: "string",
      description: "表单字段名；数量大于 0 时通过隐藏 input 提交。",
    },
    {
      name: "addLabel",
      type: "string",
      defaultValue: '"Add"',
      description: "空闲状态的按钮文案。",
    },
    {
      name: "limitMessage",
      type: "string",
      description: "到达上下限时播报的提示文案。",
    },
    {
      name: "onRefuse",
      type: "(reason: \"min\" | \"max\") => void",
      description: "因上下限拒绝操作时回调，参数为 min 或 max。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Quantity"',
      description: "数量输入的可访问名称。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description: "控件尺寸：sm、md 或 lg。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个数量控件。",
    },
    {
      name: "ref",
      type: "Ref<HTMLDivElement>",
      description: "转发到根容器的 ref。",
    },
    {
      name: "...props",
      type: "HTMLAttributes",
      description: "其余 HTML 属性透传给根容器。",
    },
  ],
  "race-bar-chart": [
    {
      name: "items",
      type: "RaceBarItem[]",
      description: "参赛条目 { id, label, group? }。",
    },
    {
      name: "frames",
      type: "RaceBarFrame[]",
      description: "时间帧 { period, values }；values 按条目 id 给出当前值。",
    },
    {
      name: "label",
      type: "string",
      description: "描述排名对象，用作图表名称、摘要和数据表标题。",
    },
    {
      name: "groups",
      type: "RaceBarGroup[]",
      description: "分组 { id, label }，用于条形着色与图例。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化条形末端数值与提示。",
    },
    {
      name: "formatTick",
      type: "(value: number) => string",
      description: "格式化刻度与辅助文本。",
    },
    {
      name: "bars",
      type: "number",
      defaultValue: "8",
      description: "同时显示的条形数量。",
    },
    {
      name: "frame",
      type: "number",
      description: "受控的当前帧索引。",
    },
    {
      name: "defaultFrame",
      type: "number",
      defaultValue: "0",
      description: "非受控时的初始帧。",
    },
    {
      name: "onFrameChange",
      type: "(index: number) => void",
      description: "帧变化时回调。",
    },
    {
      name: "playing",
      type: "boolean",
      description: "受控的播放状态。",
    },
    {
      name: "defaultPlaying",
      type: "boolean",
      defaultValue: "false",
      description: "非受控时的初始播放状态。",
    },
    {
      name: "onPlayingChange",
      type: "(playing: boolean) => void",
      description: "播放与暂停切换时回调。",
    },
    {
      name: "autoPlay",
      type: "boolean",
      defaultValue: "true",
      description: "首次进入视口时自动播放。",
    },
    {
      name: "frameDuration",
      type: "number",
      defaultValue: "1400",
      description: "每帧停留的毫秒数。",
    },
    {
      name: "loop",
      type: "boolean",
      defaultValue: "false",
      description: "播放结束后是否循环。",
    },
    {
      name: "highlight",
      type: "string",
      description: "需要强调标签与数值的条目 id。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  "radar-chart": [
    {
      name: "axes",
      type: "RadarAxis[]",
      description: "从顶部顺时针排列的指标轴；支持 3 至 8 个。",
    },
    {
      name: "series",
      type: "RadarSeries[]",
      description: "最多三个对比档案；额外档案仍保留在隐藏表格中但不绘制。",
    },
    {
      name: "label",
      type: "string",
      description: "描述对比对象，用作图表名称、摘要和数据表标题。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "所有轴的默认最大值；单轴可通过 axis.max 覆盖。",
    },
    {
      name: "rings",
      type: "number",
      defaultValue: "4",
      description: "同心参考环数量。",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "DEFAULT_SIZE",
      description: "最大网格直径，像素；容器更窄时自动缩小。",
    },
    {
      name: "formatValue",
      type: "(value: number, axis: RadarAxis) => string",
      description: "格式化提示与表格中的数值，参数包含所属轴。",
    },
    {
      name: "activeAxis",
      type: "string | null",
      description: "受控的聚焦轴 key。",
    },
    {
      name: "defaultActiveAxis",
      type: "string | null",
      defaultValue: "null",
      description: "非受控时的初始聚焦轴。",
    },
    {
      name: "onActiveAxisChange",
      type: "(key: string | null) => void",
      description: "聚焦轴变化时回调。",
    },
    {
      name: "legend",
      type: "boolean",
      defaultValue: "true",
      description: "显示档案名称与线型图例。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"No data"',
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  "realtime-stream": [
    {
      name: "points",
      type: "RealtimeStreamPoint[]",
      description: "按时间升序的读数 { t, value, anomaly? }；新读数会把可见窗口向前滚动。",
    },
    {
      name: "label",
      type: "string",
      description: "描述测量对象，用作图表、控件与隐藏表格名称。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "追加在读数后的单位。",
    },
    {
      name: "windowMs",
      type: "number",
      defaultValue: "30000",
      description: "可见时间跨度，毫秒。",
    },
    {
      name: "interval",
      type: "number",
      defaultValue: "1000",
      description: "读数之间的预期毫秒数，用于滚动节奏与时间刻度。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "200",
      description: "绘图区高度，像素。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化读数与提示中的数值。",
    },
    {
      name: "formatTime",
      type: "(timestamp: number) => string",
      description: "格式化时间刻度。",
    },
    {
      name: "paused",
      type: "boolean",
      description: "受控的暂停状态。",
    },
    {
      name: "defaultPaused",
      type: "boolean",
      defaultValue: "false",
      description: "非受控时的初始暂停状态。",
    },
    {
      name: "onPausedChange",
      type: "(paused: boolean) => void",
      description: "暂停状态变化时回调。",
    },
    {
      name: "pauseOnHover",
      type: "boolean",
      defaultValue: "true",
      description: "指针停在图上时冻结视图，方便读数。",
    },
    {
      name: "min",
      type: "number",
      description: "固定数值轴下端。",
    },
    {
      name: "max",
      type: "number",
      description: "固定数值轴上端。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"Waiting for readings"',
      description: "尚无读数时的占位文案。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  "sankey-flow": [
    {
      name: "nodes",
      type: "SankeyNode[]",
      description: "节点 { id, label, column? }，按列内堆叠顺序排列。",
    },
    {
      name: "links",
      type: "SankeyLink[]",
      description: "流带 { source, target, value }，连接两个节点 id。",
    },
    {
      name: "label",
      type: "string",
      description: "图表名称、摘要与隐藏表格标题。",
    },
    {
      name: "columns",
      type: "string[]",
      description: "每列上方显示的阶段名称。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '""',
      description: "数值单位。",
    },
    {
      name: "totalLabel",
      type: "string",
      defaultValue: '"the total"',
      description: "首列合计的名称，用于占比文案。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化读数、提示与表格中的数值。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "340",
      description: "绘图区高度，像素。",
    },
    {
      name: "particles",
      type: "boolean",
      description: "受控的粒子流动开关。",
    },
    {
      name: "defaultParticles",
      type: "boolean",
      defaultValue: "true",
      description: "非受控时的初始粒子状态。",
    },
    {
      name: "onParticlesChange",
      type: "(on: boolean) => void",
      description: "粒子开关变化时回调。",
    },
    {
      name: "particleToggle",
      type: "boolean",
      defaultValue: "true",
      description: "显示内置的 Flow 切换按钮。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"No flows yet"',
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  sunburst: [
    {
      name: "data",
      type: "SunburstNode",
      description: "根节点 { id, label, value?, children? }；分支总量自动由子节点求和。",
    },
    {
      name: "label",
      type: "string",
      description: "图表名称、摘要与隐藏表格标题。",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description: "格式化中心读数、提示与表格中的数值。",
    },
    {
      name: "depth",
      type: "number",
      defaultValue: "3",
      description: "中心同时可见的环数。",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "340",
      description: "最大直径，像素。",
    },
    {
      name: "focus",
      type: "string",
      description: "受控的聚焦节点 id。",
    },
    {
      name: "defaultFocus",
      type: "string",
      description: "非受控时的初始聚焦节点。",
    },
    {
      name: "onFocusChange",
      type: "(id: string) => void",
      description: "点击扇区或面包屑时回调新的聚焦节点 id。",
    },
    {
      name: "legend",
      type: "boolean",
      defaultValue: "true",
      description: "显示顶层分类图例。",
    },
    {
      name: "emptyLabel",
      type: "string",
      defaultValue: '"No data yet"',
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      type: "Ref<HTMLElement>",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      type: "string",
      description: "追加在根元素上的类名。",
    },
  ],
  "action-morph": [
    { name: "actions", type: "ActionMorphAction[]", description: "快捷操作列表，每项包含 id、标签、图标、可选快捷键与表单字段。" },
    { name: "label", type: "string", defaultValue: '"New"', description: "悬浮按钮的静止标签。" },
    { name: "onSubmit", type: "(submission: ActionMorphSubmission) => void | Promise<unknown>", description: "内联表单提交时调用，返回 Promise 时显示处理中。" },
    { name: "corner", type: '"end" | "start"', defaultValue: '"end"', description: "按钮锚定的水平角落。" },
    { name: "resetAfter", type: "number", description: "成功后返回静止状态的毫秒数，0 表示不自动返回。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "activity-rings": [
    { name: "metrics", type: "{ id: string; label: string; unit: string; goal: number; color?: string }[]", description: "同心环对应的目标，按顺序由外向内排列。" },
    { name: "days", type: "{ id: string; label: string; short: string; values: Record<string, number> }[]", description: "一周的数值集合，每个值按 metric id 提供。" },
    { name: "day", type: "string", description: "受控的当前日期 id。" },
    { name: "defaultDay", type: "string", description: "非受控初始日期 id。" },
    { name: "onDayChange", type: "(day: string) => void", description: "日期切换回调。" },
    { name: "focused", type: "string | null", description: "受控的高亮指标 id。" },
    { name: "defaultFocused", type: "string | null", description: "非受控初始高亮指标 id。" },
    { name: "onFocusedChange", type: "(metric: string | null) => void", description: "高亮指标变化回调。" },
    { name: "onRingClose", type: "(metric: string, day: string) => void", description: "某指标首次越过目标值时触发。" },
    { name: "label", type: "string", defaultValue: '"Activity"', description: "图表可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "booking-pill": [
    { name: "venue", type: "string", description: "场馆或服务名称。" },
    { name: "venueDetail", type: "string", description: "场馆的第二行说明。" },
    { name: "startDate", type: "string", description: "日期条的起始日期，格式为 YYYY-MM-DD。" },
    { name: "days", type: "number", defaultValue: "14", description: "日期条覆盖的天数。" },
    { name: "times", type: "string[]", description: "可选时间列表。" },
    { name: "isAvailable", type: "(date: string, time: string, partySize: number) => boolean", description: "判断某个日期、时间与人数是否可订。" },
    { name: "preferredTime", type: "string", defaultValue: '"19:30"', description: "优先展示的时间。" },
    { name: "minPartySize", type: "number", defaultValue: "1", description: "最小人数。" },
    { name: "maxPartySize", type: "number", defaultValue: "8", description: "最大人数。" },
    { name: "defaultPartySize", type: "number", defaultValue: "2", description: "初始人数。" },
    { name: "defaultSelectedIndex", type: "number", defaultValue: "0", description: "打开日期步时默认选中的日期索引。" },
    { name: "onConfirm", type: "(booking: { date: string; time: string; partySize: number }) => void", description: "确认预订时回调。" },
    { name: "onStepChange", type: '(step: "start" | "party" | "date" | "time" | "confirm" | "done") => void', description: "步骤变化回调。" },
    { name: "hourCycle", type: "12 | 24", defaultValue: "12", description: "时间显示采用 12 或 24 小时制。" },
    { name: "locale", type: "string", defaultValue: '"en-US"', description: "月份、星期与日期标签使用的区域设置。" },
    { name: "label", type: "string", description: "控件的可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "branch-graph": [
    { name: "commits", type: "{ id: string; hash: string; message: string; body?: string; branch: string; parents?: string[]; author?: string; authorAvatar?: string; time?: string; additions?: number; deletions?: number; files?: number }[]", description: "提交记录，按从新到旧排列；可附带增删行数与文件数用于悬停详情。" },
    { name: "branches", type: "{ name: string; color?: string }[]", description: "分支名称与可选车道颜色。" },
    { name: "pullRequest", type: "{ number: number; title: string; branch: string }", description: "拉取请求的标题信息。" },
    { name: "strategy", type: '"open" | "merge" | "rebase" | "squash"', description: "受控的合并策略。" },
    { name: "defaultStrategy", type: '"open" | "merge" | "rebase" | "squash"', defaultValue: '"open"', description: "非受控初始策略。" },
    { name: "onStrategyChange", type: "(strategy) => void", description: "策略变化回调。" },
    { name: "strategies", type: '("open" | "merge" | "rebase" | "squash")[]', description: "可选的策略集合。" },
    { name: "title", type: "string", description: "面板标题。" },
    { name: "ahead", type: "number", description: "覆盖页脚的领先提交数。" },
    { name: "behind", type: "number", description: "覆盖页脚的落后提交数。" },
    { name: "autoplay", type: "boolean", defaultValue: "false", description: "自动轮流预览各策略。" },
    { name: "speed", type: "number", defaultValue: "1", description: "动画速度倍率。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "暂停所有动画。" },
    { name: "accent", type: "string", description: "强调色。" },
    { name: "label", type: "string", description: "图表可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "card-mirror-form": [
    { name: "title", type: "string", defaultValue: '"Pay with card"', description: "表单标题；传空字符串可省略。" },
    { name: "issuer", type: "string", defaultValue: '"Fieldnote"', description: "卡片上印制的发行方名称。" },
    { name: "submitLabel", type: "string", defaultValue: '"Pay $48.00"', description: "提交按钮文案，建议包含金额。" },
    { name: "pendingLabel", type: "string", defaultValue: '"Processing"', description: "处理中显示的文案。" },
    { name: "successLabel", type: "string", defaultValue: '"Paid"', description: "支付成功显示的文案。" },
    { name: "namePlaceholder", type: "string", defaultValue: '"Your name"', description: "持卡人姓名为空时的占位。" },
    { name: "defaultValues", type: "Partial<{ number: string; name: string; expiry: string; cvc: string }>", description: "初始字段值。" },
    { name: "onSubmit", type: "(card: CardMirrorSubmit) => void | Promise<unknown>", description: "校验通过后调用；返回 Promise 展示处理中、成功与失败。" },
    { name: "onBrandChange", type: "(brand: CardBrand) => void", description: "识别到的卡组织变化时回调。" },
    { name: "testCards", type: "CardMirrorTestCard[]", description: "测试卡按钮，按位输入以播放完整动画。" },
    { name: "maskNumber", type: "boolean", defaultValue: "true", description: "失去焦点时把卡号中间位显示为圆点。" },
    { name: "tilt", type: "boolean", defaultValue: "true", description: "卡片是否随指针倾斜。" },
    { name: "speed", type: "number", defaultValue: "1", description: "测试卡输入速度倍率。" },
    { name: "accent", type: "string", description: "聚焦镜片与强调色。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "card-to-article": [
    { name: "items", type: "ArticleItem[]", description: "故事卡片数据，包含标题、摘要、图片与正文。" },
    { name: "value", type: "string | null", description: "受控的当前文章 id。" },
    { name: "defaultValue", type: "string | null", description: "非受控初始文章 id。" },
    { name: "onValueChange", type: "(id: string | null) => void", description: "文章打开或关闭时回调。" },
    { name: "aspectRatio", type: "number", defaultValue: "1.33", description: "卡片封面图的宽高比。" },
    { name: "closeLabel", type: "string", defaultValue: '"Close"', description: "关闭按钮的可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "celebrate-button": [
    { name: "children", type: "ReactNode", description: "按钮初始标签。" },
    { name: "onAction", type: "() => void | Promise<unknown>", description: "按下时执行；返回 Promise 时显示处理中。" },
    { name: "status", type: '"idle" | "pending" | "success" | "error"', description: "受控状态。" },
    { name: "onStatusChange", type: "(status: CelebrateStatus) => void", description: "状态变化回调。" },
    { name: "successLabel", type: "ReactNode", defaultValue: '"Done"', description: "成功后的标签。" },
    { name: "pendingLabel", type: "ReactNode", description: "处理中标签。" },
    { name: "errorLabel", type: "ReactNode", description: "失败标签。" },
    { name: "resetAfter", type: "number", defaultValue: "4000", description: "成功后自动复位的毫秒数。" },
    { name: "cooldown", type: "number", defaultValue: "800", description: "两次彩纸爆发之间的最短间隔。" },
    { name: "colors", type: "string[]", description: "彩纸颜色集合。" },
    { name: "particles", type: "number", defaultValue: "28", description: "每次爆发的粒子数量。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "code-magic-move": [
    { name: "steps", type: "{ code: string; title: string; description?: string; filename?: string }[]", description: "按顺序展示的代码版本。" },
    { name: "language", type: "string", defaultValue: '"tsx"', description: "轻量语法高亮的语言标识。" },
    { name: "filename", type: "string", defaultValue: '"save-button.tsx"', description: "头部显示的文件名。" },
    { name: "value", type: "number", description: "受控的当前步骤索引。" },
    { name: "defaultValue", type: "number", defaultValue: "0", description: "非受控初始步骤。" },
    { name: "onValueChange", type: "(index: number) => void", description: "开始切换到新步骤时回调。" },
    { name: "autoPlay", type: "boolean", defaultValue: "true", description: "自动轮播各步骤并循环。" },
    { name: "interval", type: "number", defaultValue: "3.2", description: "每步停留的秒数。" },
    { name: "speed", type: "number", defaultValue: "1", description: "每次过渡的速度倍率。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "暂停自动播放，手动步骤仍可动画。" },
    { name: "accent", type: "string", description: "光标、变更行与激活圆点的强调色。" },
    { name: "label", type: "string", defaultValue: '"Code walkthrough"', description: "区域可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "control-center": [
    { name: "focusModes", type: "{ id: string; label: string; icon: LucideIcon; description?: string; defaultMinutes?: number }[]", description: "专注模式列表；defaultMinutes 是打开详情时的初始时长。" },
    { name: "channels", type: "{ id: string; label: string; description?: string; defaultOn?: boolean }[]", description: "可开关的频道列表。" },
    { name: "people", type: "{ id: string; name: string; avatar: string }[]", description: "快捷查看的成员。" },
    { name: "defaultVolume", type: "number", defaultValue: "0.6", description: "初始音量 0 到 1。" },
    { name: "defaultTextSize", type: "number", defaultValue: "0.5", description: "初始显示大小 0 到 1。" },
    { name: "formatTime", type: "(date: Date) => string", description: "当前时间的格式化函数。" },
    { name: "onStateChange", type: "(state) => void", description: "任意设置变化时回调。" },
    { name: "label", type: "string", defaultValue: '"Control center"', description: "面板可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "cover-flow": [
    { name: "items", type: "{ id: string; title: string; subtitle?: string; image?: string; color?: string; meta?: string; imagePosition?: string; alt?: string }[]", description: "封面数据；没有图片时可使用 color。" },
    { name: "label", type: "string", description: "轨道可访问名称。" },
    { name: "index", type: "number", description: "受控的当前索引。" },
    { name: "defaultIndex", type: "number", defaultValue: "0", description: "非受控初始索引。" },
    { name: "onIndexChange", type: "(index: number) => void", description: "索引变化回调。" },
    { name: "renderCaption", type: "(item, index) => ReactNode", description: "自定义当前项的说明。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "cursor-trail-draw": [
    { name: "label", type: "string", defaultValue: '"Whiteboard"', description: "白板标题与可访问名称。" },
    { name: "colors", type: "WhiteboardColor[]", description: "工具栏中的墨色，第一项默认选中。" },
    { name: "defaultTool", type: '"pen" | "laser"', defaultValue: '"pen"', description: "初始工具。" },
    { name: "defaultSnap", type: "boolean", defaultValue: "true", description: "是否把粗略图形吸附为干净形状。" },
    { name: "size", type: "number", defaultValue: "4", description: "半压力时的笔宽（CSS 像素）。" },
    { name: "smoothing", type: "number", defaultValue: "0.5", description: "墨迹跟随指针的平滑程度，0 到 1。" },
    { name: "laserFade", type: "number", defaultValue: "700", description: "激光轨迹淡出的毫秒数。" },
    { name: "intro", type: "boolean", defaultValue: "true", description: "首次进入视口时播放一段简短示范。" },
    { name: "speed", type: "number", defaultValue: "1", description: "吸附、激光与示范的速度倍率。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "停止所有动画，绘制仍可用。" },
    { name: "accent", type: "string", description: "强调墨色、激光与选中工具的 CSS 颜色。" },
    { name: "hint", type: "string", defaultValue: '"Draw a rough circle, box or line. It snaps clean."', description: "空板时的提示文案，空字符串可隐藏。" },
    { name: "onChange", type: "(items: WhiteboardItem[]) => void", description: "每次落笔、吸附、撤销或清空后回调。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "data-flow": [
    { name: "sources", type: "{ id?: string; label: string; meta?: string; icon?: ReactNode; detail?: string }[]", description: "左侧数据源。" },
    { name: "destinations", type: "{ id?: string; label: string; meta?: string; icon?: ReactNode; detail?: string }[]", description: "右侧目的地。" },
    { name: "core", type: "{ label?: string; detail?: string; countLabel?: string; startCount?: number }", description: "中央处理核心的文案与初始计数。" },
    { name: "speed", type: "number", defaultValue: "1", description: "数据包速度倍率。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "暂停流动。" },
    { name: "accent", type: "string", description: "路径与数据包的强调色。" },
    { name: "label", type: "string", description: "整张图的可访问描述；未传时由节点文案生成。" },
    { name: "caption", type: "ReactNode", description: "图下方的说明。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "date-reel": [
    { name: "mode", type: '"datetime" | "date" | "time"', defaultValue: '"datetime"', description: "选择器模式。" },
    { name: "value", type: "Date", description: "受控的当前值。" },
    { name: "defaultValue", type: "Date", description: "非受控初始值。" },
    { name: "onChange", type: "(value: Date) => void", description: "值变化回调。" },
    { name: "today", type: "Date", description: "今天的高亮基准。" },
    { name: "minDate", type: "Date", description: "可选最早日期。" },
    { name: "maxDate", type: "Date", description: "可选最晚日期。" },
    { name: "minuteStep", type: "1 | 5 | 10 | 15 | 30", defaultValue: "5", description: "分钟滚轮的步长。" },
    { name: "hourCycle", type: "12 | 24", defaultValue: "12", description: "小时制。" },
    { name: "locale", type: "string", defaultValue: '"en-US"', description: "日期与时间格式化区域。" },
    { name: "presets", type: "{ label: string; value: Date | ((today: Date) => Date) }[] | false", description: "快捷预设；false 隐藏整行。" },
    { name: "title", type: "string", description: "面板标题。" },
    { name: "onConfirm", type: "(value: Date) => void | Promise<unknown>", description: "确认按钮回调。" },
    { name: "labels", type: "DateReelLabels", description: "各滚轮与按钮的文案覆盖。" },
    { name: "intro", type: "boolean", defaultValue: "true", description: "首次进入时播放滚轮示范。" },
    { name: "speed", type: "number", defaultValue: "1", description: "滚动与动画速度倍率。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "暂停动画。" },
    { name: "accent", type: "string", description: "强调色。" },
    { name: "label", type: "string", description: "选择器可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "dot-grid": [
    { name: "gap", type: "number", defaultValue: "22", description: "点距（px），越小越密。" },
    { name: "dotSize", type: "number", defaultValue: "1.4", description: "静止状态下的点半径（px）。" },
    { name: "radius", type: "number", defaultValue: "150", description: "指针透镜半径（px）。" },
    { name: "strength", type: "number", defaultValue: "16", description: "透镜最强处把点推开的距离（px）。" },
    { name: "ripple", type: "boolean", defaultValue: "true", description: "点击或轻点时是否产生涟漪。" },
    { name: "fade", type: "boolean", defaultValue: "true", description: "是否让点阵向边缘淡出。" },
    { name: "color", type: "string", description: "静止点颜色，默认使用 --border-strong。" },
    { name: "activeColor", type: "string", description: "透镜与涟漪中的点颜色，默认使用 --accent。" },
    { name: "children", type: "ReactNode", description: "覆盖在点阵上的内容，交互不受影响。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式；通常用来给画布高度。" },
  ],
  "dot-matrix-loader": [
    { name: "variant", type: '"wave" | "spiral" | "rain" | "ripple" | "snake" | "scan" | "bars" | "spin" | "orbit"', defaultValue: '"wave"', description: "等待时播放的图案，也决定进度填充顺序；orbit 是 spiral 的兼容别名。" },
    { name: "state", type: '"loading" | "success" | "error"', defaultValue: '"loading"', description: "加载、成功或失败状态；结果用点阵勾/叉表达。" },
    { name: "progress", type: "number", description: "0 到 1 的进度；未知进度时留空。" },
    { name: "size", type: "number", defaultValue: "48", description: "渲染宽高（px）。" },
    { name: "accent", type: "string", description: "加载中的点颜色，默认使用 --accent。" },
    { name: "label", type: "string", defaultValue: '"Loading"', description: "加载中 progressbar 的可访问名称。" },
    { name: "successLabel", type: "string", defaultValue: '"Done"', description: "成功状态的可访问名称与播报文案。" },
    { name: "errorLabel", type: "string", defaultValue: '"Failed"', description: "失败状态的可访问名称与播报文案。" },
    { name: "decorative", type: "boolean", defaultValue: "false", description: "对辅助技术隐藏，适用于按钮或已播报状态的容器。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "feedback-morph": [
    { name: "label", type: "string", defaultValue: '"Send feedback"', description: "收起状态的 pill 文案，同时作为按钮名称。" },
    { name: "title", type: "string", defaultValue: '"How is it going?"', description: "面板顶部的标题。" },
    { name: "moods", type: "FeedbackMood[]", description: "情绪选项数组：value、label、icon、prompt。" },
    { name: "placeholder", type: "string", defaultValue: '"Tell us what you think"', description: "未选择情绪时的输入提示。" },
    { name: "maxLength", type: "number", defaultValue: "500", description: "备注最大字符数。" },
    { name: "successLabel", type: "string", defaultValue: '"Thanks, we read every note"', description: "提交成功后的 pill 文案。" },
    { name: "onSubmit", type: "(feedback: { mood: string | null; message: string }) => void | Promise<unknown>", description: "提交回调；返回 Promise 时保持发送状态，拒绝时保留面板与草稿。" },
    { name: "resetAfter", type: "number", defaultValue: "3200", description: "成功 pill 停留多久后收回按钮（毫秒）。" },
    { name: "side", type: '"bottom" | "top"', defaultValue: '"bottom"', description: "面板向下或向上展开。" },
    { name: "align", type: '"start" | "center" | "end"', defaultValue: '"center"', description: "面板相对按钮的水平锚点。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
  ],
  "folder-stack": [
    { name: "items", type: "FolderStackItem[]", description: "文件夹中的图片：{ id, src, alt, title? }。" },
    { name: "label", type: "string", description: "文件夹名称，显示在下方并用于可访问名称。" },
    { name: "open", type: "boolean", description: "受控的打开状态。" },
    { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始打开状态。" },
    { name: "onOpenChange", type: "(open: boolean) => void", description: "悬停、点击或 Escape 请求开合时回调。" },
    { name: "openOnHover", type: "boolean", defaultValue: "true", description: "鼠标停留时自动打开，移出时关闭；点击打开后不自动关闭。" },
    { name: "onPreview", type: "(item: FolderStackItem | null) => void", description: "打开或关闭预览时回调。" },
    { name: "maxVisible", type: "number", defaultValue: "5", description: "最多同时扇出的图片数量。" },
    { name: "className", type: "string", description: "舞台附加 class；可用 --folder-stack-height 改高度。" },
  ],
  "gooey-menu": [
    { name: "items", type: "GooeyMenuItem[]", description: "动作列表：{ label, icon, onSelect?, disabled? }，第一项离按钮最近。" },
    { name: "open", type: "boolean", description: "受控打开状态。" },
    { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "非受控初始打开状态。" },
    { name: "onOpenChange", type: "(open: boolean) => void", description: "菜单开合回调。" },
    { name: "direction", type: '"up" | "down" | "left" | "right"', defaultValue: '"up"', description: "气泡移动方向。" },
    { name: "labelSide", type: '"start" | "end"', defaultValue: '"start"', description: "上下方向时标签在气泡的哪一侧。" },
    { name: "label", type: "string", defaultValue: '"Create"', description: "触发器与菜单的可访问名称。" },
    { name: "icon", type: "ReactNode", description: "触发器图标；打开时旋转 45 度，默认加号。" },
    { name: "size", type: "number", defaultValue: "56", description: "触发器直径（px），动作按钮为 80%。" },
    { name: "gap", type: "number", defaultValue: "14", description: "气泡之间的间距（px）。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "holo-card": [
    { name: "front", type: "ReactNode", description: "卡片正面；铺满整张卡片并被裁切为圆角。" },
    { name: "back", type: "ReactNode", description: "卡片背面；不传时只保留倾斜效果，不可翻面。" },
    { name: "flipped", type: "boolean", description: "受控的翻面状态。" },
    { name: "defaultFlipped", type: "boolean", defaultValue: "false", description: "非受控初始翻面状态。" },
    { name: "onFlippedChange", type: "(flipped: boolean) => void", description: "翻面时回调。" },
    { name: "maxTilt", type: "number", defaultValue: "14", description: "最大倾斜角度。" },
    { name: "intensity", type: "number", defaultValue: "1", description: "箔层、闪粉与眩光强度，0 到 1。" },
    { name: "gyroscope", type: "boolean", defaultValue: "true", description: "触摸设备是否跟随陀螺仪；iOS 首次点击时请求权限。" },
    { name: "label", type: "string", description: "可访问名称；省略时使用卡片文字。" },
    { name: "className", type: "string", description: "根节点附加 class；可在这里设置宽度。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "image-trail": [
    { name: "images", type: "ImageTrailImage[]", description: "按顺序出现的图片：{ src, alt? }。" },
    { name: "children", type: "ReactNode", description: "覆盖在尾迹上的内容，链接与按钮保持可点击。" },
    { name: "spacing", type: "number", defaultValue: "90", description: "两张照片之间需要的指针移动距离（px）。" },
    { name: "lifetime", type: "number", defaultValue: "700", description: "每张照片从出现到消失的时长（毫秒）。" },
    { name: "size", type: "number", defaultValue: "168", description: "照片宽度（px）。" },
    { name: "aspectRatio", type: "number", defaultValue: "4 / 5", description: "照片宽高比。" },
    { name: "maxTilt", type: "number", defaultValue: "10", description: "满速移动时的最大倾斜角度。" },
    { name: "poolSize", type: "number", defaultValue: "14", description: "同屏复用的照片节点数量。" },
    { name: "intro", type: "boolean", defaultValue: "false", description: "首次进入视口时播放一段 S 形示范。" },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "停止生成照片，并把触摸滚动交回页面。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式；通常用来给区域高度。" },
  ],
  "infinite-moodboard": [
    { name: "photos", type: "MoodboardPhoto[]", description: "照片数组：{ src, alt, width, height }；宽高用原始比例。" },
    { name: "cellSize", type: "number", description: "网格单元尺寸（px）；默认约为画框宽度的四分之一，限制在 130 到 240。" },
    { name: "onFocusChange", type: "(photo: MoodboardPhoto | null) => void", description: "照片打开或关闭时回调。" },
    { name: "label", type: "string", defaultValue: '"Moodboard"', description: "画板可访问名称。" },
    { name: "aspectRatio", type: "string", defaultValue: '"16 / 11"', description: "画框的 CSS 宽高比。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "ink-fluid": [
    { name: "children", type: "ReactNode", description: "覆盖在墨迹之上的内容。" },
    { name: "intensity", type: "number", defaultValue: "0.5", description: "墨色深浅，0 到 1。" },
    { name: "tint", type: "number", defaultValue: "0.8", description: "新墨使用 --accent 的比例，0 到 1。" },
    { name: "force", type: "number", defaultValue: "0.5", description: "指针搅动强度，0 到 1。" },
    { name: "ambient", type: "boolean", defaultValue: "true", description: "无人操作 1.2 秒后自动缓慢搅动。" },
    { name: "interactive", type: "boolean", defaultValue: "true", description: "是否允许指针搅动墨迹。" },
    { name: "quality", type: '"low" | "medium" | "high"', defaultValue: '"medium"', description: "粒子密度与画布精度。" },
    { name: "className", type: "string", description: "根节点附加 class；需要自设尺寸、背景与圆角。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "install-snippet": [
    { name: "title", type: "ReactNode", defaultValue: '"Get started in 30 seconds"', description: "卡片标题。" },
    { name: "description", type: "ReactNode", defaultValue: '"Three steps to your first event."', description: "标题下的一行说明；传 null 可隐藏。" },
    { name: "version", type: "ReactNode", defaultValue: '"v2.4.0"', description: "右上角的弱化标签；传 null 可隐藏。" },
    { name: "frameworks", type: "InstallSnippetFramework[]", description: "每个框架一个 tab：id、label、install、key、code。" },
    { name: "framework", type: "string", description: "受控的当前框架 id。" },
    { name: "defaultFramework", type: "string", description: "非受控初始框架。" },
    { name: "onFrameworkChange", type: "(id: string) => void", description: "框架切换回调。" },
    { name: "packageManager", type: '"npm" | "pnpm" | "yarn" | "bun"', description: "受控的包管理器。" },
    { name: "defaultPackageManager", type: '"npm" | "pnpm" | "yarn" | "bun"', defaultValue: '"npm"', description: "非受控初始包管理器。" },
    { name: "onPackageManagerChange", type: "(id: InstallSnippetPackageManager) => void", description: "包管理器切换回调。" },
    { name: "apiKey", type: "string", description: "已有 key；设置后隐藏 Generate key 并直接显示 key。" },
    { name: "keyPlaceholder", type: "string", defaultValue: '"YOUR_PULSE_KEY"', description: "还没有 key 时显示的占位文案。" },
    { name: "generateKey", type: "(signal: AbortSignal) => Promise<string>", description: "创建真实 key；省略时模拟生成。" },
    { name: "onKeyGenerated", type: "(key: string) => void", description: "每次生成新 key 时回调。" },
    { name: "onCopy", type: '(step: "install" | "key" | "code", value: string) => void', description: "复制代码后回调，value 是实际剪贴板文本。" },
    { name: "className", type: "string", description: "卡片附加 class。" },
  ],
  "lightbox-gallery": [
    {
      name: "images",
      type: "LightboxImage[]",
      description: "照片数组：{ src, width, height, alt, title?, caption? }；宽高用于保持原始比例。",
    },
    {
      name: "minColumnWidth",
      type: "number",
      defaultValue: "150",
      description: "瀑布流单列的最小宽度，列数随容器宽度重新计算。",
    },
    { name: "gap", type: "number", defaultValue: "8", description: "网格列与照片之间的间距。" },
    { name: "label", type: "string", defaultValue: '"Photo gallery"', description: "图库与查看器的可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "link-unfurl": [
    { name: "label", type: "string", description: "编辑区的可访问名称。" },
    { name: "placeholder", type: "string", description: "编辑区为空时显示的提示。" },
    { name: "defaultValue", type: "string", description: "初始纯文本与链接内容。" },
    { name: "samples", type: "LinkUnfurlPreview[]", description: "演示与离线匹配用的预览数据。" },
    {
      name: "resolve",
      type: "(url: string, signal: AbortSignal) => Promise<LinkUnfurlPreview | null>",
      description: "从调用方服务解析链接；返回 null 时保留链接并允许重试，必须响应取消信号。",
    },
    { name: "autoExpand", type: "boolean", defaultValue: "true", description: "解析成功后是否自动展开预览卡。" },
    { name: "autoPlay", type: "boolean", defaultValue: "true", description: "首次进入视口且用户未操作时是否演示首个示例链接。" },
    { name: "speed", type: "number", defaultValue: "1", description: "模拟解析和展开动画的速度倍数。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "暂停模拟解析与卡片动画。" },
    { name: "accent", type: "string", description: "覆盖链接强调色；默认使用 foundation 的 accent token。" },
    { name: "sendLabel", type: "string", defaultValue: '"Send message"', description: "发送按钮的可访问名称。" },
    {
      name: "onSend",
      type: "(message: LinkUnfurlMessage) => void | Promise<unknown>",
      description: "发送最终文本和已解析预览；返回 Promise 时会显示处理中、成功或失败状态。",
    },
    { name: "LinkUnfurlPreview / LinkUnfurlMessage", type: "导出类型", description: "预览数据与发送载荷的公开 TypeScript 类型。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "liquid-tab-bar": [
    {
      name: "tabs",
      type: "LiquidTab[]",
      description: "每项包含 value、label、icon。透镜默认填实图标，也可传入 activeIcon 保留内部细节。badge 为右上角逐位滚动的数量，badgeLabel 为读屏说明。",
    },
    { name: "value", type: "string", description: "受控的当前标签值。" },
    { name: "defaultValue", type: "string", description: "非受控初始标签值；省略时选第一项。" },
    { name: "onValueChange", type: "(value: string) => void", description: "选择变化时回调。" },
    {
      name: "labels",
      type: '"active" | "always" | "none"',
      defaultValue: '"active"',
      description: "仅显示当前标签、始终显示全部标签或完全隐藏文字。",
    },
    { name: "label", type: "string", defaultValue: '"Sections"', description: "tablist 的可访问名称。" },
    { name: "id", type: "string", description: "用于生成 tab 与 tabpanel id 的前缀；省略时自动生成。" },
    { name: "liquidTabId / liquidPanelId", type: "导出函数", description: "生成 tab 与对应 tabpanel 的稳定 id。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "live-visitors": [
    {
      name: "count",
      type: "number",
      description: "当前在线人数；省略时运行内置模拟流，填写后只展示外部快照。",
    },
    { name: "pages", type: "LivePage[]", defaultValue: "[]", description: "页面排行：{ path, visitors }。" },
    {
      name: "visitors",
      type: "LiveVisitorPing[]",
      defaultValue: "[]",
      description: "地图到访点：{ id, lat, lon, kind? }；新 id 进入，移除的 id 淡出。",
    },
    {
      name: "events",
      type: "LiveVisitorEvent[]",
      defaultValue: "[]",
      description: "转化事件：{ id, label, city, country, at, lat?, lon?, flag? }。",
    },
    {
      name: "connection",
      type: '"live" | "connecting" | "reconnecting"',
      defaultValue: '"live"',
      description: "实时流状态；重连时保留最近数据并切换为警告状态。",
    },
    { name: "paused", type: "boolean", description: "受控暂停状态；暂停时保持最后一份快照。" },
    { name: "defaultPaused", type: "boolean", defaultValue: "false", description: "非受控初始暂停状态。" },
    { name: "onPausedChange", type: "(paused: boolean) => void", description: "暂停按钮切换时回调。" },
    { name: "hidePause", type: "boolean", defaultValue: "false", description: "隐藏暂停按钮。" },
    { name: "label", type: "(count: number) => string", description: "根据人数返回数字后的说明文案。" },
    { name: "maxPages", type: "number", defaultValue: "4", description: "最多显示的页面行数。" },
    { name: "maxEvents", type: "number", defaultValue: "4", description: "最多显示的事件行数。" },
    { name: "title", type: "string", defaultValue: '"Live visitors"', description: "卡片可访问名称。" },
    { name: "useLiveVisitorsSimulation", type: "导出 Hook", description: "生成稳定、可暂停的访客、页面与事件模拟快照。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "morph-loader": [
    {
      name: "variant",
      type: '"dots" | "bars" | "ring" | "square"',
      defaultValue: '"dots"',
      description: "加载时四条笔画组成的形态。",
    },
    {
      name: "status",
      type: '"loading" | "success" | "error"',
      defaultValue: '"loading"',
      description: "循环加载、折叠为勾或折叠为叉。",
    },
    { name: "size", type: "number", defaultValue: "24", description: "渲染尺寸（px）；内部使用 24 单位网格。" },
    { name: "strokeWidth", type: "number", defaultValue: "2.5", description: "轮廓与结果笔画的粗细。" },
    { name: "tone", type: "boolean", defaultValue: "true", description: "结果状态是否使用 success 与 danger 语义色。" },
    { name: "label", type: "string", defaultValue: '"Loading"', description: "加载状态的可访问文案。" },
    { name: "successLabel", type: "string", defaultValue: '"Done"', description: "成功状态的可访问文案。" },
    { name: "errorLabel", type: "string", defaultValue: '"Failed"', description: "失败状态的可访问文案。" },
    { name: "decorative", type: "boolean", defaultValue: "false", description: "移除状态角色与文字，用于外层控件已说明状态的场景。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "now-playing": [
    {
      name: "tracks",
      type: "NowPlayingTrack[]",
      description: "曲目数组：{ id, title, artist, duration, artwork, artworkAlt? }；duration 单位为秒。",
    },
    { name: "index", type: "number", description: "受控队列索引。" },
    { name: "defaultIndex", type: "number", defaultValue: "0", description: "非受控初始索引。" },
    { name: "onIndexChange", type: "(index: number) => void", description: "切歌或一首播完时回调。" },
    { name: "playing", type: "boolean", description: "受控播放状态。" },
    { name: "defaultPlaying", type: "boolean", defaultValue: "false", description: "非受控初始播放状态。" },
    { name: "onPlayingChange", type: "(playing: boolean) => void", description: "播放与暂停时回调。" },
    { name: "currentTime", type: "number", description: "真实音频的当前秒数；不传时使用内部时钟。" },
    { name: "onSeek", type: "(seconds: number) => void", description: "拖动结束、键盘寻址或重播当前曲目时回调。" },
    { name: "defaultExpanded", type: "boolean", defaultValue: "false", description: "是否以完整播放器开始渲染。" },
    { name: "label", type: "string", defaultValue: '"Now playing"', description: "播放器的可访问名称。" },
    { name: "NowPlayingLevels", type: "导出组件", description: "可独立复用的三柱播放电平指示。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "observability-trace": [
    {
      name: "spans",
      type: "TraceSpan[]",
      description: "链路 span：{ id, name, service, parent?, start, duration, error?, slow? }。",
    },
    {
      name: "services",
      type: "TraceService[]",
      description: "关系图服务：{ id, label, icon?, color?, detail? }。",
    },
    { name: "title", type: "string", description: "标题；省略时显示根 span 名称。" },
    { name: "labels", type: "TraceLabels", description: "覆盖慢节点、错误、span 与服务数量的本地化文案。" },
    { name: "speed", type: "number", defaultValue: "1", description: "播放头与链路构建速度倍数。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "暂停播放头与数据包；恢复时从当前位置继续。" },
    { name: "accent", type: "string", description: "覆盖播放头与活动路径的强调色；默认使用 accent token。" },
    { name: "hideMap", type: "boolean", defaultValue: "false", description: "隐藏服务关系图，只保留瀑布时间轴。" },
    { name: "label", type: "string", description: "覆盖自动生成的整图可访问摘要。" },
    { name: "caption", type: "ReactNode", description: "图表下方的简短说明。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "orbit-logos": [
    {
      name: "logos",
      type: "OrbitLogo[]",
      description: "集成标识：{ id?, name, icon, color?, category?, description?, connected?, href? }。",
    },
    { name: "center", type: "ReactNode", description: "轨道中心的产品标记；省略时使用中性圆形标记。" },
    { name: "onSelect", type: "(logo: OrbitLogo | null, index: number) => void", description: "打开、切换或关闭详情时回调。" },
    {
      name: "onConnect",
      type: "(logo: OrbitLogo, index: number) => void | Promise<unknown>",
      description: "连接动作；返回 Promise 时展示 Connecting，拒绝后允许重试。",
    },
    { name: "defaultSelected", type: "string | null", defaultValue: "null", description: "非受控初始选中项 id。" },
    { name: "selected", type: "string | null", description: "受控选中项 id；null 关闭详情。" },
    { name: "speed", type: "number", defaultValue: "1", description: "两圈轨道的运行速度倍数。" },
    { name: "paused", type: "boolean", defaultValue: "false", description: "停止轨道旋转。" },
    { name: "allLabel", type: "string", defaultValue: '"All"', description: "显示全部分类的筛选项。" },
    { name: "label", type: "string", defaultValue: '"Integrations"', description: "轨道目录与列表的可访问名称。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式。" },
  ],
  "photo-grid": [
    { name: "photos", type: "GridPhoto[]", description: "按阅读顺序排列的照片。每项包含唯一 id、src、alt、title、原图宽高以及可选 srcSet 和 detail。" },
    { name: "title", type: "string", description: "相册名称，同时标记照片列表与查看器。" },
    { name: "zoomLevels", type: "number[]", description: "可选列数。默认提供 5、3、2 列，自动去重并按密度排序。" },
    { name: "defaultColumns", type: "number", description: "首次渲染的网格列数，取最接近的可用档位。" },
    { name: "onColumnsChange", type: "(columns: number) => void", description: "切换密度时返回实际列数。" },
    { name: "defaultFavorites", type: "string[]", description: "初始收藏的照片 ID。" },
    { name: "onFavoriteChange", type: "(id: string, favorite: boolean) => void", description: "收藏变化时返回照片 ID 与新状态。" },
    { name: "onViewerChange", type: "(id: string | null) => void", description: "打开时返回照片 ID，关闭时返回 null。" },
    { name: "...props", type: "React", description: "透传给根元素的原生属性，包括 className 与 style。" },
  ],
  "prize-wheel": [
    { name: "segments", type: "PrizeSegment[]", description: "顺时针的 2 至 12 个奖项。label 为短名称，detail 与 code 用于奖励卡，weight 控制相对概率，featured 标记重点奖项。" },
    { name: "title", type: "string", description: "抽奖前的标题。" },
    { name: "description", type: "string", description: "介绍文字，传空字符串可隐藏。" },
    { name: "labels", type: "Partial<typeof words>", description: "覆盖转动、重试、复制、概率和手势提示文案。" },
    { name: "pickWinner", type: "(segments: PrizeSegment[]) => number", description: "开始转动时指定中奖下标。接入真实活动时传入服务端已确定的结果。" },
    { name: "onResult", type: "(segment: PrizeSegment, index: number) => void", description: "停稳后回调中奖项及其下标，每次转动触发一次。" },
    { name: "once", type: "boolean", description: "首次中奖后锁定转盘。" },
    { name: "sizing", type: "\"equal\" | \"weight\"", description: "等分扇区或按权重分配扇区角度。" },
    { name: "showOdds", type: "boolean", description: "展示各奖项的概率。" },
    { name: "speed", type: "number", description: "待机旋转速度倍率，0 表示静止。" },
    { name: "paused", type: "boolean", description: "暂停待机旋转，用户仍可主动抽奖。" },
    { name: "accent", type: "string", description: "指针、蓄力环及选中扇区的强调色。" },
    { name: "label", type: "string", description: "转盘区域的可访问名称。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
    { name: "style", type: "React.CSSProperties", description: "根元素内联样式。" },
  ],
  "product-gallery": [
    { name: "colors", type: "ProductGalleryColor[]", description: "颜色及对应的图片数组。每项包含 value、label、swatch、images 和可选 soldOut。" },
    { name: "sizes", type: "ProductGallerySize[]", description: "尺码可用 soldOut 标记全部售罄，或传入已售罄的颜色值数组。" },
    { name: "color", type: "string", description: "受控颜色值。" },
    { name: "defaultColor", type: "string", description: "初始颜色，默认选择首个可用颜色。" },
    { name: "onColorChange", type: "(color: string) => void", description: "选择色块后返回颜色值。" },
    { name: "size", type: "string | null", description: "受控尺码，null 表示待选择。" },
    { name: "defaultSize", type: "string | null", description: "初始尺码。" },
    { name: "onSizeChange", type: "(size: string | null) => void", description: "选中尺码或因换色而清空选择时回调。" },
    { name: "index", type: "number", description: "受控主图下标，从 0 开始。" },
    { name: "defaultIndex", type: "number", description: "初始主图下标。" },
    { name: "onIndexChange", type: "(index: number) => void", description: "缩略图、按键或滑动切换主图时回调。" },
    { name: "zoom", type: "number", description: "放大镜与全屏查看器的放大倍率。" },
    { name: "magnifier", type: "boolean", description: "鼠标悬停时显示圆形放大镜。" },
    { name: "aspectRatio", type: "number", description: "主图与缩略图的宽高比。" },
    { name: "label", type: "string", description: "图库及查看器名称。" },
    { name: "header", type: "React.ReactNode", description: "选项上方的内容，可放商品名称和价格。" },
    { name: "footer", type: "React.ReactNode", description: "选项下方的内容，可放购物袋操作和库存摘要。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
    { name: "isSoldOut(size, color)", type: "boolean", description: "判断指定尺码在当前颜色下是否售罄。" },
  ],
  "referral-card": [
    { name: "link", type: "string", description: "用于复制和分享的完整邀请地址。" },
    { name: "reward", type: "number", description: "每位成功转化的好友带来的奖励金额，按整币种单位计。" },
    { name: "currency", type: "string", description: "格式化金额使用的 ISO 货币代码。" },
    { name: "title", type: "string", description: "主标题，默认按奖励金额生成。" },
    { name: "description", type: "string", description: "奖励规则说明。" },
    { name: "referrals", type: "Referral[]", description: "按时间倒序传入邀请记录。stage 可选 invited、signed-up、earned，invitedAt 使用 ISO 时间。" },
    { name: "milestone", type: "ReferralMilestone", description: "付费邀请目标 goal、奖励 reward 和说明 detail。进度条最多绘制 12 段。" },
    { name: "shareMessage", type: "string", description: "渠道分享时搭配链接的文字。" },
    { name: "maxInvites", type: "number", description: "单次可发送的邮箱数量上限。" },
    { name: "simulate", type: "boolean", description: "演示转化进程，传入真实记录后默认关闭。" },
    { name: "onCopy", type: "(link: string) => void", description: "成功复制后返回完整链接。" },
    { name: "onShare", type: "(channel: ReferralChannel, url: string) => void", description: "返回渠道及已编码的分享地址，由调用方打开。" },
    { name: "onInvite", type: "(emails: string[], options: { signal: AbortSignal }) => void | Promise<unknown>", description: "批量邀请。等待返回的 Promise，失败保留地址，卸载时中止信号。" },
    { name: "onMilestone", type: "(milestone: ReferralMilestone) => void", description: "首次达到奖励目标时返回里程碑。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
    { name: "referralShareUrl(channel, link, message)", type: "string", description: "构造 X、LinkedIn 或邮件的分享地址。" },
  ],
  "sand-text": [
    { name: "text", type: "string", description: "要形成的单行文字，切换时旧文字散落。" },
    { name: "grain", type: "number", description: "沙粒在画布上的边长，单位为 CSS 像素。" },
    { name: "radius", type: "number", description: "指针拨动半径，单位为 CSS 像素。" },
    { name: "palette", type: "string[]", description: "颗粒颜色列表，默认取当前文字颜色。" },
    { name: "as", type: "\"h1\" | \"h2\" | \"h3\" | \"p\"", description: "承载真实文字的语义元素，默认 h2。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
    { name: "style", type: "React.CSSProperties", description: "根元素内联样式。" },
  ],
  "share-sheet": [
    { name: "title", type: "string", description: "分享对象的名称。" },
    { name: "link", type: "string", description: "显示和复制的完整链接。" },
    { name: "people", type: "SharePerson[]", description: "最近联系人，每项包含 id、name 和可选 avatar。" },
    { name: "access", type: "ShareSheetAccess[]", description: "链接权限列表，每项包含 value、label、description 和可选 icon。" },
    { name: "channels", type: "ShareChannel[]", description: "分享渠道，每项包含 id、label 以及可选 icon 和 doneLabel。" },
    { name: "defaultAccess", type: "string", description: "初始权限值，默认取首项。" },
    { name: "onSend", type: "(submission: ShareSubmission) => void | Promise<unknown>", description: "提交选中联系人和权限值。返回 Promise 可驱动等待和失败重试状态。" },
    { name: "onChannel", type: "(channel: string) => void | Promise<unknown>", description: "按渠道 ID 调用分享动作，每个渠道独立反馈。" },
    { name: "onCopy", type: "(access: string) => void", description: "链接成功复制时返回所选权限值。" },
    { name: "label", type: "string", description: "触发按钮文案。" },
    { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "面板相对按钮的展开锚点。" },
    { name: "sheetOnPhones", type: "boolean", description: "宽度不超过 520px 时改为可下拉关闭的底部面板。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
  ],
  "sheet-stack": [
    { name: "children", type: "React.ReactNode", description: "触发器、页面内容和各个 Sheet 声明。" },
    { name: "stack", type: "string[]", description: "受控的面板 ID 列表，按栈底至栈顶排序。" },
    { name: "defaultStack", type: "string[]", description: "初始打开的层级。" },
    { name: "onStackChange", type: "(stack: string[]) => void", description: "入栈、返回或关闭后提供新的完整层级。" },
    { name: "mode", type: "\"auto\" | \"dialog\" | \"sheet\"", description: "自动选择、固定底部面板或固定居中对话框。" },
    { name: "breakpoint", type: "number", description: "自动模式切换为对话框的最小宽度，单位为像素。" },
    { name: "contained", type: "boolean", description: "在最近的定位容器内显示面板，并使用容器宽度计算断点。" },
    { name: "Sheet.id / Sheet.title", type: "string", description: "面板唯一 ID 和对话框标题。" },
    { name: "Sheet.description / Sheet.backLabel", type: "string", description: "可访问说明和返回该层时的按钮文案。" },
    { name: "Sheet.children / Sheet.footer", type: "ReactNode", description: "可滚动的主体和固定在底部的操作区。" },
    { name: "Sheet.dismissible", type: "boolean", description: "允许拖动关闭，默认开启。" },
    { name: "Sheet.className", type: "string", description: "面板附加样式类。" },
    { name: "SheetTrigger.sheet", type: "string", description: "按钮要打开的面板 ID。支持原生按钮属性和 preventDefault。" },
    { name: "useSheetStack()", type: "SheetStackApi", description: "返回 stack、push、pop、popTo、close，在 SheetStack 内使用。" },
  ],
  "skeleton-morph": [
    { name: "loading", type: "boolean", description: "加载时渲染骨架并标记区域忙碌。" },
    { name: "children", type: "React.ReactNode", description: "目标布局，将每块内容放在 MorphBlock 内。" },
    { name: "stagger", type: "number", description: "相邻区块按阅读顺序开始显现的间隔，单位为秒。" },
    { name: "loadingLabel", type: "string", description: "加载时向辅助技术播报的文字。" },
    { name: "as", type: "React.ElementType", description: "根元素，默认使用 div。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
    { name: "style", type: "React.CSSProperties", description: "根元素内联样式。" },
    { name: "MorphBlock.width / MorphBlock.height", type: "number | string", description: "骨架尺寸，宽度默认 100%，高度默认 12px 或文本行总高度。" },
    { name: "MorphBlock.radius", type: "number | string", description: "骨架圆角，默认 6px，circle 用于圆形头像。" },
    { name: "MorphBlock.lines / MorphBlock.lineHeight", type: "number", description: "文本行数与单行高度，默认行高 20px，末行会缩短。" },
    { name: "MorphBlock.as", type: "string", description: "区块语义元素，默认 div。" },
    { name: "MorphBlock.children", type: "ReactNode", description: "加载结束后挂载的实际内容。" },
    { name: "MorphBlock.className / MorphBlock.style", type: "string / CSSProperties", description: "区块附加样式类与内联样式。" },
  ],
  "slide-to-confirm": [
    { name: "label", type: "string", description: "轨道中央的操作说明和可访问名称。" },
    { name: "confirmedLabel", type: "string", description: "完成后与勾号一同显示的文案。" },
    { name: "pendingLabel", type: "string", description: "等待异步操作的状态文案。" },
    { name: "errorLabel", type: "string", description: "失败后显示在轨道中的重试提示。" },
    { name: "onConfirm", type: "() => void | Promise<unknown>", description: "确认时调用一次。返回 Promise 可驱动等待、成功与重试。" },
    { name: "threshold", type: "number", description: "松手确认所需的行程比例，范围 0 至 1。" },
    { name: "resetAfter", type: "number", description: "成功后自动复位的等待毫秒数，省略时保持完成。" },
    { name: "hint", type: "boolean", description: "首次操作前轻移滑块提示手势。" },
    { name: "disabled", type: "boolean", description: "禁用拖动及键盘操作。" },
    { name: "accent", type: "string", description: "液体填充和滑块图标颜色。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
    { name: "style", type: "React.CSSProperties", description: "根元素内联样式。" },
  ],
  "social-proof-toast": [
    { name: "events", type: "SocialProofEvent[]", description: "按时间先后排列的活动。包含 id、name、action，可传 meta、time、avatar、logo 和 verified。" },
    { name: "interval", type: "number", description: "通知间隔毫秒数，暂停时保存剩余时间。" },
    { name: "initialDelay", type: "number", description: "首条通知出现前的等待毫秒数。" },
    { name: "maxVisible", type: "number", description: "同时显示的通知上限。" },
    { name: "prefill", type: "number", description: "初始已显示的条数。" },
    { name: "position", type: "\"inline\" | \"bottom-left\" | \"bottom-right\" | \"top-left\" | \"top-right\"", description: "在文档流内或视口四角放置堆栈。" },
    { name: "expandOnHover", type: "boolean", description: "悬停或聚焦时展开覆盖的通知。" },
    { name: "loop", type: "boolean", description: "播放完毕后从头循环。" },
    { name: "limit", type: "number", description: "本次挂载最多展示的条数。" },
    { name: "paused", type: "boolean", description: "由外部控制暂停和继续。" },
    { name: "onShow", type: "(event: SocialProofEvent) => void", description: "新通知出现时回传事件。" },
    { name: "onDismiss", type: "(event: SocialProofEvent) => void", description: "手动关闭时回传事件。" },
    { name: "onSelect", type: "(event: SocialProofEvent) => void", description: "提供后可点击通知主体选择事件。" },
    { name: "label", type: "string", description: "通知区域可访问名称。" },
    { name: "className", type: "string", description: "根元素附加样式类。" },
  ],
  "orbit-menu": [
    {
      name: "actions",
      type: "OrbitMenuAction[]",
      description: "三到六个径向动作：{ id, label, icon, done?, tone? }；tone 可为 neutral 或 danger。",
    },
    { name: "onAction", type: "(id: string) => void", description: "选择并释放动作后以动作 id 回调。" },
    { name: "label", type: "string", defaultValue: '"Actions"', description: "触发器与菜单的可访问名称。" },
    { name: "radius", type: "number", defaultValue: "104", description: "动作围绕触发器排列的半径（px）。" },
    { name: "spread", type: "number", defaultValue: "150", description: "动作覆盖的总角度。" },
    { name: "direction", type: "number", defaultValue: "-90", description: "扇形中心方向（度）；-90 表示向上。" },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用手势、点击与键盘展开。" },
    { name: "announce", type: "boolean", defaultValue: "true", description: "用礼貌 live region 播报完成文案。" },
    { name: "onOpenChange", type: "(open: boolean) => void", description: "菜单打开或关闭时回调。" },
    { name: "className", type: "string", description: "根节点附加 class。" },
    { name: "style", type: "CSSProperties", description: "根节点内联样式；可覆盖位置与层级。" },
  ],
  "spoiler-dust": [
    {
      name: "children",
      type: "React.ReactNode",
      description: "SpoilerDust 放入正文、评论或会话；Spoiler 放入要隐藏的短语或块内容。",
    },
    {
      name: "density",
      type: "number",
      defaultValue: "1",
      description: "尘埃密度倍数，源码限制在约 0.4 到 1.6 之间。",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description: "尘埃漂移与闪烁速度倍数。",
    },
    {
      name: "paused",
      type: "boolean",
      defaultValue: "false",
      description: "冻结漂移和闪烁；揭示、回填与指针扰动仍然可用。",
    },
    {
      name: "accent",
      type: "string",
      description: "示例会话中发送方气泡的强调色，默认跟随站点 accent。",
    },
    {
      name: "revealed",
      type: "boolean",
      description: "Spoiler 的受控揭示状态；从外部改变时动画从 Spoiler 中心开始。",
    },
    {
      name: "defaultRevealed",
      type: "boolean",
      defaultValue: "false",
      description: "Spoiler 非受控时的初始揭示状态。",
    },
    {
      name: "onRevealedChange",
      type: "(revealed: boolean) => void",
      description: "点击、Enter 或 Space 切换 Spoiler 后返回新的揭示状态。",
    },
    {
      name: "media",
      type: "boolean",
      defaultValue: "false",
      description: "把 Spoiler 当作图片等块内容，使用磨砂遮罩而不是隐藏文字。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"spoiler"',
      description: "Spoiler 隐藏内容的简短名称，用于 Reveal <label> 和播报。",
    },
  ],
  "stretch-refresh": [
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "team-switcher": [
    {
      name: "workspaces",
      type: "Workspace[]",
      defaultValue: "六个示例工作区",
      description:
        "当前账号可访问的工作区。每项包含 id、name、plan、members、role、logo 与 tile；前九项获得 Cmd/Ctrl+1 到 9 快捷键。",
    },
    {
      name: "value",
      type: "string",
      description: "受控的当前工作区 id。切换完成后与 onValueChange 一起更新。",
    },
    {
      name: "defaultValue",
      type: "string",
      defaultValue: "首个工作区",
      description: "非受控模式下的初始工作区 id。",
    },
    {
      name: "onValueChange",
      type: "(id, workspace) => void | Promise<unknown>",
      description:
        "工作区加载完成后调用。来源列表与外部受控值应在此时一起更新。",
    },
    {
      name: "onSwitch",
      type: "(workspace, signal) => Promise<void>",
      description:
        "负责加载租户会话。等待期间触发器显示骨架与转圈；失败时恢复原工作区并在副标题显示错误。新的切换会中止旧 Promise。",
    },
    {
      name: "onCreateWorkspace",
      type: "(name, signal) => Promise<Workspace | void>",
      description:
        "提交内联创建表单。返回 Workspace 时去重加入列表并切换；抛错时在字段下显示错误。",
    },
    {
      name: "onJoinWorkspace",
      type: "(invite, signal) => Promise<Workspace | void>",
      description:
        "提交邀请链接或邀请码。返回 Workspace 时加入并切换；抛错时保留输入并显示错误。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      type: "boolean / boolean / (open) => void",
      defaultValue: "false",
      description:
        "受控或非受控地打开菜单。defaultOpen 不会主动移动焦点；由触发器打开时才聚焦搜索框。",
    },
    {
      name: "globalShortcuts",
      type: "boolean",
      defaultValue: "false",
      description:
        "开启后在页面任意位置监听 Cmd/Ctrl+1 到 9；关闭时快捷键仍在组件内生效。",
    },
    {
      name: "simulatedDelay",
      type: "number",
      defaultValue: "650",
      description: "未提供异步回调时，模拟切换、创建与加入所需毫秒数。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用触发器、快捷键与菜单操作。",
    },
    {
      name: "label / className",
      type: "string / string",
      description: "触发器和对话框的可访问名称，以及根节点附加样式类。",
    },
    {
      name: "teams / items",
      type: "TeamSwitcherTeam[]",
      description: "兼容旧版草稿的工作区别名；新代码统一使用 workspaces。",
    },
    {
      name: "onChange / onSelect",
      type: "(id, team) => void | Promise<unknown>",
      description: "兼容旧版切换回调；新代码统一使用 onValueChange。",
    },
    {
      name: "align",
      type: '"start" | "end"',
      defaultValue: '"start"',
      description:
        "为兼容旧版保留。Arc 对齐版本中面板始终与 360px 触发器同宽并贴在下方。",
    },
    {
      name: "onCreate / onManage",
      type: "() => void",
      description:
        "已弃用。内联创建流程由组件维护，管理工作区入口应放在应用外壳中。",
    },
  ],
  "ticket-tear": [
    {
      name: "children",
      type: "React.ReactNode",
      description: "票面主体内容；高度由这里的排版决定，票根会跟随拉伸。",
    },
    {
      name: "stub",
      type: "React.ReactNode",
      description: "票根内容，通常放置提示语、排号与座位号。",
    },
    {
      name: "torn",
      type: "boolean",
      description: "受控撕票状态。从 true 改回 false 时票根重新进入并恢复初始状态。",
    },
    {
      name: "defaultTorn",
      type: "boolean",
      defaultValue: "false",
      description: "非受控模式下的初始撕票状态。",
    },
    {
      name: "onTornChange",
      type: "(torn: boolean) => void",
      description: "票根沿齿孔完全撕开后调用；可用它同步签到状态。",
    },
    {
      name: "stubWidth",
      type: "number",
      defaultValue: "104",
      description: "票根蓝色区域的宽度。演示使用 96 以匹配紧凑票面。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Tear off stub"',
      description: "票根按钮的可访问名称，应说明撕下后会发生什么。",
    },
    {
      name: "className / style",
      type: "string / React.CSSProperties",
      description: "根节点附加样式类与内联变量；票面宽度通常由外层容器控制。",
    },
  ],
  "time-dial": [
    {
      name: "cities",
      type: "TimeDialCity[]",
      description:
        "2–5 个办公室。offset 是相对 UTC 的分钟数，建议按 15 分钟取整；code 显示在表盘上。",
    },
    {
      name: "value",
      type: "number",
      description:
        "受控时间，表示参考日 UTC 午夜起的分钟数。允许超出 0–1439 以跨到相邻日期。",
    },
    {
      name: "defaultValue",
      type: "number",
      defaultValue: "0",
      description: "非受控模式的初始时间。",
    },
    {
      name: "onValueChange",
      type: "(value: number) => void",
      description:
        "拖拽释放或键盘步进后触发，返回已经吸附到 15 分钟的目标值。拖拽过程中不持续触发。",
    },
    {
      name: "homeId",
      type: "string",
      description: "受控的主城市 ID；中央读数、星期和表盘位置都以它为准。",
    },
    {
      name: "defaultHomeId",
      type: "string",
      description: "非受控模式的初始主城市，默认使用 cities 的第一项。",
    },
    {
      name: "onHomeChange",
      type: "(id: string) => void",
      description: "点击城市行后触发，返回值是新的主城市 ID。",
    },
    {
      name: "min",
      type: "number",
      defaultValue: "Number.NEGATIVE_INFINITY",
      description: "可选时间的下限，单位为 UTC 分钟。拖过边界会拉伸并回弹。",
    },
    {
      name: "max",
      type: "number",
      defaultValue: "Number.POSITIVE_INFINITY",
      description: "可选时间的上限，单位为 UTC 分钟。",
    },
    {
      name: "weekday",
      type: "number",
      defaultValue: "1",
      description: "参考日的 UTC 星期，周日为 0，用于中央读数和跨日说明。",
    },
    {
      name: "hourCycle",
      type: "12 | 24",
      defaultValue: "12",
      description: "读数的时制。12 显示 5:00 PM，24 显示 17:00。",
    },
    {
      name: "workingHours",
      type: "[number, number]",
      defaultValue: "[540, 1080]",
      description:
        "当地时间的工作时段，从午夜起的分钟数。色带、太阳/月亮和 at work 文案都由它派生。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Time"',
      description: "表盘 slider 的可访问名称。",
    },
    {
      name: "className",
      type: "string",
      description: "根节点附加样式类名。",
    },
  ],
  "tone-tuner": [
    {
      name: "text",
      type: "string",
      description: "原始草稿，与 rewrite 一起使用。空行分隔段落，单行换行原样保留。",
    },
    {
      name: "rewrite",
      type: "(request: ToneRewriteRequest, signal: AbortSignal) => Promise<string>",
      description: "调用模型并返回纯文本；被新请求取代的调用会中止。请求内含原文、正式度、详细度、声音与可直接使用的 instructions。",
    },
    {
      name: "value",
      type: "ToneSettings",
      description: "受控语气设置，包含 formality、detail 与 voice。",
    },
    {
      name: "defaultValue",
      type: "ToneSettings",
      defaultValue: "{ formality: 1, detail: 1, voice: \"neutral\" }",
      description: "非受控模式的初始语气。",
    },
    {
      name: "onValueChange",
      type: "(value: ToneSettings) => void",
      description: "预设或滑杆改变语气时调用。",
    },
    {
      name: "onRewrite",
      type: "(text: string, value: ToneSettings) => void",
      description: "改写落地后调用，返回当前纯文本与本次使用的语气设置。",
    },
    {
      name: "onCopy",
      type: "(text: string) => void",
      description: "Copy 成功复制当前版本后调用。",
    },
    {
      name: "recipient",
      type: "ToneRecipient",
      defaultValue: "Sofia Ramirez / Re: Duplicate charge",
      description: "消息收件人，显示在卡片头部；可提供姓名、头像与主题。",
    },
    {
      name: "model",
      type: "string",
      defaultValue: "\"Claude Sonnet 5.5\"",
      description: "改写期间状态文案里显示的模型名称。",
    },
    {
      name: "presets",
      type: "TonePreset[]",
      defaultValue: "Friendly, Confident, Empathetic",
      description: "声音选项。选中后同时套用该预设的正式度与详细度；再次点击回到 neutral。",
    },
    {
      name: "debounceMs",
      type: "number",
      defaultValue: "220",
      description: "最后一次改动后等待多久开始改写。",
    },
    {
      name: "showChanges",
      type: "boolean",
      description: "受控的变更高亮状态，与 onShowChangesChange 搭配使用。",
    },
    {
      name: "defaultShowChanges",
      type: "boolean",
      defaultValue: "true",
      description: "非受控模式下是否高亮相对原文新增的词。",
    },
    {
      name: "onShowChangesChange",
      type: "(show: boolean) => void",
      description: "Changes 开关切换时调用。",
    },
    {
      name: "autoPlay",
      type: "boolean",
      defaultValue: "true for the uncontrolled sample",
      description: "卡片可见时轮播预设，首次指针操作或聚焦后停止；样本默认开启。",
    },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "trial-banner": [
    {
      name: "variant",
      type: '"banner" | "card" | "pill"',
      defaultValue: '"banner"',
      description:
        "选择顶部横幅、侧栏卡片或紧凑胶囊。胶囊点击后在锚定浮层中打开完整卡片。",
    },
    {
      name: "plan",
      type: "string",
      defaultValue: '"Pro"',
      description: "正在试用的套餐名称，用于标题、说明和升级动作。",
    },
    {
      name: "daysLeft",
      type: "number",
      defaultValue: "9",
      description: "剩余整天数。小于等于 0 时进入过期状态，并显示锁定图标。",
    },
    {
      name: "trialDays",
      type: "number",
      defaultValue: "14",
      description: "试用总天数，用于计算圆环进度；至少按 1 天处理。",
    },
    {
      name: "endsAt",
      type: "Date | number | string",
      description:
        "试用结束时间。省略时使用 2026 年 10 月 27 日加 daysLeft 的演示日期；接入时传入账单服务返回的真实时间。",
    },
    {
      name: "warnAt",
      type: "number",
      defaultValue: "3",
      description: "剩余多少天时切换预警表面与文案，并在圆环中使用 warning 色。",
    },
    {
      name: "workspace",
      type: "string",
      defaultValue: '"Northwind"',
      description: "工作区名称，用于过期卡片的暂停说明。",
    },
    {
      name: "features",
      type: "TrialFeature[]",
      defaultValue: "Okta SSO、Slack alerts、Linear sync、Team seats",
      description:
        "卡片中展示的试用权益，每项包含 id、label、可选 detail 和 14px icon。建议保留三到四项。",
    },
    {
      name: "lossSummary",
      type: "string",
      defaultValue: '"Okta SSO and 12 seats"',
      description: "横幅中一句话说明试用结束后会失去什么，保持简短以维持单行布局。",
    },
    {
      name: "onAddPayment",
      type: "(signal: AbortSignal) => void | Promise<unknown>",
      description:
        "打开结账或账单门户。Promise 完成后进入已升级状态；抛错时显示错误和 Try again。省略时模拟 900ms 支付。",
    },
    {
      name: "onComparePlans",
      type: "() => void",
      description: "打开套餐比较页；省略时显示一条模拟提示，不改变页面。",
    },
    {
      name: "onManageBilling",
      type: "() => void",
      description: "已升级状态中的次级操作；省略时显示模拟提示。",
    },
    {
      name: "onDismiss",
      type: "() => void",
      description: "用户关闭提醒时调用。请持久化关闭状态，避免再次挂载时重新出现。",
    },
    {
      name: "onSnooze",
      type: "(snooze: TrialSnooze) => void",
      description:
        "选择提醒时间时调用，包含 option 与 until。请持久化 until，并在到期前停止渲染。",
    },
    {
      name: "collapseTo",
      type: '"pill" | "none"',
      defaultValue: '"pill"',
      description: "关闭或稍后提醒后的去向：折叠为可重新打开的胶囊，或直接移除。",
    },
    {
      name: "dismissible",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示关闭按钮。",
    },
    {
      name: "snoozable",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示稍后提醒菜单；不可用的时间选项会自动隐藏。",
    },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "typewriter-terminal": [
    {
      name: "steps",
      type: "TypewriterTerminalStep[]",
      description:
        "按顺序播放的命令会话。cwd 会应用到该命令及后续提示符，pause 是输出结束后的停顿秒数。",
    },
    {
      name: "title",
      type: "string",
      defaultValue: '"zsh"',
      description: "窗口标题栏中的会话名称。",
    },
    {
      name: "cwd",
      type: "string",
      defaultValue: '"~"',
      description: "初始工作目录；步骤设置 cwd 后沿用新的目录。",
    },
    {
      name: "symbol",
      type: "string",
      defaultValue: '"$"',
      description: "工作目录后的提示符。",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description: "播放速度倍率；1 时默认会话约十六秒，打字节奏由命令内容确定性生成。",
    },
    {
      name: "paused",
      type: "boolean",
      defaultValue: "false",
      description: "从外部暂停播放，速度会缓动到停止而不是瞬间截断。",
    },
    {
      name: "loop",
      type: "boolean",
      defaultValue: "true",
      description: "结束后稍作停留并清屏重播；关闭后停在最终提示符，由播放按钮重新开始。",
    },
    {
      name: "rows",
      type: "number",
      defaultValue: "11",
      description: "终端可见行数，窗口保持固定高度，较早内容向上滚动。",
    },
    {
      name: "copyable",
      type: "boolean",
      defaultValue: "true",
      description: "在标题栏显示复制按钮，复制全部命令，每行一条。",
    },
    {
      name: "accent",
      type: "string",
      description: "光标、进度、任务指示、链接与时间轴使用的颜色；默认为主题强调色。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"Terminal session"',
      description: "终端图形的可访问名称。",
    },
    {
      name: "caption",
      type: "ReactNode",
      description: "终端下方可选的可见说明，使用 figcaption 渲染。",
    },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "upgrade-prompt": [
    {
      name: "used",
      type: "number",
      defaultValue: "50",
      description: "当前周期已经使用的数量。默认演示为 50 次导出。",
    },
    {
      name: "limit",
      type: "number",
      defaultValue: "50",
      description: "当前套餐的上限。用量达到或超过上限时显示“已达到限制”，否则显示剩余数量。",
    },
    {
      name: "unit",
      type: "string",
      defaultValue: '"exports"',
      description: "被计数的对象，使用复数，例如 exports、seats 或 projects；会出现在标题、用量条与播报中。",
    },
    {
      name: "resetsOn",
      type: "string",
      defaultValue: '"Nov 1"',
      description: "当前额度重置的日期，用于说明文案与稍后提醒。",
    },
    {
      name: "plan",
      type: "UpgradePlan",
      description:
        "要推荐的下一个套餐，包含名称、月付与年付价格、币种、新上限、权益和限额表。默认是每月 20 美元或按年折算每月 16 美元的 Pro。",
    },
    {
      name: "interval",
      type: '"monthly" | "yearly"',
      description: "受控的计费周期；提供时由外部状态决定当前周期。",
    },
    {
      name: "defaultInterval",
      type: '"monthly" | "yearly"',
      defaultValue: '"yearly"',
      description: "非受控模式下首次渲染的计费周期。",
    },
    {
      name: "onIntervalChange",
      type: '(interval: "monthly" | "yearly") => void',
      description: "切换月付或年付时调用。",
    },
    {
      name: "onUpgrade",
      type: "(selection: UpgradeSelection, signal: AbortSignal) => Promise<void>",
      description:
        "开始升级。成功 resolve 后进入新限额状态；reject 时 Error.message 显示在价格下方并提供重试。卸载时会中止 signal。",
    },
    {
      name: "onUpgraded",
      type: "(selection: UpgradeSelection) => void",
      description: "升级成功并显示成功状态后调用，可用于刷新套餐或额度。",
    },
    {
      name: "onDismiss",
      type: "() => void",
      description: "点击“Maybe later”时调用，适合记录稍后提醒。卡片会保留原用量信息并显示提醒状态。",
    },
    {
      name: "onContinue",
      type: "() => void",
      description: "成功状态点击 Continue 时调用，通常用于关闭提示并重试刚才被阻止的操作。",
    },
    {
      name: "title",
      type: "React.ReactNode",
      description: "替换默认的限额标题，例如“You've used all 3 seats”。",
    },
    {
      name: "description",
      type: "React.ReactNode",
      description: "替换标题下方的说明文案。",
    },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "voice-recorder": [
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "wallet-stack": [
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "account-health": [
    {
      name: "account",
      type: "AccountHealthAccount",
      description: "客户名称、套餐、ARR、标识、合同起始日与续约日。",
    },
    {
      name: "periods",
      type: "AccountHealthPeriod[]",
      description: "每个时间范围一份数据，包含分数、上期分数、指标、摘要和推荐动作。各范围应保持相同数量的趋势点。",
    },
    {
      name: "period / defaultPeriod / onPeriodChange",
      type: "string",
      defaultValue: "第一个 period",
      description: "受控或非受控地选择时间范围；切换时摘要与动作会中止旧请求。",
    },
    {
      name: "summarize",
      type: "(input: { account; period }, signal: AbortSignal) => Promise<string>",
      description: "生成风险摘要。返回完整文本后卡片负责流式呈现，切换范围或重新生成时会中止。",
    },
    {
      name: "onAction",
      type: "(action, input: { account; period }, signal: AbortSignal) => Promise<void> | void",
      description: "执行推荐动作。返回 rejected Promise 时显示失败说明和重试。",
    },
    {
      name: "model",
      type: "{ name: string; mark?: ReactNode }",
      defaultValue: "Claude Sonnet 5.5",
      description: "摘要使用的模型名称与 14px 标识。",
    },
    {
      name: "asOf",
      type: "Date | string",
      description: "续约倒计时的基准日期；用于让服务端与测试得到稳定结果。",
    },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "agent-approvals": [
    {
      name: "requests",
      type: "ApprovalRequest[]",
      description: "按队列顺序排列的待审批工具调用；第一项默认获得焦点。",
    },
    {
      name: "rules",
      type: "ApprovalRule[]",
      description: "已有的长期允许规则。同 tool.id 命中，agent 作用域还要求 agent.id 相同。",
    },
    {
      name: "resolved",
      type: "ResolvedEntry[]",
      description: "按最新优先排列的历史决策，用于 Resolved 审计日志。",
    },
    { name: "reviewer", type: "string", defaultValue: '"Emma Collins"', description: "记录在决策与日志中的审批人。" },
    { name: "workspace", type: "string", defaultValue: '"Northwind"', description: "工作区名称，用于工作区范围规则。" },
    { name: "title", type: "string", defaultValue: '"Approvals"', description: "卡片标题。" },
    {
      name: "onDecision",
      type: "(decision: ApprovalDecision) => void | Promise<unknown>",
      description: "提交批准、拒绝或规则覆盖结果。返回 Promise 时保持发送态，reject 时显示错误、Retry 与 Deny。",
    },
    {
      name: "onRuleChange",
      type: "(change: { type: \"added\" | \"removed\"; rule: ApprovalRule }) => void",
      description: "新增或删除长期规则时调用，用于持久化。",
    },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "agent-console": [
    { name: "title", type: "string", description: "代理收到的任务，也是卡片标题。" },
    {
      name: "steps",
      type: "AgentConsoleStep[]",
      description: "按顺序排列的思考、工具调用与答案。新增步骤时保持稳定 id。",
    },
    {
      name: "status",
      type: '"running" | "stopped" | "done"',
      defaultValue: '"running"',
      description: "控制顶部运行光带和 Stop、Resume 或 Run again 按钮。",
    },
    { name: "tokens", type: "number", description: "当前 token 用量，变化时逐位滚动。" },
    { name: "cost", type: "number", description: "当前成本，单位为美元。" },
    { name: "runId", type: "string | number", defaultValue: "0", description: "新一轮运行时改变它，让旧日志退场。" },
    { name: "onStop", type: "() => void", description: "运行中显示 Stop；调用方应把 status 设为 stopped。" },
    { name: "onResume", type: "() => void", description: "停止后显示 Resume。" },
    { name: "onRestart", type: "() => void", description: "完成后显示 Run again。" },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "agent-cursor": [
    { name: "blocks", type: "DocBlock[]", description: "由标题、小标题和段落组成的只读文档块，使用稳定 id。" },
    { name: "meta", type: "string", description: "标题下方的次要信息，例如负责人和目标日期。" },
    { name: "edits", type: "AgentEdit[]", description: "按顺序播放的 rewrite、insert 与 fix 编辑；设置 run 时忽略。" },
    {
      name: "run",
      type: "(signal: AbortSignal) => Promise<AgentEdit[]>",
      description: "从真实代理获取编辑。Stop 或卸载时 signal 中止，失败时显示重试。",
    },
    {
      name: "agent",
      type: "{ name: string; mark?: ReactNode; color?: string }",
      description: "代理名称、24px 标识与光标、选区和变更底色使用的颜色。",
    },
    {
      name: "collaborator",
      type: "{ name: string; avatar?: string; color?: string } | null",
      description: "文档中的人类协作者；null 隐藏第二枚光标。",
    },
    { name: "autoPlay", type: "boolean", defaultValue: "true", description: "进入视口后自动开始播放。" },
    { name: "loop", type: "boolean", description: "默认示例会循环；悬停或聚焦卡片时暂停。" },
    { name: "speed", type: "number", defaultValue: "1", description: "光标移动、流式文本与停顿的速度倍率。" },
    { name: "onAccept", type: "(blocks: DocBlock[]) => void", description: "接受全部变更时返回编辑后的文档。" },
    { name: "onUndo", type: "(blocks: DocBlock[]) => void", description: "撤销变更时返回原始文档。" },
    { name: "onPhaseChange", type: "(phase: AgentCursorPhase) => void", description: "在 idle、thinking、editing、review 等阶段变化时调用。" },
    { name: "simulated", type: "boolean", description: "模拟运行时在状态播报中说明没有保存内容。" },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "agent-orchestrator": [
    {
      name: "goal",
      type: "string",
      defaultValue: "Compare our pricing page with four competitors and suggest changes",
      description: "主代理收到的目标，同时作为卡片标题。",
    },
    {
      name: "plan",
      type: "OrchestratorSubtask[]",
      description: "交给运行钩子的子任务。每个子任务包含 id、标题、指令与可选 workerId。",
    },
    {
      name: "workers",
      type: "OrchestratorWorker[]",
      description: "按顺序排列的模型泳道。最多四条并排，更多时会堆叠。",
    },
    {
      name: "lead",
      type: "{ name: string; mark?: ReactNode }",
      defaultValue: "Claude Opus 5.5",
      description: "负责规划与汇总的主代理名称与标识。",
    },
    {
      name: "run",
      type: "(context: OrchestratorRunContext) => AsyncIterable<OrchestratorEvent>",
      description: "产生 plan、dispatch、tool、output、usage、error、retry、result、summary 和 done 事件。",
    },
    {
      name: "concurrency / defaultConcurrency / onConcurrencyChange",
      type: "number",
      description: "1 到 4 的并发上限；受控或非受控，运行钩子通过 context 实时读取。",
    },
    {
      name: "autoStart",
      type: "boolean",
      defaultValue: "true",
      description: "进入视口后自动运行；减少动效时始终需要手动开始。",
    },
    {
      name: "onComplete",
      type: "(result: OrchestratorResult) => void",
      description: "汇总完成后返回摘要、用量、耗时、加速比与各泳道结果。",
    },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
  "agent-plan": [
    {
      name: "steps",
      type: "AgentPlanStep[]",
      description: "计划步骤，包含标题、状态、活动行、代理备注、错误和完成耗时。",
    },
    {
      name: "status",
      type: '"draft" | "running" | "paused" | "done"',
      description: "传入后组件完全受控，不再自行推进状态。",
    },
    { name: "goal", type: "string", description: "计划要完成的目标，显示在标题下并进入可访问名称。" },
    {
      name: "model",
      type: "{ name: string; mark?: ReactNode }",
      description: "编写计划的模型名称和 16px 标识。",
    },
    { name: "summary", type: "string", description: "完成后显示的一行摘要，总耗时由完成步骤累加。" },
    { name: "onApprove", type: "(steps: AgentPlanStep[]) => void", description: "批准草稿时返回最终顺序、已修剪标题且不含空步骤的计划。" },
    { name: "onChange", type: "(steps: AgentPlanStep[]) => void", description: "任何草稿编辑完成后调用。" },
    {
      name: "onStepAction",
      type: "(action: { type: \"retry\" | \"skip\"; step: AgentPlanStep }) => void",
      description: "失败步骤重试或跳过时调用。",
    },
    { name: "onKeepPlanning", type: "() => void", description: "请求代理再建议一个步骤。" },
    { name: "onPauseChange", type: "(paused: boolean) => void", description: "暂停或继续运行。" },
    { name: "className", type: "string", description: "根节点附加样式类名。" },
  ],
};
