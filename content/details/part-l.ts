import type { ComponentDetail } from "./types";

/** 图库、实时数据、媒体与空间交互 */
export const detailsL: Record<string, ComponentDetail> = {
  "lightbox-gallery": {
    whenNotToUse: [
      "只需要单行轮播、不打开全屏查看器时用 carousel。",
      "单张任意内容或表单对话框用 dialog，不要套用照片手势。",
      "大量文件需要按名称、大小或日期管理时用表格。",
    ],
    keyboard: [
      { keys: "enter", action: "打开当前聚焦的照片" },
      { keys: "space", action: "打开当前聚焦的照片" },
      { keys: "left", action: "查看上一张照片" },
      { keys: "right", action: "查看下一张照片" },
      { keys: "plus", action: "放大当前照片" },
      { keys: "minus", action: "缩小当前照片" },
      { keys: "0", action: "复位缩放与平移" },
      { keys: "esc", action: "关闭查看器并把焦点还给当前照片" },
    ],
    motion:
      "查看器从被点击缩略图的矩形弹簧生长，关闭时飞回最后浏览的照片；缩放围绕指针位置，平移带边界与惯性。reduced motion 去掉飞行和惯性，只保留遮罩淡入与即时切图。",
    responsive:
      "列数由容器宽度与 minColumnWidth 计算，至少保留两列。小于 640px 时隐藏左右箭头并改为横向滑动切图；模态图片始终按可用宽高等比适配。",
    performance:
      "网格按最短列分配图片。查看器按每张照片的原始比例计算尺寸，用一条整屏宽度分段的轨道移动照片，拖动时不替换当前图片。",
    notesForAi:
      "images 中的 width 与 height 必须对应真实比例。图片替代文本写入 alt，标题与说明可选。组件负责查看器与焦点，调用方只需提供许可可用、地址稳定的图片资源。",
  },
  "link-unfurl": {
    whenNotToUse: [
      "阅读已有链接的悬浮摘要用 hover-card。",
      "需要多人提及或结构化记录 token 时用 mention-input。",
      "长文、表格与复杂格式编辑使用 rich-text-editor。",
    ],
    keyboard: [
      { keys: "enter", action: "发送消息" },
      { keys: "shift+enter", action: "插入换行而不发送" },
      { keys: "alt+enter", action: "展开或折叠光标处的链接" },
      { keys: "tab", action: "在折叠、移除与发送控件之间移动" },
    ],
    motion:
      "解析时链接显示扫光，图片解码后在链接下方展开预览。收起时卡片随容器高度一起淡出，链接保持可见。减少动态效果或暂停时立即切换。",
    responsive:
      "卡片最大宽度为 400px，缩略图位于右侧；窄容器下缩小图片并隐藏示例按钮文字。触摸设备只允许从卡片头部拖动折回，不阻断正文与图片区域的页面滚动。",
    performance:
      "原生编辑 DOM 与链接状态分开维护，避免每次输入重写可编辑内容；解析请求使用 AbortController，移除、发送或卸载时取消。卡片高度与透明度由同一个动画进度控制，中途反向时从当前位置继续。",
    notesForAi:
      "resolve 会在调用方环境中执行，必须自行处理服务端抓取、跨域与内网地址限制；组件默认不联网。返回 null 表示解析失败并保留链接供重试。onSend 收到的预览是最终参与发送的那一组。",
  },
  "liquid-tab-bar": {
    whenNotToUse: [
      "同页面文本面板的普通切换用 tabs。",
      "紧凑的筛选或视图切换用 segmented-control。",
      "带下拉面板的站点导航用 mega-menu-morph。",
    ],
    keyboard: [
      { keys: "left", action: "选择并聚焦上一个标签" },
      { keys: "right", action: "选择并聚焦下一个标签" },
      { keys: "home", action: "选择并聚焦第一个标签" },
      { keys: "end", action: "选择并聚焦最后一个标签" },
      { keys: "enter", action: "确认键盘聚焦的标签" },
      { keys: "space", action: "确认键盘聚焦的标签" },
    ],
    motion:
      "透镜沿标签滑动，宽度随途经的按钮连续变化。原标签文字立即淡出，新文字在透镜抵达时浮现。图标经过透镜时填实，右上角的徽标按数位滚动。拖动松手后按末段速度吸附，越过两端时逐渐增加阻力。减少动态效果时直接切换，不做悬停偏移。",
    responsive:
      "标签条受父容器宽度限制，宽标签与多位数徽标不会挤出视图；标签打开时测量宽度并调整槽位。拖动使用 pan-y 策略，保留纵向页面滚动。",
    performance:
      "两层图标共享按钮宽度和位置，透镜通过 clip-path 裁切填充层。ResizeObserver 测量文字宽度；拖动直接更新动画值，不逐帧重绘 React 树。",
    notesForAi:
      "组件只渲染 tablist；调用方用 liquidTabId 与 liquidPanelId 连接真实 tabpanel。badge 用于视觉数字，badgeLabel 用于明确读屏语义；两者不同时写清数量单位。",
  },
  "live-visitors": {
    whenNotToUse: [
      "按天或按周查看历史趋势时用折线图或柱状图。",
      "需要精确国家报表时用表格或正式地图。",
      "只有一个孤立数字而没有上下文时用 metric-card。",
    ],
    keyboard: [
      { keys: "tab", action: "聚焦暂停按钮" },
      { keys: "enter", action: "暂停或恢复实时快照" },
      { keys: "space", action: "暂停或恢复实时快照" },
    ],
    motion:
      "人数逐位滚动，地图到访点进入时扩散一圈，事件使用更强波纹；页面与事件行按整行高度滑动，进度条平滑改变宽度。reduced motion 保留更新，去掉滚动、波纹、滑动与脉冲。",
    responsive:
      "卡片最宽 640px 并填满较窄容器；容器低于 520px 时两个列表改为上下排列，内边距缩小。路径与地名截断，计数与时间保持固定宽度。",
    performance:
      "点阵地图只生成一次路径，到访点是少量圆形；页面隐藏、卡片离屏或暂停时停止时钟、模拟与脉冲。人数、排行、地图与事件始终读取同一快照。",
    notesForAi:
      "不传 count 时运行内置模拟；只要传入 count，就同时传入 pages、visitors 与 events，并自行连接 WebSocket、SSE 或轮询。visitors 只保留最近几秒的到访，events 新项在前，且不要包含个人数据。",
  },
  "morph-loader": {
    whenNotToUse: [
      "需要精确完成百分比时用 progress。",
      "加载大块内容时用 skeleton 保持结构。",
      "外层按钮或图标已经清楚说明状态时使用 decorative，避免重复播报。",
    ],
    motion:
      "四条具名笔画分别以带速度的弹簧改变起终点与控制点，形态或结果在中途切换时会从当前速度反向。勾与叉依次收笔并轻微回弹。reduced motion 下直接显示静态目标形态。",
    responsive:
      "组件固定占用 size × size，默认 24px；放大到空状态时可传 64px 以上。矢量图形不随 DPR 模糊，也不会因状态变化推动相邻内容。",
    performance:
      "四条 SVG 路径在动画帧中原位更新，不逐帧触发 React 渲染。结果形态收敛后停止更新，并清理未使用的笔画。",
    notesForAi:
      "variant 与 status 都是受控值，调用方根据真实任务更新。tone 默认把结果映射到 success 与 danger；叠加在品牌色按钮上时可关闭并继承 currentColor。",
  },
  "now-playing": {
    whenNotToUse: [
      "音频录制与波形回放用 recorder。",
      "需要搜索、浏览大量专辑时使用独立音频库。",
      "只需要播放按钮和曲名时使用普通 button 与文本。",
    ],
    keyboard: [
      { keys: "left", action: "波形向后移动 5 秒" },
      { keys: "right", action: "波形向前移动 5 秒" },
      { keys: "up", action: "波形向前移动 5 秒" },
      { keys: "down", action: "波形向后移动 5 秒" },
      { keys: "pageup", action: "波形向前移动 30 秒" },
      { keys: "pagedown", action: "波形向后移动 30 秒" },
      { keys: "home", action: "跳到曲目开头" },
      { keys: "end", action: "跳到曲目结尾" },
      { keys: "esc", action: "收起完整播放器并回到展开按钮" },
    ],
    motion:
      "同一个播放器、封面、播放键和下一首键在约 64px 迷你态与 402px 完整态之间连续改变位置、尺寸、裁剪与圆角，不交叉淡入两套播放器。向下拖动、Escape 和收起按钮驱动同一进度，中途反向时从当前几何折返。切歌沿方向滑入，播放时三根电平柱运动。reduced motion 下即时展开与切换，电平柱保持静止。",
    responsive:
      "宽度为 min(100%, 21rem)，迷你态高 64px、完整态高 402px；宽度低于 360px 时迷你态隐藏下一首，封面与控制仍保持足够命中区。向下拖动超过约三分之一高度或快速甩动即可收起。",
    performance:
      "波形固定为 54 段，所有柱子共享播放进度。拖动封面时直接更新动画值，外部 currentTime 到达后校正播放进度。",
    notesForAi:
      "组件不创建 audio 元素。调用方拥有真实音频，通过 currentTime 提供进度，用 onSeek 接收拖动和键盘寻址，用 onPlayingChange 控制播放。Previous 在播放超过三秒时重播当前曲目。",
  },
  "observability-trace": {
    whenNotToUse: [
      "聚合延迟、错误率与吞吐趋势用指标图表。",
      "需要逐条检索与筛选原始日志时用数据表。",
      "只展示一个服务指标时用 metric-card，不要绘制虚构关系图。",
    ],
    motion:
      "播放头扫过最长总时长时，span 依次滑入，活动项使用强调色，完成后回到中性；数据包沿服务连线移动并点亮节点。悬停期间速度减半，暂停会缓停。reduced motion 直接展示完成态。",
    responsive:
      "布局按组件自身容器宽度切换：640px 及以上显示紧凑右侧服务图，低于 640px 时关系图移到瀑布图下方；窄容器中 span 名称独占一行，条形与耗时换行显示。长名称截断并提供完整 title。",
    performance:
      "缓存跨度排序、自身耗时、刻度与服务布局。播放头、条形和数据包使用同一时钟；页面隐藏、离屏或暂停时不推进时间。",
    notesForAi:
      "start 与 duration 使用同一时间单位即可，通常为毫秒。缺少 parent 或出现环时仍能稳定排序；未提供 slow 时自动选出自身耗时最大的 span。label 用于本地化整图摘要，labels 只覆盖短状态词。",
  },
  "orbit-logos": {
    whenNotToUse: [
      "集成没有详情或后续动作时用普通 logo 墙。",
      "大量需要按价格、权限与状态比较的集成用表格。",
      "选择后应立即跳转、无需查看信息时用链接卡片。",
    ],
    keyboard: [
      { keys: "left", action: "聚焦并选择上一个标识" },
      { keys: "right", action: "聚焦并选择下一个标识" },
      { keys: "home", action: "聚焦当前分类的第一个标识" },
      { keys: "end", action: "聚焦当前分类的最后一个标识" },
      { keys: "enter", action: "打开或关闭当前标识详情" },
      { keys: "space", action: "打开或关闭当前标识详情" },
      { keys: "esc", action: "关闭详情并把焦点还给标识" },
    ],
    motion:
      "两圈标识以不同周期运行时指针或焦点进入会停下，便于瞄准；选中后标识弹到固定焦点位，另一圈避让并绘出连接线。分类与详情卡使用圆形轮廓展开。reduced motion 下不旋转、不连线，直接切换内容。",
    responsive:
      "容器宽度达到 680px 时详情位于轨道右侧，否则移到下方。分类栏在 480px 以内排成三列，极窄容器排成两列，无需横向滚动。悬停或键盘聚焦时显示名称。",
    performance:
      "一个动画帧循环负责两圈 transform 与连接线，静止、离屏或页面隐藏时停止。图标附件在首次挂载时解析，分类切换只重排当前可见项。",
    notesForAi:
      "logos 至少提供两项且 id 或 name 唯一；icon 可传 SVG path、图片 URL 或 ReactNode。onConnect 返回 Promise 时由组件负责 Connecting、Connected 与 Try again 状态，不带文档链接时仍显示详情。",
  },
  "orbit-menu": {
    whenNotToUse: [
      "超过六个动作或动作需要解释时用 dropdown-menu。",
      "线性排列的快捷操作用 gooey-menu。",
      "只需要一个动作时直接使用 button。",
    ],
    keyboard: [
      { keys: "down", action: "打开菜单并聚焦第一个动作" },
      { keys: "up", action: "打开菜单并聚焦最后一个动作" },
      { keys: "left", action: "聚焦上一个动作" },
      { keys: "right", action: "聚焦下一个动作" },
      { keys: "home", action: "聚焦第一个动作" },
      { keys: "end", action: "聚焦最后一个动作" },
      { keys: "enter", action: "执行聚焦的动作" },
      { keys: "space", action: "执行聚焦的动作" },
      { keys: "esc", action: "取消并回到触发器" },
    ],
    motion:
      "动作沿扇形按阅读顺序弹出，关闭时反向收拢；镜头指示在目标之间移动，附近动作朝指针轻倾，触发器图标在菜单、关闭与完成之间变形。reduced motion 下去掉旋转、模糊与磁吸，只保留短淡入。",
    responsive:
      "半径与方向由调用方控制，不会自动夹回视口；在 390px 屏幕上应改用更小半径或旋转 direction。触发器和动作区域使用 touch-action: none 才能完整接收拖选，因此不要覆盖整块可滚页面。",
    performance:
      "指针坐标与目标角度放在 ref 中，只有目标变化时更新 React；每帧最多写几个 transform。模糊只用于标签胶囊，避免给所有动作叠加高成本滤镜。",
    notesForAi:
      "actions 必须保持三项到六项，每项 id 唯一。轻点展开与按住拖选是两条等价路径；按下后未移动就松开应取消，拖到 34px 死区内、扇形外或 pointercancel 都不得执行动作。",
  },
};
