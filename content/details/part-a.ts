import type { ComponentDetail } from "./types";

/** 基础 / 按钮 / 手势 / 菜单 */
export const detailsA: Record<string, ComponentDetail> = {
  button: {
    whenNotToUse: [
      "需要在原位显示成功与失败反馈时，用 action-button。",
      "主操作还带一组次要动作时，用 split-button。",
      "不可撤销的高危动作不要只靠一次点击，用 hold-to-confirm 或 confirm-morph。",
    ],
    keyboard: [
      { keys: "enter", action: "触发按钮当前动作" },
      { keys: "space", action: "与 Enter 一致，触发点击" },
    ],
    motion:
      "按下按宽度缩到 0.96 到 0.985，换标签时新文案上浮 2px 淡入，宽度走 spring.morph；reduced motion 下只淡入且宽度直接跳变。",
    responsive:
      "390px 下 sm 尺寸仍能并排两个；长标签会撑满一行，建议缩短文案或只留图标。",
    performance:
      "只渲染标签与图标节点，成本来自标签宽度测量；不要在一屏堆几十个带 morph 的按钮。",
    notesForAi:
      "客户端组件；asChild 会替换根节点，必须只有唯一子元素。loading 时仍可聚焦，不要重复绑定 onClick。",
  },
  "action-button": {
    whenNotToUse: [
      "只需一次点击、不需要 pending 与成功反馈时，用 button。",
      "用户要先读完后果再执行时，用 confirm-morph。",
      "结果需要长期停留在新状态时，用 action-swap。",
    ],
    keyboard: [
      { keys: "enter", action: "触发 onAction" },
      { keys: "space", action: "触发 onAction" },
    ],
    motion:
      "箭头向右带模糊淡出，成功后对勾用 pathLength 自绘；标签交叉淡入、宽度走 spring.morph，reduced motion 下只淡入。",
    responsive:
      "successLabel 与 pendingLabel 通常比 label 长，390px 下要给容器留出宽度余量。",
    performance:
      "resetAfterMs 的计时器在卸载时清理；pending 期间重复点击由状态拦住，不必自己再加节流。",
    notesForAi:
      "客户端组件；label 与 onAction 必填，onAction 返回 Promise 才会进入 pending。pending 用 aria-disabled 保留焦点。",
  },
  "split-button": {
    whenNotToUse: [
      "只有一个动作时用 button，拆成两半只会增加误点。",
      "次要动作超过六条时，用 dropdown-menu 单独承载。",
      "危险动作需要二次确认时，用 confirm-morph，不要塞进菜单。",
    ],
    keyboard: [
      { keys: "enter", action: "触发主操作" },
      { keys: "space", action: "触发主操作" },
      { keys: "down", action: "打开菜单并聚焦第一项" },
      { keys: "esc", action: "关闭菜单并回到触发器" },
    ],
    motion:
      "主标签按字形差分 morph，只有变化的字符上浮并带模糊；菜单项按 --i 依次入场，reduced motion 下只淡入。",
    responsive:
      "两半共享一行，390px 下长标签会挤压箭头触发器；主标签建议不超过 12 个字符。",
    performance:
      "菜单只在打开时挂载；标签按字符生成节点，超长标签会抬高节点数与测量成本。",
    notesForAi:
      "客户端组件；actions 至少一项，label 同时供主按钮与菜单触发器命名。省略 onClick 时主按钮不再有行为。",
  },
  "button-group": {
    whenNotToUse: [
      "分段互斥且需要单选语义时，用 segmented-control。",
      "动作各自独立且超过四段时，用 floating-button-group。",
      "同一动作的次要变体用 split-button，不要塞进分段。",
    ],
    keyboard: [
      { keys: "left", action: "在水平组内移到上一段" },
      { keys: "right", action: "移到下一段" },
      { keys: "home", action: "跳到第一段" },
      { keys: "end", action: "跳到最后一段" },
      { keys: "enter", action: "执行当前分段" },
    ],
    motion:
      "标签在预留宽度内交叉淡入并带模糊，未预留的宽度走 spring.morph；reduced motion 下改为瞬时淡入。",
    responsive:
      "容器放不下时开 collapseLabels，让带图标的分段只留图标，390px 下配合末尾菜单收纳其余动作。",
    performance:
      "每段都用 ResizeObserver 量宽，段数越多回调越贵；reserve 只列真实会出现的标签。",
    notesForAi:
      "客户端组件；label 必填作为组名。iconOnly 的分段仍需要 label，item 的 id 必须稳定。",
  },
  "floating-button-group": {
    whenNotToUse: [
      "分段互斥地选择同一枚值时，用 segmented-control。",
      "动作需要在原位显示结果时，用 action-button。",
      "动作超过六条时，用 dropdown-menu 收起，避免工具条排成图标墙。",
    ],
    keyboard: [
      { keys: "left", action: "水平工具条中左移焦点" },
      { keys: "right", action: "右移焦点" },
      { keys: "up", action: "垂直工具条中上移焦点" },
      { keys: "down", action: "下移焦点" },
    ],
    motion:
      "标签在预留宽度内交叉淡入并带轻微模糊，变体只改阴影层级；reduced motion 下只做瞬时淡入。",
    responsive:
      "iconOnly 在 390px 下最省空间且不换行；必须显示文案时建议不超过六个字符。",
    performance:
      "成本主要在 Tooltip 与标签测量，items 变化会重测宽度；不要在滚动中每帧重建 items。",
    notesForAi:
      "客户端组件；label 必填。shortcut 只是提示，组件不绑定按键；pressed 用 aria-pressed 表达。",
  },
  "expanding-button-group": {
    whenNotToUse: [
      "需要分组标题与多级分类时，用 dropdown-menu。",
      "只是状态切换而非动作时，用 segmented-control。",
      "危险动作靠按住防误触时，用 hold-to-confirm。",
    ],
    keyboard: [
      { keys: "left", action: "移到上一个动作" },
      { keys: "right", action: "移到下一个动作" },
      { keys: "home", action: "跳到第一个动作" },
      { keys: "end", action: "跳到最后一项" },
      { keys: "enter", action: "执行当前动作" },
    ],
    motion:
      "只有一项展开标签，标签从图标后滑出并带轻微模糊；reduced motion 下直接淡入，不做位移。",
    responsive:
      "展开后宽度增长明显，390px 下建议最多三个动作，标签保持动词短语。",
    performance:
      "展开由悬停与焦点驱动，四像素迟滞避免抖动；宽度动画会触发布局，列表里不要大量实例化。",
    notesForAi:
      "客户端组件；label 必填，defaultExpanded 为空时默认展开第一个可用动作。onSelect 返回 false 可跳过 doneLabel。",
  },
  "copy-button": {
    whenNotToUse: [
      "需要展示并编辑完整代码时，用 code-block 自带的复制入口。",
      "复制后还要接多步流程时，用 action-button 组合。",
      "图标含义不清时不要用 iconOnly，改用带文案的 button。",
    ],
    keyboard: [
      { keys: "enter", action: "复制 value 到剪贴板" },
      { keys: "space", action: "复制 value 到剪贴板" },
    ],
    motion:
      "图标按 spring.snappy 从 0.7 缩放归位，成功对勾用 pathLength 自绘且不加模糊；reduced motion 下只淡入。",
    responsive:
      "Copied 比 Copy 长，390px 下相邻操作要给宽度余量；iconOnly 在窄屏最稳。",
    performance:
      "反馈依赖 1.8 秒计时器，成本极低；列表里每行都放实例不如用一处共享入口。",
    notesForAi:
      "客户端组件，状态自管；iconOnly 时必须传 label 作为可访问名称。value 变化不会重置 Copied 状态。",
  },
  "confirm-morph": {
    whenNotToUse: [
      "后果需要大段说明时，用 dialog 承载确认。",
      "普通一次性提交用 action-button，不必展开问题面。",
      "浮动层里就地确认用 confirm-popover，按住防误触用 hold-to-confirm。",
    ],
    keyboard: [
      { keys: "enter", action: "确认当前问题" },
      { keys: "esc", action: "取消并回到静止按钮" },
      { keys: "tab", action: "在取消与确认之间移动焦点" },
    ],
    motion:
      "同一枚药丸在问题、处理中与结果之间切换，宽度用无过冲的短弹簧伸缩，各面按自然宽度交叉淡入；reduced motion 下去掉位移。",
    responsive:
      "prompt 过长会把药丸撑宽，390px 下建议不超过 12 个字；两段按钮会自动换行。",
    performance:
      "内置确认超时与结果超时两个计时器，指针停留会暂停；展开态触发布局，列表里不要大量实例化。",
    notesForAi:
      "客户端组件；state 与 onStateChange 同时传才是受控。confirmMode 为 hold 或 countdown 时必须给出对应时长。",
  },
  "action-swap": {
    whenNotToUse: [
      "一次提交后回位（保存、复制）时，用 action-button。",
      "需要单选语义时，用 segmented-control 或 toggle-group。",
      "执行前要二次确认时，用 confirm-morph。",
    ],
    keyboard: [
      { keys: "enter", action: "推进到下一个状态" },
      { keys: "space", action: "推进到下一个状态" },
    ],
    motion:
      "标签按字形上浮并带模糊，图标在 spring.snappy 下交换，成功态用 clipPath 擦入；reduced motion 下只淡入。",
    responsive:
      "states 中最长的标签决定宽度，390px 下让各状态等长，避免宽度反复跳动。",
    performance:
      "工作态最短 450ms 以保证可读，代价是一次人为等待；不要用它做高频切换。",
    notesForAi:
      "客户端组件；value 与 onValueChange 同时传才是受控。onAction 返回 Promise 才显示 pendingLabel，reject 显示 failureLabel。",
  },
  "icon-morph": {
    whenNotToUse: [
      "图标要承担动作语义时，用 button 包住并补 aria-label。",
      "形态不在支持列表内时，直接用 lucide-react 的静态图标。",
      "整表大量图标同时切换时，用静态图标加 CSS 过渡。",
    ],
    motion:
      "两态之间线条旋转、路径插值，走可反向的 spring.morph；reduced motion 下时长归零，直接切到末态。",
    responsive:
      "只受 size 与 strokeWidth 控制；390px 下建议 size 不小于 18、strokeWidth 不低于 1.5。",
    performance:
      "每个图标只是几条 motion.path，成本低；一屏几十个同时切换会让弹簧持续重定向。",
    notesForAi:
      "客户端组件；装饰性 svg，已设 aria-hidden 与 focusable=false，必须放进带可访问名称的按钮。",
  },
  "hold-to-confirm": {
    whenNotToUse: [
      "用户需要先读清后果时，用 dialog。",
      "正常保存提交用 action-button，不必按住。",
      "需要即时撤销的删除用 swipe-actions 配合 undo-toast。",
    ],
    keyboard: [
      { keys: "space", action: "按住推进填充，提前松手回退" },
      { keys: "enter", action: "同 Space，按住到完成才提交" },
      { keys: "tab", action: "焦点离开按钮即取消按住" },
    ],
    motion:
      "填充沿线性时间轴推进，提前松手用 spring.smooth 回退，完成后标签换成自绘对勾；reduced motion 下填充瞬时跳变。",
    responsive:
      "宽度超过 220px 时按下只缩到 0.985；390px 下 label 建议不超过 10 个字符。",
    performance:
      "按住依赖一条 animate 与 clipPath，成本低；pointermove 每次都在判定是否滑出，列表里不要多实例。",
    notesForAi:
      "客户端组件；label 必填并说明指令与动作。confirmed 传入即受控，重置时要把它设回 false。",
  },
  "swipe-actions": {
    whenNotToUse: [
      "桌面为主的批量操作，用 dropdown-menu 或 filter-toolbar。",
      "行内操作需要解释文字时，用 context-menu。",
      "危险删除需要按住防误触时，用 hold-to-confirm。",
    ],
    keyboard: [
      { keys: "esc", action: "收起当前打开的行" },
      { keys: "down", action: "在更多操作菜单内下移" },
      { keys: "up", action: "上移" },
      { keys: "enter", action: "执行聚焦的菜单项" },
    ],
    motion:
      "拖动过 8px 阈值才判定方向，越界有橡皮筋阻力，松手按速度投影落位；reduced motion 下去掉回弹直接落位。",
    responsive:
      "每个动作占 76px，390px 下每侧最多两三个，再多会把整行推满；行标题建议单行截断。",
    performance:
      "每行都持 pointer 监听与 MotionValue，长列表建议虚拟化；同一时间只允许一行打开。",
    notesForAi:
      "客户端组件；SwipeActions 必须包住 SwipeActionsRow 才有单开行与 Escape 收起。手势不是唯一入口，要保留更多操作菜单。",
  },
  reactions: {
    whenNotToUse: [
      "需要说清具体意见时，用 comment-thread 或 chat-thread。",
      "选项多到需要搜索时，用 emoji-picker。",
      "只展示计数、不允许本人参与时，用 badge。",
    ],
    keyboard: [
      { keys: "left", action: "在回应胶囊之间左移" },
      { keys: "right", action: "右移" },
      { keys: "enter", action: "切换聚焦胶囊的我方回应" },
      { keys: "esc", action: "关闭选择面板并回到加号" },
    ],
    motion:
      "胶囊用共享布局动画增删换位，计数按方向滚动，面板从加号弹出；reduced motion 下计数不滚动，只淡入。",
    responsive:
      "胶囊会换行，390px 下建议只留四到六个常用反应，其余收进面板。",
    performance:
      "每颗胶囊与每个数字都是独立的 Motion 节点，高频计数更新建议合并为批量刷新。",
    notesForAi:
      "客户端组件；value 与 onValueChange 同时传才是受控，非受控用 defaultValue。计数归零的反应会自动离场。",
  },
  "dropdown-menu": {
    whenNotToUse: [
      "常用动作只有两三个时，直接排成 button-group。",
      "需要在任意位置右键唤起时，用 context-menu。",
      "浮层里带多选或表单控件时，用 popover。",
    ],
    keyboard: [
      { keys: "enter", action: "打开菜单并聚焦第一项" },
      { keys: "down", action: "打开菜单或移到下一项" },
      { keys: "up", action: "移到上一项" },
      { keys: "esc", action: "关闭菜单并回到触发器" },
    ],
    motion:
      "菜单从触发器一侧展开并淡入，条目按 --i 依次入场；高亮条鼠标时滑行、键盘时瞬移，reduced motion 下不滑行。",
    responsive:
      "align=end 与 collisionPadding=12 让 390px 下菜单贴边并夹在视口内，条目建议不超过 16 个字符。",
    performance:
      "内容经 Portal 只在打开时渲染，成本低；父级高频更新时不要传入长度频繁变化的 items。",
    notesForAi:
      "客户端组件；label 必填并作为触发器文案。条目以 label 作 key，同一菜单内的标签不能重复。",
  },
  "context-menu": {
    whenNotToUse: [
      "主操作应始终可见时，用 dropdown-menu，右键在触屏上不可发现。",
      "目标本身是可点击控件时不要包，改用 dropdown-menu。",
      "需要长表单或分组配置时，用 popover。",
    ],
    keyboard: [
      { keys: "enter", action: "目标聚焦时打开菜单" },
      { keys: "space", action: "同 Enter，打开菜单" },
      { keys: "down", action: "在菜单内移到下一项" },
      { keys: "esc", action: "关闭菜单并回到目标" },
    ],
    motion:
      "菜单从指针处生长并淡入，高亮条鼠标时滑行、键盘时瞬移；reduced motion 下取消缩放生长与滑行。",
    responsive:
      "菜单宽度固定 208px 并夹在视口内 8px，390px 下贴边显示；条目建议不超过 12 个汉字。",
    performance:
      "Portal 首次打开后常驻，每次打开换 key 重新挂载；不要给长列表的每一行包一个实例。",
    notesForAi:
      "客户端组件；children 要可聚焦且不要自带点击行为。checked 只画勾，状态需要写进 label。",
  },
  "user-menu": {
    whenNotToUse: [
      "只展示头像与姓名时，用 avatar 或 avatar-group。",
      "菜单项超过六条或需要分组标题时，用 dropdown-menu 自己组织。",
      "只想切换主题时，用 switch 或 segmented-control。",
    ],
    keyboard: [
      { keys: "enter", action: "打开面板并聚焦首项" },
      { keys: "down", action: "在菜单项之间下移" },
      { keys: "up", action: "在菜单项之间上移" },
      { keys: "esc", action: "关闭面板并回到触发器" },
      { keys: "left", action: "在主题或状态组内左移选择" },
    ],
    motion:
      "桌面面板从触发器按临界阻尼弹簧缩放展开，行依次跟随；窄屏改为底部抽屉滑入，reduced motion 下只淡入。",
    responsive:
      "窄于 640px 自动换成底部抽屉，390px 下靠遮罩、下滑或外部点击关闭，showName 隐藏。",
    performance:
      "面板经 Portal 挂载并监听 matchMedia，只有形态切换才重渲染；不要逐帧读 window.innerWidth。",
    notesForAi:
      "客户端组件；user 必填。open 与 onOpenChange 同时传才是受控；theme 只上报选择，写入页面由应用负责。",
  },
};