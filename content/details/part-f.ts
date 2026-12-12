import type { ComponentDetail } from "./types";

/** 进度 / 图表 / 头像 / 文本效果 */
export const detailsF: Record<string, ComponentDetail> = {
  progress: {
    whenNotToUse: [
      "需要展示由多个分段构成的额度占用时用 usage-meter，而不是拆成多条 progress。",
      "要表达单个指标在刻度上的位置时用 gauge，progress 只表示比例。",
      "要指示流程走到第几步时用 stepper，进度条不携带阶段语义。",
    ],
    motion:
      "填充条与百分比数字由同一条 spring 驱动，数值变化时从左侧滑入而不是缩放；prefers-reduced-motion 下直接跳到最终值。",
    responsive: "条形宽度跟随容器，标签与百分比在 390px 下会换行；空间紧张时只保留条与数字。",
    performance: "每次变化只更新一个 transform 与一段文本，代价很低；同屏大量进度条同时动画会叠加，需按需挂载。",
    notesForAi:
      "“use client” 组件；value 会被夹在 0 到 max 之间，max 默认 100，showValue 才渲染百分比；label 负责无障碍名称，不要留空。",
  },
  skeleton: {
    whenNotToUse: [
      "只想提示“正在处理”的状态文字时用 text-shimmer，不必占位整块布局。",
      "已知耗时的等待可用 progress 给出进度，骨架屏不提供时间信息。",
    ],
    motion:
      "占位块以循环微光扫过表示加载中；传入 children 与 loading 时，占位会交叉淡出到真实内容，reduced motion 下改为直接切换。",
    responsive: "lines 控制行数、avatar 决定是否带圆形占位；390px 下占位宽度跟随容器，长文本占位仍会折行而不溢出。",
    performance: "循环微光由 CSS 动画承担，同屏大量占位块并行播放仍会持续耗电；内容就绪后应尽快卸载占位。",
    notesForAi:
      "“use client” 组件；只有同时给 children 与 loading 才做交叉淡出；label 会进入无障碍播报，数据未到前不要渲染真实内容。",
  },
  stepper: {
    whenNotToUse: [
      "只想表达整体完成比例时用 progress，不必拆成一串步骤。",
      "上手任务需要勾选与行动按钮时用 onboarding-checklist。",
      "步骤可任意跳转且内容并排可比时用 tabs，而不是线性 stepper。",
    ],
    keyboard: [
      { keys: "tab", action: "把焦点移到下一个可选择的步骤" },
      { keys: "right", action: "把焦点移到下一个步骤" },
      { keys: "left", action: "把焦点移到上一个步骤" },
      { keys: "down", action: "垂直布局时把焦点移到下一个步骤" },
      { keys: "up", action: "垂直布局时把焦点移到上一个步骤" },
      { keys: "home", action: "聚焦第一个步骤" },
      { keys: "end", action: "聚焦最后一个步骤" },
      { keys: "enter", action: "选择当前聚焦的已完成步骤" },
      { keys: "space", action: "选择当前聚焦的已完成步骤" },
    ],
    motion:
      "状态变化时标记在数字、勾选与错误图标之间形变；reduced motion 下取消形变，只替换图标与文字。",
    responsive: "水平 stepper 低于 30rem 会自动切换为 compact，只留标记并把当前步骤标签放到下方，390px 不会横向溢出。",
    performance: "只有 current 变化才驱动单个标记的动画，步骤数量只线性影响首帧布局；几十步以内没有明显开销。",
    notesForAi:
      "“use client” 组件；steps 需要稳定 id，current 是索引、等于 steps.length 表示全部完成；不传 onStepSelect 时只是只读指示器。",
  },
  countdown: {
    whenNotToUse: [
      "指示任务自身耗时进度时用 progress，countdown 只面向外部固定时刻。",
      "表达流程阶段位置时用 stepper，倒计时不说明走到哪一步。",
    ],
    motion: "数字逐位形变滚动，归零后整体形变成 completeLabel；prefers-reduced-motion 下数字直接跳变，不做位移与模糊。",
    responsive: "compact 变体折成一行适合窄屏与表格单元格；large 变体在 390px 下缩放字号，仍保持各单位并排。",
    performance: "秒级更新只改文本与形变动画，标签页隐藏时也不会累积帧；目标时刻用定时器对齐真实剩余时间。",
    notesForAi:
      "“use client” 组件；target 可为 Date、毫秒时间戳或 ISO 串（不带偏移时按 timeZone 或 UTC 解析）；units 从大到小，省略 days 时小时会超过 24。",
  },
  "usage-meter": {
    whenNotToUse: [
      "只展示一个百分比完成度时用 progress，usage-meter 面向固定额度的构成。",
      "需要带刻度的单指标仪表时用 gauge。",
      "分段很多且要逐项横向比较占比时用 split-bar。",
    ],
    keyboard: [
      { keys: "right", action: "把图例焦点移到下一分段" },
      { keys: "left", action: "把图例焦点移到上一分段" },
      { keys: "home", action: "聚焦第一个分段" },
      { keys: "end", action: "聚焦最后一个分段" },
      { keys: "enter", action: "固定当前分段的高亮" },
      { keys: "space", action: "固定当前分段的高亮" },
      { keys: "esc", action: "取消高亮与预览" },
    ],
    motion: "分段按比例由 spring 重新收束，首次进入视口时像图表一样填一次；reduced motion 下直接落位不做过渡。",
    responsive: "分段条始终满宽自适应，图例在 390px 下改为换行堆叠，数值字号下调以保持单行可读。",
    performance: "分段宽度用帧回调与 transform 推进，分段数通常不超过四；高频更新时应让 id 稳定，避免反复重建节点。",
    notesForAi:
      "“use client” 组件；limit 必填且与 segments 同单位，segments 的 id 必须稳定；颜色只能来自 token，不要写死色值。",
  },
  "onboarding-checklist": {
    whenNotToUse: [
      "步骤有严格顺序且必须逐步提交时用 stepper 表达位置，而不是可随意勾选的清单。",
      "只是在等待整块内容加载时用 skeleton，清单不表达加载状态。",
    ],
    keyboard: [
      { keys: "down", action: "把焦点移到下一条步骤标题" },
      { keys: "up", action: "把焦点移到上一条步骤标题" },
      { keys: "home", action: "聚焦第一条步骤" },
      { keys: "end", action: "聚焦最后一条步骤" },
      { keys: "enter", action: "执行当前步骤的行动按钮" },
      { keys: "space", action: "手动勾选步骤或展开已完成分组" },
    ],
    motion: "勾选后步骤先划线停留片刻再折进已完成分组，环形进度与计数同步收束，下一步骤展开并接管焦点。",
    responsive: "390px 下标题、描述与行动按钮纵向堆叠，环形进度缩到一行内，长描述换行而不截断。",
    performance: "每次勾选只驱动环形进度与单条步骤的布局动画，步骤数建议三到八条；折叠等待用定时器需在卸载时清理。",
    notesForAi:
      "“use client” 组件；有 actionLabel 才渲染按钮，onAction 抛错会保留步骤并显示错误；完成状态受控时用 onCompletedChange 同步。",
  },
  "line-chart": {
    whenNotToUse: [
      "只有一行小趋势、不需要坐标轴时用 sparkline，折线图的轴与图例过重。",
      "逐期高低比较、需要平均值参考时用 bar-chart，折线强调的是连续趋势。",
      "要看多个部分占整体的份额时用 donut-chart 或 streamgraph。",
    ],
    keyboard: [
      { keys: "right", action: "把读数向右移动一个数据点" },
      { keys: "left", action: "把读数向左移动一个数据点" },
      { keys: "up", action: "从无读数进入最后一个数据点" },
      { keys: "down", action: "把读数向左移动一个数据点" },
      { keys: "home", action: "把读数移到第一个数据点" },
      { keys: "end", action: "把读数移到最后一个数据点" },
      { keys: "esc", action: "清除读数提示" },
    ],
    motion:
      "首次进入视口时路径像笔迹一样绘出，数据变化时路径在关键点之间形变，提示框随 spring 跟随；reduced motion 下直接呈现终态。",
    responsive: "宽度跟随容器，390px 下横轴的 axisLabel 会被抽稀、图例换行，提示框贴边翻转不溢出。",
    performance: "路径与提示几何来自 memo 计算，数据点越多首帧成本越高；入场动画挂在 useInView 上，视口外不播放。",
    notesForAi:
      "“use client” 组件；data 需要稳定 key，values 以 series 的 key 为字段、缺值按 0；label 必填作为无障碍名称，颜色只能取 token 或调色板。",
  },
  "bar-chart": {
    whenNotToUse: [
      "关注连续走势而非逐期高低时用 line-chart。",
      "只要一行内的小趋势、没有坐标轴时用 sparkline。",
      "要表达部分占整体的份额时用 donut-chart 或 waffle-chart。",
    ],
    keyboard: [
      { keys: "right", action: "把读数移到下一根柱子" },
      { keys: "left", action: "把读数移到上一根柱子" },
      { keys: "up", action: "从无读数进入最后一根柱子" },
      { keys: "down", action: "把读数移到上一根柱子" },
      { keys: "home", action: "把读数移到第一根柱子" },
      { keys: "end", action: "把读数移到最后一根柱子" },
      { keys: "esc", action: "清除柱子上的读数" },
    ],
    motion: "柱子从基线生长，平均值线随区间变化由 spring 移动；reduced motion 下省去生长，只保留最终高度。",
    responsive: "柱宽由容器宽度与柱数算出，390px 下柱下标会被抽稀、标题与图例改为上下堆叠，提示框贴边显示。",
    performance: "柱数决定首帧布局与命中几何，数据很多时建议缩短区间；换区间时保持 key 稳定可复用节点只做形变。",
    notesForAi:
      "“use client” 组件；data 的 key 需稳定，period 与 label 必填；只有 showAverage 才画参考线，颜色只能取自 token。",
  },
  sparkline: {
    whenNotToUse: [
      "需要坐标轴、刻度或多序列对比时用 line-chart，sparkline 只承担趋势提示。",
      "逐期高低比较并需要平均值参考时用 bar-chart。",
    ],
    keyboard: [
      { keys: "right", action: "把读数移到下一个点" },
      { keys: "left", action: "把读数移到上一个点" },
      { keys: "home", action: "把读数移到第一个点" },
      { keys: "end", action: "把读数移到最后一个点" },
      { keys: "esc", action: "退出读数，恢复标题数值" },
    ],
    motion: "首帧线条按笔迹绘出，读数变化时标题数字按增减方向从下方或上方滚动；reduced motion 下数字直接替换。",
    responsive: "width 与 height 是固定像素，390px 下应传入更小宽度，点数过密会让曲线与读数失去可读性。",
    performance: "一条 SVG 路径加一次入场动画，几十个点开销很小；interactive 时只更新 MotionValue 与读数文本，不重绘整条线。",
    notesForAi:
      "“use client” 组件；data 是纯数值数组，labels 需与之一一对应，interactive 才响应指针与键盘；tone 只接受 accent 等四个枚举。",
  },
  "donut-chart": {
    whenNotToUse: [
      "部分数量多且差异细微、需要精确比较时用 bar-chart，弧长很难读。",
      "要看多个部分随时间变化的构成时用 streamgraph。",
      "只表达单个指标相对满量程的位置时用 gauge。",
    ],
    keyboard: [
      { keys: "right", action: "把焦点移到下一个扇区" },
      { keys: "left", action: "把焦点移到上一个扇区" },
      { keys: "up", action: "从无焦点进入第一个扇区" },
      { keys: "enter", action: "选中或取消选中当前扇区" },
      { keys: "space", action: "选中或取消选中当前扇区" },
      { keys: "esc", action: "清除预览与选中的扇区" },
    ],
    motion: "扇区随数据形变，隐藏的段闭合后其余弧重新分配，中心数字与图例同步滚动；reduced motion 下直接切换终态。",
    responsive: "size 在窄容器里等比缩小，390px 下图例移到圆环下方并换行，中心标签会缩短避免与环重叠。",
    performance: "数据变化会重算整圈弧路径，段数受 maxSegments 约束；同屏多个圆环同时入场时动画开销叠加。",
    notesForAi:
      "“use client” 组件；data 的 key 要稳定，groupBelow 与 maxSegments 会把小段并入 otherLabel；颜色来自系列调色板，不要写死色值。",
  },
  streamgraph: {
    whenNotToUse: [
      "只有一条序列随时间变化时用 line-chart，层叠结构没有意义。",
      "需要精确比较每期数值时用 bar-chart 或 line-chart，层厚读不出准确数。",
      "表达不随时间变化的份额时用 donut-chart 或 waffle-chart。",
    ],
    keyboard: [
      { keys: "right", action: "把读数向右移动一期" },
      { keys: "left", action: "把读数向左移动一期" },
      { keys: "up", action: "把读数切换到上一层" },
      { keys: "down", action: "把读数切换到下一层" },
      { keys: "home", action: "把读数移到第一期" },
      { keys: "end", action: "把读数移到最后一期" },
      { keys: "esc", action: "清除读数提示" },
    ],
    motion: "数据切换时层厚与流向形变，隐藏一层会收薄为零并让其余层重排；reduced motion 下直接落位不做过渡。",
    responsive: "高度由 height 固定、宽度跟随容器，390px 下时间轴标签抽稀、图例换行，层太薄时直标自动隐藏。",
    performance: "每帧按层数乘点数重算上下两条边界路径，层与点越多成本越高；避免对超长序列频繁切换系列。",
    notesForAi:
      "“use client” 组件；series 顺序决定层从中心向外的位置，values 以 series 的 key 为字段、缺值按 0；key 稳定才能形变而不是重绘。",
  },
  "brush-chart": {
    whenNotToUse: [
      "只有近期一段数据、不需要缩放的概览图时用 line-chart，刷选会多出一层操作。",
      "需要逐期高低对比时用 bar-chart，刷选解决不了比较问题。",
    ],
    keyboard: [
      { keys: "right", action: "在主图上把读数向右移动一点" },
      { keys: "left", action: "在主图上把读数向左移动一点" },
      { keys: "home", action: "把读数移到视窗起点" },
      { keys: "end", action: "把读数移到视窗终点" },
      { keys: "esc", action: "清除读数，或在手柄上复位整段区间" },
    ],
    motion: "拖动或步进视窗时主图与缩略图同步收束，边界与提示线由 spring 跟随；reduced motion 下视窗直接跳到位。",
    responsive: "主图宽度跟随容器，390px 下缩略图变矮、刻度抽稀，手柄放大到可点按尺寸以免误触。",
    performance: "缩略图整条序列常驻绘制，点数上千时建议降采样；每次视窗移动只重算可见区间，不重绘整条主图。",
    notesForAi:
      "“use client” 组件；data 的 date 用 Date 或毫秒并按升序排列，range 是 [起, 止] 毫秒，minSpan 默认七天；颜色只取 token。",
  },
  "waffle-chart": {
    whenNotToUse: [
      "份额需要精确到小数时用 donut-chart，格子只能近似到一格。",
      "要看份额随时间变化时用 streamgraph。",
      "类别多到格子过密时用 bar-chart，格子数会失去可数性。",
    ],
    keyboard: [
      { keys: "right", action: "把读数移到右边一列的格子" },
      { keys: "left", action: "把读数移到左边一列的格子" },
      { keys: "up", action: "把读数移到上方一行的格子" },
      { keys: "down", action: "把读数移到下方一行的格子" },
      { keys: "home", action: "把读数移到第一个格子" },
      { keys: "end", action: "把读数移到最后一个有值的格子" },
      { keys: "esc", action: "清除当前格子的读数" },
    ],
    motion: "类别增减时格子按顺序流动到新归属，图例份额随 spring 滚动到新值；reduced motion 下格子直接换色不流动。",
    responsive: "格子按容器宽度等比缩放，390px 下建议减少 columns，行数不变时格子仍可点按但提示需贴合边缘。",
    performance: "总格子数是 rows 乘 columns，10×10 已足够；再大会让首帧创建大量节点，动画在切换数据时逐格更新。",
    notesForAi:
      "“use client” 组件；data 的 value 为原始量、份额由总和算出，accentKey 为 null 时全部中性；行列与颜色都只能来自 token。",
  },
  "slope-chart": {
    whenNotToUse: [
      "要展示三个以上时间点或完整时间序列时用 line-chart，斜率图只比较两期。",
      "只看单个指标的绝对量级时用 bar-chart，排序变化才是斜率图的重点。",
    ],
    keyboard: [
      { keys: "down", action: "把焦点移到下一项" },
      { keys: "up", action: "把焦点移到上一项" },
      { keys: "home", action: "把焦点移到第一项" },
      { keys: "end", action: "把焦点移到最后一项" },
      { keys: "esc", action: "清除当前的项高亮" },
    ],
    motion: "两端数值变化时连线在两点之间滑动并重排顺序，聚焦一项会淡化其余各项；reduced motion 下只保留终态位置。",
    responsive: "高度默认按项数乘 44px，390px 下左右标签缩短、排名标识贴边，项数过多时需自行降低高度或分页。",
    performance: "每条线只有两个端点，开销随项数线性增长；项数很多时应拆分或用表格，避免标签互相重叠。",
    notesForAi:
      "“use client” 组件；data 的每项需要 key、label 与 start/end 两个数值，startLabel 与 endLabel 必填；highlightKey 只强调一项。",
  },
  gauge: {
    whenNotToUse: [
      "要看多个分段构成同一额度时用 usage-meter，仪表只表达一个值。",
      "只需要一个简单完成比例、没有量程语义时用 progress。",
      "要横向比较多个类别的高低时用 bar-chart。",
    ],
    motion: "首次进入视口时环从起点缓慢闭合到当前值，中心数字随之滚动；reduced motion 下直接显示终态，不做闭合。",
    responsive: "环按容器宽度等比缩放，390px 下标签与数值改为上下堆叠，detail 过长时换行而不截断。",
    performance: "弧路径每帧按 sweep 重新生成以保住圆头端帽，单个仪表开销很低；同屏多只同时入场时逐帧计算会叠加。",
    notesForAi:
      "“use client” 组件；value 会被夹在 min 与 max 之间并按量程换算百分比；thresholds 按 from 升序取最高命中，同时决定色调与状态文案。",
  },
  "activity-heatmap": {
    whenNotToUse: [
      "需要精确比较每日数值时用 bar-chart，格子只提供四档深浅。",
      "要看一条连续趋势时用 line-chart，日历格读不出曲线。",
    ],
    keyboard: [
      { keys: "right", action: "把焦点向右移一天" },
      { keys: "left", action: "把焦点向左移一天" },
      { keys: "up", action: "把焦点向上移一周" },
      { keys: "down", action: "把焦点向下移一周" },
      { keys: "enter", action: "选中当前聚焦的日期" },
      { keys: "space", action: "选中当前聚焦的日期" },
      { keys: "esc", action: "关闭格子提示" },
    ],
    motion: "首帧格子按列依次浮现，提示框在格子间滑动，换区间时整片按顺序重新着色；reduced motion 下不播放入场。",
    responsive: "列数由周数决定，390px 下改为横向滚动而不压缩格子，月份标签与图例换行显示。",
    performance: "一年约 365 个格子，多年会成倍增加节点与首帧成本；重新着色按帧推进，长区间应避免逐格动画。",
    notesForAi:
      "“use client” 组件；days 的 date 为 YYYY-MM-DD 且按时间升序，缺日按 0；选中日期用 selectedDate 与 onSelectDate 受控。",
  },
  "animated-counter": {
    whenNotToUse: [
      "数值只需静态展示时不要加滚动，动效会拖慢数字阅读。",
      "要看一条趋势而不是单个数字时用 sparkline。",
      "要表达指标在量程中的位置时用 gauge。",
    ],
    motion: "数字按位值分列，变化时对应列向上或向下滚到新数字，进入视口时整体从零滚起；reduced motion 下直接显示最终数字。",
    responsive: "字号随容器缩放，390px 下六位以上会压缩字距，前缀与后缀与数字同排显示。",
    performance: "只有发生变化的数位会新建动画节点，高位不变就不会重绘；滚动只走 transform 与 CSS，开销很低。",
    notesForAi:
      "“use client” 组件；value 为必填数值，decimals 决定小数位，locale 需固定以保证服务端与客户端一致；animateOnView 才播放入场滚动。",
  },
  ridgeline: {
    whenNotToUse: [
      "只想看均值或总量随时间变化时用 line-chart，密度形状会掩盖趋势。",
      "需要精确分位数读数时用 bar-chart 配合数值表，脊线只是形状。",
    ],
    keyboard: [
      { keys: "down", action: "把焦点移到下一条脊线" },
      { keys: "up", action: "把焦点移到上一条脊线" },
      { keys: "right", action: "把读数向右移动一格" },
      { keys: "left", action: "把读数向左移动一格" },
      { keys: "home", action: "把焦点移到第一条脊线" },
      { keys: "end", action: "把焦点移到最后一条脊线" },
      { keys: "esc", action: "放下当前抬起的脊线" },
    ],
    motion: "数据变化时脊线形变到新密度，抬起一条时其余下沉让位；reduced motion 下省略位移，只切换高亮。",
    responsive: "总高由 rowHeight 乘系列数决定，390px 下值轴刻度抽稀、行标签截断，overlap 需要调小避免重叠。",
    performance: "每条脊线都由原始观测估计核密度，观测越多计算越贵；同屏系列建议十条以内，否则首帧明显变慢。",
    notesForAi:
      "“use client” 组件；series 的 values 是原始观测数组而非聚合值，domain 与 bandwidth 可覆盖自动推导；id 稳定才会形变。",
  },
  treemap: {
    whenNotToUse: [
      "层级不深、只是若干并列项时用 bar-chart，方块面积难以精确比较。",
      "要看单一指标随时间的走势时用 line-chart。",
    ],
    keyboard: [
      { keys: "right", action: "把焦点移到右邻的方块" },
      { keys: "left", action: "把焦点移到左邻的方块" },
      { keys: "down", action: "把焦点移到下方的方块" },
      { keys: "up", action: "把焦点移到上方的方块" },
      { keys: "home", action: "聚焦第一个顶层方块" },
      { keys: "end", action: "聚焦最后一个顶层方块" },
      { keys: "enter", action: "进入当前方块的分支" },
      { keys: "space", action: "进入当前方块的分支" },
      { keys: "esc", action: "返回上一层" },
    ],
    motion: "数据变化时方块形变到新面积，进入分支时整体放大并带一次入场；reduced motion 下直接切换视图。",
    responsive: "高由 height 固定、宽跟随容器，390px 下方块内标签截断，面包屑换行显示。",
    performance: "布局按层级递归切分，节点多时首帧明显变慢；缩放只重算可见层，隐藏层不参与渲染。",
    notesForAi:
      "“use client” 组件；data 是单根节点树，叶子的 value 决定面积、color 是可选的第二度量；focus 受控时用 onFocusChange 同步。",
  },
  "split-bar": {
    whenNotToUse: [
      "要看部分份额随时间变化时用 streamgraph。",
      "分段很少且需要突出某一段的比例时用 donut-chart。",
    ],
    keyboard: [
      { keys: "right", action: "把焦点移到下一个分段" },
      { keys: "left", action: "把焦点移到上一个分段" },
      { keys: "home", action: "聚焦第一个分段" },
      { keys: "end", action: "聚焦最后一个分段" },
      { keys: "enter", action: "切换当前分段的显示与隐藏" },
      { keys: "space", action: "切换当前分段的显示与隐藏" },
      { keys: "esc", action: "清除当前高亮" },
    ],
    motion: "分段显隐时条与图例由 spring 重新分配宽度，总数同步滚动到新值；reduced motion 下宽度直接跳变。",
    responsive: "条始终满宽，390px 下窄分段里的内嵌标签会被藏起，改由图例与提示读取数值。",
    performance: "分段数少、宽度用 flex 与 transform 分配，开销低；高频更新时保持段 id 稳定可避免重建节点。",
    notesForAi:
      "“use client” 组件；segments 的 id 与 value 必填，hidden 为受控、defaultHidden 为非受控；label 用于无障碍名称，颜色只能取 token。",
  },
  avatar: {
    whenNotToUse: [
      "需要并排展示多人时用 avatar-group，需要在线状态与名册时用 presence-stack。",
      "只是放一张装饰图片、不需要姓名兜底时用普通 img 或 card。",
    ],
    motion: "图片加载失败时切到姓名首字母，图片就绪后淡入覆盖；reduced motion 下直接替换，不做淡入。",
    responsive: "尺寸只有 sm 到 xl 四档，390px 下建议 md 以下；长姓名只取前两段单词首字母，不会撑破圆圈。",
    performance: "纯 span 与 img，几乎没有运行时开销；列表里大量头像应固定尺寸来源，避免重复解码大图。",
    notesForAi:
      "“use client” 组件；name 必填并作为无障碍名称与首字母来源，src 失败自动回退，status 只画在线或离线点。",
  },
  "avatar-group": {
    whenNotToUse: [
      "需要在线状态、自标记与展开名册时用 presence-stack。",
      "只展示一个人时用 avatar，叠加与计数都没有意义。",
    ],
    motion: "成员增减时头像依次让位，溢出计数按方向从下方或上方滚动；reduced motion 下数字直接替换。",
    responsive: "max 决定折叠点，390px 下建议把 max 调到三并使用 sm 尺寸，避免与相邻文本挤压。",
    performance: "成员会被切到 max 加一个，节点数量受控；变更时只动溢出计数与边缘头像，成本很低。",
    notesForAi:
      "“use client” 组件；members 的 name 同时是 key，必须唯一；max 控制展示数量、超出并入加号计数；label 是整组的无障碍名称。",
  },
  badge: {
    whenNotToUse: [
      "需要可切换的状态选择时用 toggle-group 或 segmented-control，badge 不可交互。",
      "要提示短暂的操作结果或错误时用 toast 或 alert。",
    ],
    motion: "图标组件切换时交叉淡入淡出，文字变化时轻微上移淡入；reduced motion 下直接替换。",
    responsive: "高度只有三档，390px 下长标签会换行或截断，标签建议控制在一两个词。",
    performance: "纯样式 span，没有运行时计算；成组出现时只有图标或文字变化才触发动画。",
    notesForAi:
      "tone 与 color 都是枚举，颜色来自语义 token 与 --tone-* 调色板；icon 与 dot 同时给时只显示 icon；size 决定高度与字号。",
  },
  kbd: {
    whenNotToUse: [
      "需要可点击的快捷键入口时用 action-button，kbd 只是一枚展示键帽。",
      "要让用户自己录制组合键时用 shortcut-recorder。",
    ],
    motion: "按下匹配按键时键帽进入按下态，pressed 可由外部驱动；reduced motion 下只变色，不做位移。",
    responsive: "键帽只有三档高度，390px 下长组合会换行，建议用 sm 或拆成两行展示。",
    performance: "listen 会挂一个全局 keydown 监听，多处同时开启会各自监听，页面里只保留必要的一处。",
    notesForAi:
      "keys 写成 mod+shift+p 这类字符串或数组，mod 在 Apple 平台显示为 Command；只有 listen 才响应全局按键并调用 onTrigger。",
  },
  "presence-stack": {
    whenNotToUse: [
      "只展示一组人、不需要在线状态与名册时用 avatar-group。",
      "只展示一个人时用 avatar，堆叠与名册都失去意义。",
    ],
    keyboard: [
      { keys: "enter", action: "打开或收起名册，或在名册中选择成员" },
      { keys: "space", action: "打开或收起名册" },
      { keys: "tab", action: "在头像按钮与名册行之间移动焦点" },
      { keys: "esc", action: "关闭名册弹层" },
    ],
    motion: "成员加入或离开时头像从一侧滑入滑出，加号计数滚动到新值；reduced motion 下只替换数字，不做滑动。",
    responsive: "max 与 size 决定整体宽度，390px 下建议 max 为三并用 sm，名册弹层要贴边避免溢出。",
    performance: "只渲染 max 加一个头像和弹层内容，人数再多也不增加节点；announce 开启时附带礼貌播报。",
    notesForAi:
      "“use client” 组件；people 每人需要稳定 id 与姓名，selfId 用于标记当前用户；open 受控时配合 onOpenChange。",
  },
  "in-view-title": {
    whenNotToUse: [
      "标题在首屏并且一挂载就该出现时用 text-reveal，不必等视口触发。",
      "只是切换一两个词的标签时用 text-morph。",
      "要提示正在处理的状态文字时用 text-shimmer。",
    ],
    motion: "标题进入视口后按词或按行升起淡入，variant 决定拆分方式；reduced motion 与无脚本时由样式兜底直接显示。",
    responsive: "词级变体按空格断行，390px 下长词会额外折行，lines 里的显式断行可能产生过多短行，需按窄屏重写。",
    performance: "只用一次 IntersectionObserver 触发，节点数等于词的个数；once 设为 false 后每次进入都会重播。",
    notesForAi:
      "“use client” 组件；text 必填，行拆分用 lines、词拆分依赖空格，中文标题通常需要显式传 lines 手动断行。",
  },
  "text-reveal": {
    whenNotToUse: [
      "标题需要滚入视口才播放时用 in-view-title，text-reveal 一挂载就会播。",
      "要表示正在处理的状态文字时用 text-shimmer。",
      "只是从旧词过渡到新词时用 text-morph。",
    ],
    motion: "按词依次从模糊与下方升起，词数多时自动压缩间隔以控制总时长；reduced motion 下整段直接出现。",
    responsive: "换行符强制断行、其余按空格折行，390px 下每行词数少，阶梯间隔被压缩后整体节奏会显得更快。",
    performance: "每个词一个动画节点，整段会带来几十个节点；只用于标题，避免在长列表里批量挂载。",
    notesForAi: "“use client” 组件；text 必填、换行符表示断行，delay 以秒计；as 决定语义层级，不要用它包正文段落。",
  },
  "text-morph": {
    whenNotToUse: [
      "要展示一整段标题的入场时用 text-reveal 或 in-view-title。",
      "要表示持续进行的状态文字时用 text-shimmer。",
    ],
    motion: "字符按字符与出现次数配对，旧字先淡出、新字在同位置从模糊浮现；reduced motion 下直接替换文本。",
    responsive: "宽度按前后文本中较长者预留，390px 下长句会换行并打乱位置配对，建议只用于一两个词。",
    performance: "每个字符一个节点且需要测量宽度，长文本会带来明显的节点与布局成本；只用于短标签。",
    notesForAi:
      "“use client” 组件；children 必须是单个字符串并保持单行，切换由 children 变化触发，不需要额外的 key。",
  },
  "text-shimmer": {
    whenNotToUse: [
      "占位整块内容时用 skeleton，流光文字只承担状态提示。",
      "要报告已完成结果时不应用流光，skeleton 结束后用 toast 或 alert 同步结果。",
    ],
    motion: "高光带以固定周期从左扫到右循环，active 关闭后光带滑出并沉淀为实色；reduced motion 下停在静色不做循环。",
    responsive: "只适合一行短文案，390px 下长句会提前换行并让光带跨行变慢，建议控制在两三个词。",
    performance: "滚动外或标签页隐藏时暂停循环，避免后台空转；文字宽度变化会触发一次弹簧测量。",
    notesForAi:
      "“use client” 组件；children 必须是一行短字符串，duration 以秒计；组件已带 aria-busy，完成播报要自己在 live region 里做。",
  },
  "wave-text": {
    whenNotToUse: [
      "只是需要逐词入场的标题时用 text-reveal 或 in-view-title。",
      "要表示正在处理的状态文字时用 text-shimmer。",
      "只是切换一两个词时用 text-morph。",
    ],
    motion: "每个字母按变体走一条弹簧轨迹：wave 起伏、bounce 弹跳、scatter 散开，悬停可推动波纹；reduced motion 下不位移只保留淡入。",
    responsive: "按字符渲染，390px 下长标题会换行且波纹在各行独立计算，建议每行只放一到两个词。",
    performance: "每字母一个节点并逐帧推进物理状态，字母多时帧开销线性增长；离屏与页面隐藏时会停止播放。",
    notesForAi:
      "“use client” 组件；children 是字符串，variant 只取 wave、bounce、scatter；playOnView 与 hover 均可关闭，也可用 ref 的 play 手动触发。",
  },
};