import type { ComponentDetail } from "./types";

export const detailsM: Record<string, ComponentDetail> = {
  "spoiler-dust": {
    apiTitle: "SpoilerDust 与 Spoiler 属性",
    whenNotToUse: [
      "整段长文需要收起高度时用 expandable-text；表单中的凭据使用 input type=password 并配显示按钮。",
    ],
    keyboard: [
      { keys: "tab", action: "移到上一个或下一个 Spoiler" },
      { keys: "enter", action: "从 Spoiler 中心揭示或隐藏" },
      { keys: "space", action: "从 Spoiler 中心揭示或隐藏" },
    ],
    motion:
      "尘埃在每行文字盒内漂移并独立闪烁，指针经过时被推开后回弹。揭示时尘埃从触点向外飞出，文字同步去模糊，照片遮罩从同一点打开圆形缺口；隐藏时尘埃从触点向外重新落定。",
    responsive:
      "文字 Spoiler 会随换行分成多个行盒，尘埃覆盖每个行盒。示例会话在窄容器中保留 86% 的气泡上限，照片按 4:3 缩放，并避免触摸滑动被指针扰动截获。",
    performance:
      "整个作用域共用一个 canvas 和 rAF 循环，离屏、页面隐藏或全部揭示时停止；布局只在尺寸、主题或揭示状态变化时读取。",
    notesForAi:
      "把整个会话、评论列表或正文包在一个 SpoilerDust 中。为每个 Spoiler 提供不剧透内容的短 label，照片传入 media 并自行设置宽高比和圆角；需要 Hide all 时受控管理 revealed。",
  },
  "photo-grid": {
    apiTitle: "PhotoGrid 属性",
    whenNotToUse: ["自由比例瀑布流用 lightbox-gallery，短列表轮播用 carousel。"],
    keyboard: [
      { keys: "right", action: "方向键在网格内移动" },
      { keys: "home", action: "跳至第一张" },
      { keys: "end", action: "跳至最后一张" },
      { keys: "plus", action: "放大一级" },
      { keys: "minus", action: "缩小一级" },
      { keys: "enter", action: "打开照片" },
      { keys: "esc", action: "关闭查看器" },
    ],
    motion: "围绕触点所在照片改变列数，照片从网格展开，向下拖动可返回。减少动态效果时直接切换。",
    responsive: "容器最小高度 320px，低于 480px 时收紧标题栏，通过横滑和胶片切换。",
    performance: "缩略图延迟加载，建议为大图提供 srcSet。",
    notesForAi: "为每张照片分配稳定的 id，并传入原图宽高。",
  },
  "prize-wheel": {
    apiTitle: "PrizeWheel 属性与抽奖回调",
    whenNotToUse: ["直接展示奖励时用 card。"],
    keyboard: [
      { keys: "space", action: "按住蓄力，松开转动" },
      { keys: "enter", action: "按住蓄力，松开转动" },
    ],
    motion: "转动初速随手势变化，指针经过定位钉时回弹，停稳后奖励卡从中奖区域展开。减少动态效果时直接展示结果。",
    responsive: "容器宽度达到 736px 后转盘与奖励并排显示。",
    performance: "旋转由单个动画帧循环驱动，离屏时停止待机旋转。",
    notesForAi: "真实活动用 pickWinner 提供已确定的中奖下标，onResult 在停稳后通知调用方。",
  },
  "product-gallery": {
    apiTitle: "ProductGallery 属性与库存判断",
    whenNotToUse: ["独立幻灯片用 carousel。"],
    keyboard: [
      { keys: "left", action: "上一张或上一个可用选项" },
      { keys: "right", action: "下一张或下一个可用选项" },
      { keys: "enter", action: "打开全屏或切换缩放" },
      { keys: "esc", action: "退出缩放，再关闭查看器" },
    ],
    motion: "选择框跟随缩略图和规格移动，切色交叉淡入。减少动态效果时立即切换图片位置。",
    responsive: "680px 及以下上下排列，520px 及以下缩略图移至主图下方。触屏显示分页点。",
    performance: "仅当前主图优先加载，放大镜复用同一图片资源。",
    notesForAi: "每种颜色传入独立图片和库存。使用 onSizeChange 处理因售罄而清空的选择。",
  },
  "referral-card": {
    apiTitle: "ReferralCard 属性与分享方法",
    whenNotToUse: ["文件分享用 share-sheet，团队访问设置用 share-access。"],
    keyboard: [
      { keys: "enter", action: "添加地址，输入为空时发送" },
      { keys: "tab", action: "添加地址并移至下一项" },
      { keys: "backspace", action: "输入为空时删除最后一个地址" },
    ],
    motion: "统计数字滚动、奖励条分段填充、邀请阶段原位切换。减少动态效果时直接呈现结果。",
    responsive: "宽度上限 560px，窄屏将分享渠道换行，长地址在固定高度输入区内横向滚动。",
    performance: "列表固定高度并可滚动，样例进入可见区域后启动。",
    notesForAi: "传入 referrals 与 onInvite 接入真实数据，回调应处理 signal 和失败重试。",
  },
  "sand-text": {
    apiTitle: "SandText 属性",
    whenNotToUse: ["长段落用普通文本或 text-reveal。"],
    motion: "颗粒从底部填充字形，拨动后散落成堆，停下后补全。换词时旧字形坍塌。",
    responsive: "文字适应容器宽度，画布高 1.55em，手指横向移动可拨动颗粒。",
    performance: "使用像素缓冲区批量绘制，颗粒静止或画布离屏时暂停。",
    notesForAi: "使用短标题，通过外层字号控制字形大小。",
  },
  "share-sheet": {
    apiTitle: "ShareSheet 属性与发送回调",
    whenNotToUse: ["长期管理权限用 share-access。"],
    keyboard: [
      { keys: "down", action: "切换权限选项" },
      { keys: "enter", action: "激活当前控件" },
      { keys: "esc", action: "先收起权限列表，再关闭分享面板" },
    ],
    motion: "面板从按钮展开，头像进入收件人行，发送后收拢为确认卡。减少动态效果时简化位移。",
    responsive: "宽度不超过 520px 时使用底部面板，支持拖动顶部把手关闭。",
    performance: "面板打开期间观察尺寸并随窗口位置调整。",
    notesForAi: "onSend 接收 people 和 access，onChannel 按渠道独立处理异步请求。",
  },
  "sheet-stack": {
    apiTitle: "SheetStack、Sheet 与 SheetTrigger",
    whenNotToUse: ["只需一层面板用 bottom-sheet。"],
    keyboard: [
      { keys: "enter", action: "打开或确认" },
      { keys: "tab", action: "在栈顶循环焦点" },
      { keys: "esc", action: "退回一层" },
    ],
    motion: "面板逐层缩小并上移，下拖超过 35% 高度或快速甩动即可返回。减少动态效果时取消深度位移。",
    responsive: "自动模式以 640px 为断点，contained 使用最近定位容器宽度，内容超高时内部滚动。",
    performance: "每层只在打开时挂载；返回时保留下层表单状态。",
    notesForAi: "在同一个 SheetStack 声明各层，独立拖拽区域设置 data-sheet-no-drag。",
  },
  "skeleton-morph": {
    apiTitle: "SkeletonMorph 与 MorphBlock",
    whenNotToUse: ["单一静态占位用 skeleton，已知进度用 progress。"],
    motion: "按阅读顺序测量并伸展占位块，内容从轻微模糊中过渡，外框随高度变化。减少动态效果时只淡入。",
    responsive: "支持百分比宽度和多行文本占位，加载后按内容自然排版。",
    performance: "每个区域用 ResizeObserver 记录高度，重新加载时停止旧动画。",
    notesForAi: "设置与正文一致的 lineHeight，将每个可见单元包在 MorphBlock 中。",
  },
  "slide-to-confirm": {
    apiTitle: "SlideToConfirm 属性与确认回调",
    whenNotToUse: ["普通操作用 button，原位长按确认用 hold-to-confirm。"],
    keyboard: [
      { keys: "right", action: "前进一成" },
      { keys: "left", action: "后退一成" },
      { keys: "home", action: "回到起点" },
      { keys: "end", action: "立即确认" },
      { keys: "space", action: "按住至完成" },
      { keys: "enter", action: "按住至完成" },
    ],
    motion: "拖尾随滑块拉伸，提前释放回弹，确认后轨道收缩成状态图标。减少动态效果时取消提示和弹性。",
    responsive: "容器低于 360px 时轨道高 56px，其余为 64px。触屏保留纵向滚动。",
    performance: "手势进度使用 Motion 值驱动路径，指针移动无需更新 React 状态。",
    notesForAi: "onConfirm 返回真实操作的 Promise，失败时抛出错误以恢复重试。",
  },
  "social-proof-toast": {
    apiTitle: "SocialProofToast 属性与事件",
    whenNotToUse: ["应用内操作反馈用 toast 或 toast-stack。"],
    keyboard: [
      { keys: "tab", action: "进入堆栈并暂停" },
      { keys: "enter", action: "激活通知或关闭按钮" },
      { keys: "esc", action: "关闭当前条目并移动焦点" },
    ],
    motion: "新通知进入前排，旧项依次退后，悬停展开。减少动态效果时保留淡入。",
    responsive: "角落模式默认宽 360px，手机左右各留 16px，长文字单行截断。",
    performance: "页面隐藏、离屏、悬停或聚焦时暂停计时，继续时保留剩余时间。",
    notesForAi: "传入来源可验证的活动数据。Date 和时间戳会转为相对时间，字符串直接显示。",
  },
  "trial-banner": {
    apiTitle: "TrialBanner、TrialFeature 与 TrialSnooze",
    whenNotToUse: [
      "必须阻断功能的硬付费墙用 dialog 或 upgrade-prompt；普通产品公告用 announcement-bar。",
      "用量限制、积分余额或席位不足用 usage-meter，不要把用量表塞进试用提醒。",
    ],
    keyboard: [
      { keys: "tab", action: "依次经过 Compare plans、Add card、Snooze 和 Dismiss" },
      { keys: "enter", action: "执行当前操作、打开稍后提醒或打开胶囊卡片" },
      { keys: "space", action: "执行当前操作、打开稍后提醒或打开胶囊卡片" },
      { keys: "up", action: "在 Snooze 菜单中移到上一项" },
      { keys: "down", action: "在 Snooze 菜单中移到下一项" },
      { keys: "esc", action: "关闭 Snooze 菜单或胶囊浮层" },
    ],
    motion:
      "圆环进度在状态变化时平滑缩短，颜色在 140ms 内跟随 tone 切换；胶囊卡片从锚点上方轻推入场。关闭或稍后提醒时折叠到胶囊，并把焦点移到胶囊；减少动效时保留所有终态并取消位移。",
    responsive:
      "Banner 使用容器查询：低于 600px 时操作按钮移到文案下方，并与文案左边缘对齐；说明可以换行。Card 宽度上限 340px。Pill 浮层保持 12px 视口边距，并在空间不足时自动换边。",
    performance:
      "空闲时不启动计时器或循环，只在模拟支付或模拟提示的短等待中使用 timeout。SVG 图标内联，不加载图片或额外字体。",
    notesForAi:
      "daysLeft 与 endsAt 应来自账单服务，不要在首屏读取 Date.now。onAddPayment 返回 Promise 后进入已升级状态；onDismiss 与 onSnooze 需要持久化，并在 snoozed until 前停止渲染。",
  },
};
