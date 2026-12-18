import type { ComponentDetail } from "./types";

/** 活动 / 媒体 / 浮层 / 消息 */
export const detailsE: Record<string, ComponentDetail> = {
  timeline: {
    whenNotToUse: [
      "需要按列排序或逐项对比大量结构化字段时，用 sortable-data-table，而不是按天分组的活动流。",
      "只是展示一段静态说明或单条信息时，用 card 这类容器即可，不必引入带时间轴与分组的组件。",
      "内容是两个人来回对话的消息时，用 chat-thread，而不是单向的活动时间线。",
    ],
    keyboard: [
      { keys: "up", action: "焦点移到上一条更新" },
      { keys: "down", action: "焦点移到下一条更新" },
      { keys: "home", action: "跳到第一条更新" },
      { keys: "end", action: "跳到最后一条更新" },
      { keys: "enter", action: "展开或收起当前更新的详情" },
    ],
    motion: "行进入视口时标记弹入、连线自上向下绘制，新更新从顶部滑入并推动其余行下滑。偏好 reduced motion 时改为零位移的瞬时淡入。",
    responsive: "390px 窄屏下时间与正文压缩为紧凑单列、日标题与行垂直堆叠；设置 maxHeight 可让长列表在内部滚动而不拉长页面。",
    performance: "每条事件渲染一个动画行并挂载进入视口的观察器，事件很多时应配合 maxHeight 内部滚动与稳定的 now，避免反复重排与格式化。",
    notesForAi:
      "组件以 \"use client\" 运行，events、now、label 为必填；now 用时间戳驱动相对时间，day 分组依赖 timeZone，服务端渲染务必固定 timeZone 以免水合不一致。",
  },
  "comment-thread": {
    whenNotToUse: [
      "内容是严格时间顺序、无需嵌套回复与反应的消息流时，用 chat-thread 更合适。",
      "只需要展示静态短评、不需要编辑/删除/回复时，用 card 或 expandable-text，避免过度交互。",
      "需要按字段排序与对比的结构化记录时，用 sortable-data-table，而非讨论串。",
    ],
    keyboard: [
      { keys: "mod+enter", action: "发送当前评论" },
      { keys: "up", action: "在 @ 提及候选中上移" },
      { keys: "down", action: "在 @ 提及候选中下移" },
      { keys: "enter", action: "选中当前提及候选或确认删除" },
      { keys: "esc", action: "取消回复或关闭提及与反应面板" },
    ],
    motion: "回复插入与折叠以高度弹簧展开，反应计数滚动，解决线程时整段与 Resolved 徽标交叉淡化变形。reduced motion 下改为瞬时淡入淡出、无高度弹簧。",
    responsive: "390px 窄屏下评论操作、反应面板与删除确认可换行并弹簧调整高度；嵌套回复缩进收窄以保留正文宽度。",
    performance: "每次变更返回全新的评论树以便父级直接存储，深层回复递归渲染，应通过 maxDepth 限制嵌套层级控制成本。",
    notesForAi:
      "组件是 \"use client\" 且 forwardRef；受控用 comments/resolved 配 onCommentsChange/onResolvedChange，否则用 defaultComments/defaultResolved；currentUser 必填，正文里的 @姓名 高亮依赖 people 列表。",
  },
  "chat-thread": {
    whenNotToUse: [
      "需要按天分组浏览历史事件、带日标签的审计流时，用 timeline，而非实时聊天。",
      "需要可嵌套回复、可编辑并带解决状态的讨论串时，用 comment-thread。",
      "只是一条系统通知或短暂提示时，用 alert 或 toast，不该占用整块聊天界面。",
    ],
    keyboard: [
      { keys: "enter", action: "发送当前消息" },
      { keys: "shift+enter", action: "在消息输入框中换行" },
      { keys: "esc", action: "关闭表情反应面板" },
      { keys: "left", action: "在反应面板的 emoji 间左移" },
      { keys: "right", action: "在反应面板的 emoji 间右移" },
    ],
    motion: "新消息以缩放、模糊与位移从发送方一侧弹入，贴底时内容向上弹簧增长保持最新消息可见，正在输入的三点循环跳动。reduced motion 下改为淡入、无位移与弹簧。",
    responsive: "390px 窄屏下气泡最大宽度受限、图片按数量自适应宫格列数，输入框约六行后内部滚动；未读消息 pill 悬浮在视口底部。",
    performance: "消息分组、日期分隔与已读回执均在 useMemo 内计算；图片附件应带 width/height 预留空间，受控列表避免每次全量重渲染。",
    notesForAi:
      "组件是 \"use client\" 且 forwardRef；participants 与 currentUserId 必填，受控传 messages 否则用 defaultMessages；贴底逻辑依赖内部滚动容器，滚动与聚焦通过 scrollToBottom/focusComposer 句柄控制。",
  },
  "image-compare": {
    whenNotToUse: [
      "只是并排展示两张彼此独立的图片而非同一画面的前后对比时，用 carousel 或普通图片布局。",
      "需要放大查看单张图片细节时，用 dialog 做放大预览，而不是拖拽分割对比。",
    ],
    keyboard: [
      { keys: "left", action: "向左移动分割线，按住 shift 步进 10%" },
      { keys: "right", action: "向右移动分割线，按住 shift 步进 10%" },
      { keys: "home", action: "把分割线推到一端" },
      { keys: "end", action: "把分割线推到另一端" },
    ],
    motion: "拖拽时手柄 1:1 跟随、越过边缘橡皮筋回弹，松手以弹簧带惯性归位；切换 orientation 时分割线绕中心转 90°。reduced motion 下取消橡皮筋与旋转弹簧，直接跳变。",
    responsive: "框架比例由 aspectRatio 决定并随容器缩放，390px 窄屏下竖向对比更省横向空间；标签 chip 会随分割线逼近而淡出，避免重叠。",
    performance: "用 ResizeObserver 仅测量框架与标签尺寸，clipPath 与手柄位置走 motion 值逐帧更新、不触发 React 重渲染；大图应控制分辨率。",
    notesForAi:
      "组件是 \"use client\"；before/after 传带 alt 的图片节点，position 受控并配 onPositionChange，否则用 defaultPosition；手柄是 role=\"slider\" 需提供 label，键盘才可操作。",
  },
  carousel: {
    whenNotToUse: [
      "内容很多、需要搜索与筛选时，用卡片网格或 sortable-data-table，而不是横向翻页。",
      "只有两三张且同屏就能完整展示的图片时，直接用网格或 image-compare，不必用轮播。",
    ],
    keyboard: [
      { keys: "left", action: "切到上一张幻灯片" },
      { keys: "right", action: "切到下一张幻灯片" },
      { keys: "home", action: "跳到第一张" },
      { keys: "end", action: "跳到最后一张" },
    ],
    motion: "幻灯片随距中心距离缩放变暗、指示点拉伸成随行 pill，拖拽或惯性甩动吸附到最近一页。reduced motion 下自动轮播被禁用，切换改为瞬时。",
    responsive: "每张宽度由 slideSize 控制，默认 min(80cqw,340px)，390px 下邻页露出作为可滑动提示，控件在底部成行堆叠。",
    performance: "所有幻灯片常驻 DOM，靠一个共享 motion 值驱动缩放与透明度避免逐帧重渲染；幻灯片数量多会增加初始渲染成本，应加以限制。",
    notesForAi:
      "组件是 \"use client\"；label 必填、children 每项一张幻灯片；受控用 index + onIndexChange，否则用 defaultIndex；只有同时给出 interval 与 autoplay 才启用自动轮播，且 reduced motion 下自动禁用。",
  },
  "card-stack": {
    whenNotToUse: [
      "需要横向对比多项属性时，用 sortable-data-table 或卡片网格，而不是逐张翻牌决策。",
      "只是一片无需逐项决策的静态内容时，用 card 或 timeline，避免强制逐张处理。",
    ],
    keyboard: [
      { keys: "left", action: "把当前卡片判为左侧动作" },
      { keys: "right", action: "把当前卡片判为右侧动作" },
      { keys: "backspace", action: "撤销上一步决定" },
      { keys: "mod+z", action: "撤销上一步决定" },
    ],
    motion: "拖拽卡片随手势倾斜，超过阈值或被快速甩出时飞离屏幕，下层卡片随之抬升；撤销时卡片从原出口飞回。reduced motion 下改为淡入淡出、无位移与甩动。",
    responsive: "卡片尺寸随舞台宽度自适应，390px 窄屏下操作按钮与提示堆叠到卡片下方；仅渲染可见的少量卡片以控制堆叠高度。",
    performance: "只渲染窗口内最多四张卡片、其后延迟挂载；拖拽用 motion 值直接驱动避免重渲染，卡片内容应保持轻量。",
    notesForAi:
      "组件是 \"use client\" 且为泛型；getKey、getLabel、renderCard 必填，进度默认内部维护，决策通过 onDecide 上报；舞台需可聚焦，方向键才会生效。",
  },
  dialog: {
    whenNotToUse: [
      "需要从侧边滑出、可长期驻留的面板时用 drawer，而非居中对话框。",
      "移动端从底部升起、可分档停靠的轻量任务用 bottom-sheet。",
      "只是短暂的悬浮说明或附加信息用 popover 或 tooltip，不必打断用户。",
    ],
    keyboard: [
      { keys: "esc", action: "关闭对话框" },
      { keys: "tab", action: "在对话框内循环切换焦点" },
    ],
    motion: "打开时遮罩淡入、内容上移 8px 并按弹簧放大，关闭更短更轻、从当前位置收回。reduced motion 下改为瞬时淡入。",
    responsive: "390px 窄屏下内容宽度收紧、留白减小，长内容在对话框内部滚动而非撑破视口。",
    performance: "内容通过 Portal 挂载到 body，关闭动画期间用 AnimatePresence 保持挂载以便中途重定向；避免在内容里塞入重型长列表。",
    notesForAi:
      "组件是 \"use client\"、基于 Radix Dialog；DialogContent 必须提供 title（可含 description），受控用 open + onOpenChange；内容经 Portal 渲染，需置于 Radix Root 内。",
  },
  drawer: {
    whenNotToUse: [
      "需要居中打断式的确认或表单时用 dialog，而非从边缘滑出的面板。",
      "移动端从底部升起、可拖拽分段停靠的操作用 bottom-sheet。",
    ],
    keyboard: [
      { keys: "esc", action: "关闭抽屉" },
      { keys: "tab", action: "在抽屉内循环切换焦点" },
    ],
    motion: "面板从自身边缘弹簧滑入，关闭时更快收回并保留拖拽甩动的速度。reduced motion 下改为淡入淡出并禁用拖拽。",
    responsive: "side 决定左/右/上/下滑出，390px 窄屏下建议用 bottom 或接近全宽；传 container 可把抽屉锚定在指定元素边缘。",
    performance: "面板经 Portal 挂载，关闭时用 AnimatePresence 保持挂载以播放退场；拖拽用 motion 值驱动避免重渲染。",
    notesForAi:
      "组件是 \"use client\"、基于 Radix Dialog；DrawerContent 必填 title、side 默认 right，受控用 open + onOpenChange；可选 container 指定挂载容器（需 position: relative 与 overflow: hidden）。",
  },
  "bottom-sheet": {
    whenNotToUse: [
      "决策必须打断用户并居中展示时用 dialog。",
      "宽屏布局下的侧边面板用 drawer。",
      "只需一个可关闭的轻量悬浮卡片时用 popover。",
    ],
    keyboard: [
      { keys: "up", action: "展开到下一档高度" },
      { keys: "down", action: "收起到上一档高度" },
      { keys: "home", action: "展开到最高档" },
      { keys: "end", action: "收起到最低档" },
      { keys: "esc", action: "关闭底部面板" },
    ],
    motion: "面板从底部升起并在各 detent 间弹簧切换，向上拉伸橡皮筋、向下跟随手指关闭，背景遮罩随位置连续变暗。reduced motion 下改为瞬时跳档与淡入淡出。",
    responsive: "高度用视口比例 detents（如 0.45 / 0.92），390px 窄屏下从底部全宽升起；展开到最高档时内容区在内部滚动。",
    performance: "背景遮罩由面板位置的 motion 值派生，拖拽与停靠都不触发重渲染；用 ResizeObserver 在视口变化时重算档位。",
    notesForAi:
      "组件是 \"use client\"、基于 Radix Dialog；title 必填，detents 为视口高度比例数组，受控用 open + onOpenChange；trigger 作为触发按钮，关闭后焦点回到它。",
  },
  "undo-toast": {
    whenNotToUse: [
      "只是一次性成功或错误提示、无需撤销时用 toast。",
      "需要多条消息排队堆叠管理时用 toast-stack。",
      "需要常驻顶部的公告条时用 announcement-bar。",
    ],
    keyboard: [
      { keys: "mod+z", action: "撤销最近一次删除" },
      { keys: "esc", action: "放弃撤销、立即确认删除" },
    ],
    motion: "删除的行在原地高度坍塌并模糊右移淡出，撤销时按原索引错峰弹回，提示条上浮缩放进入。reduced motion 下仅保留透明度变化。",
    responsive: "提示条相对列表容器（toastPlacement=container）或视口底部（viewport）定位，390px 窄屏下横向铺满并自动换行摘要。",
    performance: "用单个环形进度与定时器管理倒计时，hover 或聚焦时暂停；行数多时应分页或限制同批删除，避免大量并行动画。",
    notesForAi:
      "组件是 \"use client\"、泛型且 forwardRef；label、getKey、renderItem 必填，受控用 items + onItemsChange 否则用 defaultItems；倒计时到期调用 onCommit、撤销调用 onUndo，toastPlacement 决定挂载位置。",
  },
  popover: {
    whenNotToUse: [
      "需要悬停即展开的富内容预览时用 hover-card，而非需要点击的 popover。",
      "只是一句简短说明、无需承载交互内容时用 tooltip。",
      "内容是一整块表单或需要打断用户的确认时用 dialog 或 bottom-sheet。",
    ],
    keyboard: [
      { keys: "enter", action: "在触发器上打开面板" },
      { keys: "space", action: "在触发器上打开面板" },
      { keys: "esc", action: "关闭面板并把焦点送回触发器" },
    ],
    motion: "面板按 data-state 缩放淡入并从触发器方向位移，关闭更快反向退出。reduced motion 下取消位移与缩放，只保留淡入淡出。",
    responsive: "面板按碰撞边界翻转避免超出视口，390px 窄屏下宽度收窄、必要时接近全宽；内容超长时内部滚动。",
    performance: "内容经 Portal 仅在打开时挂载，面板内避免放重型组件；触发器打开时不做缩放，以免破坏 Radix 的位置测量。",
    notesForAi:
      "组件是 \"use client\"、基于 Radix Popover；用 Popover、PopoverTrigger、PopoverContent 组合，面板经 Portal 挂载，置于 Radix Root 内即可，受控用 open + onOpenChange。",
  },
  "hover-card": {
    whenNotToUse: [
      "面板需要点击后停留并可交互时用 popover，而非悬停即关闭的 hover-card。",
      "只是一行简短文字提示时用 tooltip。",
      "内容多或带表单、需要打断用户时用 dialog。",
    ],
    keyboard: [
      { keys: "esc", action: "关闭当前预览卡片" },
      { keys: "tab", action: "移动焦点，触发器失焦后预览随之关闭" },
    ],
    motion: "指针或焦点进入后延迟展开、内容按尺寸缩放淡入，离开淡出，指针可从触发器移入卡片而不关闭。reduced motion 下只淡入淡出、不缩放位移。",
    responsive: "390px 窄屏下预览宽度受碰撞边界约束并可能翻转到上方；触屏改为轻点切换，同一时刻只开一张。",
    performance: "预览仅在打开时经 Portal 渲染，内容保持只读且轻量，避免在卡片内挂载重型可交互列表。",
    notesForAi:
      "组件是 \"use client\"、基于 Radix HoverCard；触发器必须可聚焦，内容经 Portal 仅在 open 时渲染；用 HoverCard、HoverCardTrigger、HoverCardContent 组合，受控用 open + onOpenChange。",
  },
  tooltip: {
    whenNotToUse: [
      "提示内容较长或含交互、需要停留时用 hover-card。",
      "需要点击触发并承载操作内容时用 popover。",
      "关键信息不要只放在 tooltip 里，应放进正文或 alert 保证可达。",
    ],
    motion: "文本变化时交叉淡入并按新尺寸弹性调整，过渡结束后才卸载旧文本。reduced motion 下取消位移与尺寸弹性，只保留淡入淡出。",
    responsive: "气泡按碰撞边界翻转避免超出视口，390px 窄屏下宽度受 max-width 限制并可换行，不改变触发元素的布局。",
    performance: "仅在悬停或聚焦时经 Portal 渲染单个气泡，多条提示共用内部 Provider 的延迟，避免频繁重建。",
    notesForAi:
      "组件是 \"use client\"、内部已包裹 Radix Tooltip Provider 与 Portal；用 Tooltip、TooltipTrigger、TooltipContent 组合即可，无需额外 Provider，触发元素必须可聚焦，受控用 open + onOpenChange。",
  },
  "share-access": {
    whenNotToUse: [
      "只是展示一串只读成员头像、无需编辑权限时用 avatar-group。",
      "需要一个与分享无关的通用设置弹层时用 popover 或 dialog。",
    ],
    keyboard: [
      { keys: "up", action: "在邀请建议列表中上移" },
      { keys: "down", action: "在邀请建议列表中下移" },
      { keys: "enter", action: "选中建议或提交已输入的地址" },
      { keys: "backspace", action: "先标记最后一个成员，再按删除移除" },
      { keys: "esc", action: "关闭邀请建议列表" },
    ],
    motion: "成员行新增与移除以高度和位移过渡，角色菜单缩放淡入，移除后 5 秒内可撤销并恢复原位置。reduced motion 下改为瞬时。",
    responsive: "390px 窄屏下成员行与角色选择换行堆叠、邀请输入与建议列表全宽；角色菜单向下展开避免超出视口。",
    performance: "成员角色菜单经 DropdownMenu Portal 按需渲染；成员很多时列表应虚拟化或分页，避免每行都挂载菜单。",
    notesForAi:
      "组件是 \"use client\"；受控用 members/access/linkRole 配 onMembersChange/onAccessChange/onLinkRoleChange，否则用 default*；title 决定标题与可访问名，角色菜单通过 DropdownMenu Portal 渲染。",
  },
  "confirm-popover": {
    whenNotToUse: [
      "只需轻量二次确认、不要求逐字输入时，用 dialog 的确认按钮即可，不必强制打字。",
      "操作可撤销、无需阻断时，用 toast 或 undo-toast 提供撤销入口更轻。",
    ],
    keyboard: [
      { keys: "enter", action: "在输入框内匹配后提交确认" },
      { keys: "esc", action: "取消并关闭卡片" },
    ],
    motion: "触发器状态在箭头与输入框之间弹簧 morph，失败时卡片抖动、成功后形变为对勾。reduced motion 下抖动改为即时切换。",
    responsive: "卡片沿触发器锚定并在碰撞时翻转，390px 窄屏下宽度收窄接近全宽、输入框与按钮换行。",
    performance: "卡片经内部 popover 的 Portal 按需挂载，confirmText 校验与 aria-live 进度轻量，避免在卡片内放重型内容。",
    notesForAi:
      "组件是 \"use client\"；children 为触发器文案、title 必填，onConfirm 返回 Promise 驱动 pending/success/error 状态；设置 confirmText 才要求逐字输入解锁，打开后焦点进入确认输入框。",
  },
  alert: {
    whenNotToUse: [
      "需要自动消失、非阻断的短暂提示用 toast。",
      "需要用户确认或撤销的操作反馈用 dialog 或 undo-toast。",
    ],
    motion: "出现时高度与透明度同时过渡，收起时内容在动画结束后才移出；标题变化交叉淡入，旧文案退出期间 aria-hidden。reduced motion 下只淡入淡出、不位移缩放。",
    responsive: "390px 窄屏下图标与文字换行、关闭按钮固定在角上；长文案自然折行不截断。",
    performance: "纯静态容器渲染成本低，仅在 open 切换时挂载与收起；不要把大量 alert 当列表堆叠，多提示交给 toast-stack。",
    notesForAi:
      "组件是 \"use client\"；title 必填、tone 决定温和的 polite status 还是打断式的 alert；受控用 open + onDismiss，纯展示不 Portal，交互需客户端渲染。",
  },
  toast: {
    whenNotToUse: [
      "需要多条排队与堆叠管理时用 toast-stack。",
      "需要常驻顶部的公告条用 announcement-bar。",
      "操作需要可撤销入口时用 undo-toast。",
    ],
    motion: "卡片以位移加缩放从屏幕边缘弹入、退出淡出下移，向左或向右拖甩都能关闭。reduced motion 下改为淡入淡出。",
    responsive: "位置由父级或堆叠容器决定，390px 窄屏下横向铺满并换行标题与说明，拖甩方向随布局自适应。",
    performance: "只有传 onOpenChange 才自动计时，且悬停、聚焦或标签页隐藏时暂停；避免同时渲染大量 toast，多提示交给 toast-stack 统一 limit。",
    notesForAi:
      "组件是 \"use client\"；title 必填、description 可选，传 open + onOpenChange 才受控并启用自动计时与暂停逻辑；卡片本身不 Portal，定位交给外层容器或 toast-stack。",
  },
  "toast-stack": {
    whenNotToUse: [
      "只需要一条固定位置的提示时用 toast 即可。",
      "需要常驻公告条或带倒计时的横条时用 announcement-bar。",
      "操作需要撤销入口时用 undo-toast。",
    ],
    keyboard: [
      { keys: "alt+t", action: "把焦点移入消息堆叠并展开" },
      { keys: "esc", action: "关闭当前聚焦的消息" },
    ],
    motion: "新消息从角落滑入并缩放，折叠的堆叠在悬停或聚焦时扇开成列表。reduced motion 下取消缩放与滑动，只保留淡入淡出。",
    responsive: "位置可选右下、底部居中或左下，390px 窄屏下改为底部铺满；contained 时锚定在最近的定位祖先内。",
    performance: "由 ToastStackProvider 统一管理队列与 limit（默认 12 条），超出者排队；避免同时展开大量计时器造成频繁重渲染。",
    notesForAi:
      "组件是 \"use client\"；消费方必须位于 ToastStackProvider 内并用 useToastStack 派发，ToastStack（viewport）在 Provider 内渲染一次；label/position/visibleToasts/hotkey 可配，contained 用于把堆叠限制在局部容器。",
  },
  "announcement-bar": {
    whenNotToUse: [
      "需要短期、可自动消失的提示用 toast。",
      "需要可撤销的即时反馈用 undo-toast。",
      "一般性状态提示而非营销横幅时用 alert。",
    ],
    motion: "多条消息轮播时以位移加模糊切换，关闭时整条高度坍塌。reduced motion 下默认停止轮播、取消位移与模糊。",
    responsive: "横贯顶部的整条，390px 窄屏下消息、操作与关闭按钮换行堆叠；多条时每次只展示一条避免溢出。",
    performance: "轮播与倒计时用单一计时器，悬停、聚焦或标签页隐藏时暂停；倒计时 aria-live=off，避免每秒重渲染播报。",
    notesForAi:
      "组件是 \"use client\"；messages 必填，受控用 open + onOpenChange、index + onIndexChange，否则用 defaultOpen/defaultIndex；id 用于记住关闭状态，切换 id 才会向所有人重新展示。",
  },
  "cookie-consent": {
    whenNotToUse: [
      "只是一次性通知、无需记录选择的提示用 toast 或 alert。",
      "需要页面内嵌说明而非同意管理时用 alert 或 card。",
      "可撤销的操作反馈用 undo-toast，但同意选择应持久化、不宜放进 toast。",
    ],
    keyboard: [
      { keys: "esc", action: "关闭偏好面板、焦点回到顶部条" },
      { keys: "space", action: "切换聚焦的分类开关" },
    ],
    motion: "条与偏好面板以位移加缩放进出，保存后折叠成悬浮按钮。reduced motion 下表面不再位移与缩放，只保留淡入淡出。",
    responsive: "position 可选底部、左下或右下，390px 窄屏下改为底部铺满、按钮纵向堆叠；strategy=absolute 适配预览容器。",
    performance: "选择持久化在 localStorage（storageKey），读取走 readCookieConsent；bump version 才重新征询，避免每秒重渲染，计数用 aria-live 公告。",
    notesForAi:
      "组件是 \"use client\"；受控用 value + onChange、preferencesOpen + onPreferencesOpenChange，否则用 defaultValue/defaultPreferencesOpen；storageKey 决定 localStorage 键，version 变更触发重新征询，showReopenButton 控制保存后的重开按钮。",
  },
  "file-upload": {
    whenNotToUse: [
      "只需要一个图片占位并立即显示预览时，用 avatar-upload，不必引入多文件队列。",
      "需要展示已上传文件并管理权限、版本与目录结构时，用表格或文档管理界面，而不是上传队列。",
      "上传逻辑完全由后端托管、前端只需要一个隐藏 input 时，用 button 触发原生文件选择即可。",
    ],
    keyboard: [
      { keys: "enter", action: "在拖放区打开文件选择器" },
      { keys: "space", action: "与 Enter 一致，打开文件选择器" },
      { keys: "tab", action: "在拖放区、每个文件的重试与删除按钮之间移动" },
    ],
    motion:
      "拖入时云图标上浮、边框与底色过渡；文件行按高度弹簧展开，上传条从左侧滑入并在完成后折叠，错误重试按钮缩放淡入。reduced motion 下取消位移与弹簧，只保留透明度。",
    responsive:
      "拖放区在 390px 下保持整行，文件名省略但保留 title，元信息与操作按钮不换行；文件行在极窄容器里仍把删除按钮固定在右侧。",
    performance:
      "每个文件一个 AbortController，删除或替换时立即中止请求；进度用 motion 值驱动，不按百分比触发 React 重渲染。",
    notesForAi:
      "组件是 \"use client\"；受控用 value + onChange，否则内部维护文件列表；onUpload 每个文件调用一次，必须通过 options.onProgress 回报 0–100 并在 signal 中止时停止请求。accept 与 maxSize 只做客户端即时校验，服务端仍需复核。",
  },
  "media-player": {
    whenNotToUse: [
      "只需要播放一段背景音乐且不展示队列时，用紧凑的播放按钮或系统 audio 控件，不必占一整块卡片。",
      "需要录制、剪辑或上传音频时，用录音与编辑类组件，而不是只负责播放的播放器。",
      "视频内容需要字幕与画中画时，使用专门的视频播放器。",
    ],
    keyboard: [
      { keys: "enter", action: "在队列项上播放所选曲目" },
      { keys: "space", action: "在播放按钮上开始或暂停" },
      { keys: "left", action: "在进度或音量滑块上减小数值，Home 跳到起点" },
      { keys: "right", action: "在进度或音量滑块上增大数值，End 跳到终点" },
      { keys: "tab", action: "在上一首、播放、下一首、进度、音量与队列之间移动" },
    ],
    motion:
      "切歌时封面缩放淡入、标题模糊上移淡出，播放图标与列表选中竖条用弹簧过渡；播放中的三根指示条循环起伏。reduced motion 下关闭指示条动画与所有位移，只保留即时切换。",
    responsive:
      "播放器宽度上限 520px；390px 下封面比例改为 1.7、内边距收紧，传输按钮间距缩小，音量滑条变短但保持可操作。",
    performance:
      "每首曲目只在首次播放时生成一次 WAV Blob 并缓存 URL，卸载时统一 revoke；时间更新只驱动进度条，不重建队列。",
    notesForAi:
      "组件是 \"use client\" 且无 props；曲目、封面与音频生成参数放在 media-player.data.ts。浏览器可能阻止有声自动播放，play() 失败时保持暂停并等待用户手势，这是预期行为。",
  },
};
