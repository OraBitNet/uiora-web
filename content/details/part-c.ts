import type { ComponentDetail } from "./types";

/** 选择器 / 滑块 / 开关 */
export const detailsC: Record<string, ComponentDetail> = {
  calendar: {
    whenNotToUse: [
      "只需要一行输入框填日期时用 date-picker，常驻月历会挤占版面。",
      "要选起止两天时用 date-range-picker，单选月历表达不了首尾。",
      "除日期还要选时刻时用 time-picker，calendar 只有日期。",
    ],
    keyboard: [
      { keys: "left", action: "焦点退一天" },
      { keys: "right", action: "焦点进一天" },
      { keys: "up", action: "焦点退一周的同一天" },
      { keys: "down", action: "焦点进一周的同一天" },
      { keys: "enter", action: "选中焦点日期，space 等效" },
    ],
    motion:
      "月份在横向轨道上弹簧滑入，选中圆盘沿网格直线滑到新日期，月份标题交叉淡入；reduced motion 下直接切换月份，只保留淡入。",
    responsive:
      "固定六周网格让高度不跳动；390px 下日期格约 40px，触摸与点击都够用，四周留白自动收窄。",
    performance:
      "每次渲染最多三块月历、每块 42 个日期按钮，disabledDates 对每个格子各调一次，回调要廉价。",
    notesForAi:
      "客户端组件；value 与 month 都是 Date，受控月份要同时给 month 与 onMonthChange，否则翻月不跟随。",
  },
  "date-picker": {
    whenNotToUse: [
      "需要整月一直可见、边看边挑时用 calendar，不要塞进弹层。",
      "要选起止区间用 date-range-picker，只选时刻用 time-picker。",
    ],
    keyboard: [
      { keys: "enter", action: "打开月历面板" },
      { keys: "space", action: "打开月历面板" },
      { keys: "esc", action: "关闭面板并把焦点还给触发器" },
    ],
    motion:
      "面板以弹簧缩放淡入，触发器上的日期按部分滚动替换，宽度变化走 spring.morph；reduced motion 下只淡入。",
    responsive:
      "触发器与面板跟随字段宽度，390px 下月历单列铺满，清除按钮仍保留足够的命中区。",
    performance:
      "月历只在面板打开时挂载、关闭即卸载；format 每次渲染都会新建 Intl 格式化器，避免高频重渲染。",
    notesForAi:
      "客户端组件；value 是 Date，onChange 在清空时给 undefined。其余 ButtonHTMLAttributes 透传给触发器，id 与 disabled 直接写在组件上。",
  },
  "date-range-picker": {
    whenNotToUse: [
      "只选单天用 date-picker，双月面板对单个日期过重。",
      "要看曲线并框出一段时间窗时用 window-range。",
      "只有两三个固定周期时用 segmented-control，不必开日历。",
    ],
    keyboard: [
      { keys: "left", action: "日期格上退一天，焦点在预设栏时切上一个预设" },
      { keys: "right", action: "日期格上进一天，焦点在预设栏时切下一个" },
      { keys: "home", action: "跳到所在周的第一天" },
      { keys: "end", action: "跳到所在周的最后一天" },
      { keys: "esc", action: "关闭面板并放弃未应用的改动" },
    ],
    motion:
      "触发器在原地长成面板，圆角与尺寸走弹簧，月份整体横向滑入，应用后收起为区间文字；reduced motion 下只淡入。",
    responsive:
      "months 为 auto 且容器不足 712px 时只显示一个月，日期格收到 32px 起；390px 下预设栏横向滚动。",
    performance:
      "双月面板一次渲染 84 个日期格，进出月份共用一个六周高的视口以免重排；presets 数组保持稳定引用。",
    notesForAi:
      "客户端组件；value 是 { start, end } | null，只在点应用时触发 onChange，边界两天都算在内。",
  },
  "time-picker": {
    whenNotToUse: [
      "日期与时间要一起选时，分别放 date-picker 与 time-picker 两个字段。",
      "允许输入任意时刻文本时用 input，列表只覆盖固定步长的选项。",
    ],
    keyboard: [
      { keys: "enter", action: "面板关闭时打开，打开时选中高亮时刻" },
      { keys: "space", action: "与 Enter 一致" },
      { keys: "down", action: "移到下一个时刻选项" },
      { keys: "up", action: "移到上一个时刻选项" },
      { keys: "esc", action: "关闭面板" },
    ],
    motion:
      "触发器上的时间按分隔符分段滚动切换，面板以弹簧淡入缩放；reduced motion 下时间直接替换、面板只淡入。",
    responsive:
      "面板与字段同宽，列表在固定最大高度内滚动并把当前项自动居中；390px 下选项行仍保持够高的命中区。",
    performance:
      "选项数是 24 × 60 ÷ minuteStep，默认 15 分钟共 96 项；minuteStep 不要用 1，会渲染 1440 行。",
    notesForAi:
      "客户端组件；值是 24 小时制 \"HH:mm\" 字符串，format 的 12h 只影响显示。minuteStep 只接受 1、5、10、15、30。",
  },
  "time-dial": {
    whenNotToUse: [
      "只需要选择一个本地时间时用 time-picker，不必引入世界时钟和城市列表。",
      "日期与时间必须一起选择时用 date-reel 或 calendar 搭配 time-picker。",
      "只是选择一个数值区间时用 slider。",
    ],
    keyboard: [
      { keys: "right", action: "向前移动 15 分钟，ArrowUp 等效" },
      { keys: "left", action: "向后移动 15 分钟，ArrowDown 等效" },
      { keys: "pageup", action: "向前移动 1 小时" },
      { keys: "pagedown", action: "向后移动 1 小时" },
      { keys: "home", action: "跳到主城市当天的 00:00" },
      { keys: "end", action: "跳到主城市当天的 23:45" },
    ],
    motion:
      "拖拽时城市标点跟随指针，释放后按速度滑向最近的 15 分钟并用弹簧停稳；越界会先拉伸再回弹。中央与城市行数字逐位滚动，主城市切换时高亮行在列表内滑动，太阳与月亮在昼夜边界翻转。减少动效时取消惯性、位移和模糊，只更新文字与状态。",
    responsive:
      "根容器上限 720px；容器达到 600px 时表盘与城市列表并排，低于 600px 时上下堆叠。表盘本体最大 288px，触摸拖拽不会滚动页面；低于 360px 时收紧城市行间距。",
    performance:
      "表盘面只渲染一组 SVG 路径和刻度，拖动位置以单个数值状态驱动；城市 offsets 是固定值，不包含时区数据库。",
    notesForAi:
      "value 存参考日的 UTC 分钟，不是主城市本地分钟；跨日时允许超出 0–1439。按目标日期传入已经处理夏令时的 offset，并用 workingHours 表达团队共同工作时段。",
  },
  "color-picker": {
    whenNotToUse: [
      "只在一组预设色里挑时用 chip-group，不必开放任意取色。",
      "颜色要绑定设计 token 而不是自由取色时，用受控色板配合 chip-group。",
    ],
    keyboard: [
      { keys: "left", action: "当前滑钮向左一个小步长" },
      { keys: "right", action: "当前滑钮向右一个小步长" },
      { keys: "up", action: "饱和区上移，滑道上加大数值" },
      { keys: "shift+right", action: "一次移动十个步长" },
      { keys: "esc", action: "关闭取色面板" },
    ],
    motion:
      "面板从色块展开，饱和区光点与滑道滑钮跟随指针，格式文本切换时淡入；reduced motion 下过渡归零，只改颜色。",
    responsive:
      "面板在 390px 下占满可用宽度，饱和区高度随容器变矮，收藏色一行横向滚动。",
    performance:
      "拖动时每次指针移动都要算色值与对比度，onValueChange 保持轻量；收藏色默认最多 7 个。",
    notesForAi:
      "客户端组件；value 可接受 hex、rgb()、hsl()、oklch()，回调统一返回 hex，带透明度时是 8 位。收藏色用 swatches 受控。",
  },
  "emoji-picker": {
    whenNotToUse: [
      "只有几个固定表情可选时用 reactions 或 chip-group。",
      "输入框旁只需要一个笑脸按钮时用 button 加 popover，不必挂完整选择器。",
    ],
    keyboard: [
      { keys: "left", action: "网格里左移一格" },
      { keys: "right", action: "网格里右移一格" },
      { keys: "up", action: "网格里上移一行" },
      { keys: "down", action: "网格里下移一行" },
      { keys: "enter", action: "选择当前表情，space 等效" },
    ],
    motion:
      "分类切换时网格即时替换行，肤色菜单与选中环淡入，最近使用列表随选择重排；reduced motion 下动画关闭。",
    responsive:
      "列数按容器宽度铺 36px 单元格且不少于 6 列，390px 下仍能整行触摸；尺寸可用 --emoji-picker-width 覆盖。",
    performance:
      "网格是虚拟化的只渲染可视行，但表情数据本身体积大，一页不要挂多个实例；storageKey 传 null 可跳过 localStorage。",
    notesForAi:
      "客户端组件；onSelect 的 selection 含 emoji、base、name 与 skinTone，第二个参数可用 event.shiftKey 保持面板打开。肤色是 0 到 5。",
  },
  slider: {
    whenNotToUse: [
      "需要用户输入精确数值时用 number-field。",
      "只有几个离散选项时用 segmented-control。",
      "要同时看到数据分布时用 range-histogram-slider，要与参考值对齐时用 lens-range。",
    ],
    keyboard: [
      { keys: "left", action: "减少一个 step" },
      { keys: "right", action: "增加一个 step" },
      { keys: "shift+right", action: "按 largeStep 增加，默认十分之一量程" },
      { keys: "home", action: "跳到最小值" },
      { keys: "end", action: "跳到最大值" },
    ],
    motion:
      "滑钮跟手并以弹簧吸附，拖动或聚焦时浮出数字气泡、进位数字按方向滚动；reduced motion 下气泡不位移只换文字。",
    responsive:
      "轨道铺满容器宽度，start 与 end 插槽以及刻度标签在 390px 下收窄，双滑钮气泡改为上下错开。",
    performance:
      "marks 里每个刻度都渲染节点并参与点击命中，别传上千个；onValueChange 每步触发，重活放到 onValueCommit。",
    notesForAi:
      "客户端组件；value 为 number 或 [number, number]，传数组即双滑钮。双滑钮用 thumbLabels 分别命名。",
  },
  "elastic-slider": {
    whenNotToUse: [
      "要选一段区间时用 slider 的数组值或 lens-range。",
      "要沿刻度尺精确取值时用 ruler-slider。",
      "普通音量或亮度调节用 slider 就够，回弹形变是多余的。",
    ],
    keyboard: [
      { keys: "left", action: "减少一个 step" },
      { keys: "right", action: "增加一个 step" },
      { keys: "shift+up", action: "按 largeStep 增加，默认十分之一量程" },
      { keys: "home", action: "回到最小值" },
      { keys: "end", action: "跳到最大值" },
    ],
    motion:
      "越过两端时轨道被拉长、端点图标外移，松手弹簧回弹，经过卡点会短暂吸附；reduced motion 下取消拉伸与吸附动画。",
    responsive:
      "滑轨随容器伸缩，390px 下左右图标保留，读数与标签可以换行不截断。",
    performance:
      "单值控件每帧只移动一个滑钮与一次轨道形变；marks 数量决定卡点节点，保持个位数到十几。",
    notesForAi:
      "客户端组件；value 是 number，越界拉伸只是视觉，真实值始终夹在 min 与 max 之间。卡点用 marks 传入。",
  },
  "range-histogram-slider": {
    whenNotToUse: [
      "没有分布数据、只要一段区间时用 slider 的双滑钮。",
      "要在时间序列上框窗口时用 window-range。",
      "要与几个参考值磁吸对齐时用 lens-range。",
    ],
    keyboard: [
      { keys: "left", action: "当前滑钮减少一个 step" },
      { keys: "right", action: "当前滑钮增加一个 step" },
      { keys: "shift+right", action: "移动一个柱子（bin）" },
      { keys: "home", action: "到该滑钮允许的下限" },
      { keys: "end", action: "到该滑钮允许的上限" },
    ],
    motion:
      "按压柱体或轨道时最近的滑钮弹簧跳到该处，拖动时区间内柱子高亮，松手吸附到柱边；reduced motion 下去掉吸附动画。",
    responsive:
      "柱子按容器宽度重排，390px 下读数与两个滑钮的命中区仍保留触摸余量。",
    performance:
      "data 只在分箱时遍历一次，bins 默认 32；区间与柱子数量随宽度重算，不要在渲染里重新统计。",
    notesForAi:
      "客户端组件；data 是必需的原始数值数组，value 固定为 [number, number]。min 与 max 默认取数据极值，snapToBins 默认开启。",
  },
  "ruler-slider": {
    whenNotToUse: [
      "粗略调节、不需要读刻度时用 slider。",
      "要选一段区间时用 lens-range 或 slider 的数组值。",
    ],
    keyboard: [
      { keys: "left", action: "退一个小刻度" },
      { keys: "right", action: "进一个小刻度" },
      { keys: "shift+right", action: "进一个大刻度，即 majorEvery 个小刻度" },
      { keys: "home", action: "跳到最小值" },
      { keys: "end", action: "跳到最大值" },
    ],
    motion:
      "刻度尺在固定指针下滑动，甩动后带惯性并吸附到刻度，读数逐位滚动；reduced motion 下不滑行，直接落到目标刻度。",
    responsive:
      "刻度按 spacing 铺在轨道里，容器变窄只显示指针附近的刻度；390px 下拖动仍按像素位移换算数值。",
    performance:
      "刻度数由量程除以 step 决定，step 过小会生成上千节点并拖慢拖动；spacing 越大越好操作。",
    notesForAi:
      "客户端组件；value 是 number 且始终停在 step 的整数倍上。unit 会进入读屏播报，onValueCommit 在停稳后只触发一次。",
  },
  "window-range": {
    whenNotToUse: [
      "按日历挑精确日期时用 date-range-picker。",
      "没有序列数据可看时用 slider 或 lens-range。",
    ],
    keyboard: [
      { keys: "left", action: "当前滑钮向左一个 step" },
      { keys: "right", action: "当前滑钮向右一个 step" },
      { keys: "shift+right", action: "按 largeStep 移动，默认十分之一定义域" },
      { keys: "home", action: "起点滑钮到 min，窗口滑钮到能容纳的最左" },
      { keys: "end", action: "终点滑钮到 max，窗口滑钮到最右" },
    ],
    motion:
      "拖两端缩放、拖中间平移，甩手后惯性滑行并停稳，曲线与窗口同步；live 时末端有呼吸圆点，reduced motion 下关闭。",
    responsive:
      "height 可取 64 到 240，390px 下建议压到 64 到 96 并减少 ticks，起止与跨度读数会换行。",
    performance:
      "data 每个点都参与面积路径，几千点以上要降采样；format 会为每个刻度调用，保持纯函数。",
    notesForAi:
      "客户端组件；data 必需，value 是 [开始, 结束] 的数据下标，minSpan 与 maxSpan 约束窗口宽度。",
  },
  "lens-range": {
    whenNotToUse: [
      "普通区间、表单里密集排布时用 slider 的数组值。",
      "要沿刻度尺取单个精确值用 ruler-slider。",
      "要看数据分布时用 range-histogram-slider。",
    ],
    keyboard: [
      { keys: "left", action: "当前滑钮减少一个 step" },
      { keys: "right", action: "当前滑钮增加一个 step" },
      { keys: "shift+right", action: "按 largeStep 移动，默认十分之一量程" },
      { keys: "home", action: "到该滑钮允许的下限" },
      { keys: "end", action: "到该滑钮允许的上限" },
    ],
    motion:
      "滑钮附近的刻度像 dock 一样放大，靠近预设时磁吸并短暂脉冲，两个气泡相遇时合并；reduced motion 下放大与脉冲关闭。",
    responsive:
      "刻度密度跟着容器宽度走，390px 下预设标签横向滚动，两滑钮命中区加大以免误触。",
    performance:
      "每个刻度都是节点，step 过小会生成上千刻度；magnet 默认 16px，预设数量控制在个位数。",
    notesForAi:
      "客户端组件；value 是 [number, number]，两滑钮不会交叉。预设值可以不在 step 上，会被精确采用。",
  },
  switch: {
    whenNotToUse: [
      "随表单一起提交的多个选项要用 checkbox。",
      "几个互斥选项用 radio-group 或 segmented-control。",
    ],
    keyboard: [
      { keys: "space", action: "切换开与关" },
      { keys: "enter", action: "切换开与关" },
    ],
    motion:
      "按下时滑块沿行程拉伸、松手弹簧落位，轨道颜色随之过渡；reduced motion 下位移与拉伸都瞬时完成。",
    responsive:
      "轨道与标签同一行，390px 下标签换行、轨道尺寸不变，整行都能点击。",
    performance:
      "一次位移加一次颜色过渡，单实例成本极低；只有整页几百个开关时才需要虚拟化。",
    notesForAi:
      "客户端组件；受控用 checked 与 onCheckedChange，非受控用 defaultChecked，值始终是 boolean。label 同时是可访问名称。",
  },
  checkbox: {
    whenNotToUse: [
      "设置改完立即生效时用 switch。",
      "互斥选项用 radio-group，多选标签可用 chip-group。",
    ],
    keyboard: [
      { keys: "space", action: "勾选或取消勾选" },
      { keys: "tab", action: "在多个勾选项之间移动焦点" },
    ],
    motion:
      "勾选时方块填充缩放进入，半选状态下对勾形变为横线；reduced motion 下只改透明度与路径，不做缩放。",
    responsive:
      "整行标签都可点击，390px 下长标签换行、说明文字跟随缩进，命中区不依赖方框尺寸。",
    performance:
      "一个原生控件加两层动画，列表里多几个也只是多几个节点，无需额外优化。",
    notesForAi:
      "客户端组件；checked 是 boolean | \"indeterminate\"，半选要自己维护。description 通过 aria-describedby 关联。",
  },
  "radio-group": {
    whenNotToUse: [
      "选项超过五个或需要输入筛选时用 select 或 combobox。",
      "每项还要价格、图标等多行信息时用 radio-cards。",
    ],
    keyboard: [
      { keys: "up", action: "移动并选中上一个选项" },
      { keys: "down", action: "移动并选中下一个选项" },
      { keys: "left", action: "同 up，退回上一个选项" },
      { keys: "right", action: "同 down，前进到下一个选项" },
      { keys: "space", action: "选中当前获得焦点的选项" },
    ],
    motion:
      "高亮条沿选项滑到新行，选中圆点弹簧放大、旧点缩回；reduced motion 下高亮条直接跳位。",
    responsive:
      "选项纵向铺满宽度，390px 下说明文字换行不截断，整行都可点击。",
    performance:
      "状态挂在原生 input 上，动画只移动一个高亮节点；options 数组保持稳定引用即可。",
    notesForAi:
      "客户端组件；完全受控，必须同时给 value 与 onValueChange，没有 defaultValue。name 默认取组件实例 id。",
  },
  "radio-cards": {
    whenNotToUse: [
      "只有一行文字的单选用 radio-group。",
      "可以同时选中多个时用 chip-group。",
    ],
    keyboard: [
      { keys: "left", action: "选中前一张卡片，到头回绕" },
      { keys: "right", action: "选中后一张卡片，到尾回绕" },
      { keys: "up", action: "选中上一行卡片" },
      { keys: "home", action: "跳到第一张卡片" },
      { keys: "end", action: "跳到最后一张卡片" },
    ],
    motion:
      "选中描边环在卡片之间滑行，卡片内圆点弹簧放大；reduced motion 下环直接跳位。",
    responsive:
      "列宽由 minColumnWidth 决定（默认 180），390px 下退化为单列，卡片内的价格与说明换行。",
    performance:
      "每张卡片是一个可聚焦节点，选项保持十余个以内；网格重排只在宽度变化时发生。",
    notesForAi:
      "客户端组件；value 是 string | null，meta 放价格、icon 放图标。整组只有一个 Tab 停点，隐藏 input 负责提交。",
  },
  "segmented-control": {
    whenNotToUse: [
      "整块内容替换、每段内容很多时用 tabs。",
      "独立的可按下动作用 toggle-group。",
      "选项多于五个或需要滚动挑选时用 select。",
    ],
    keyboard: [
      { keys: "left", action: "选中上一个分段，到头回绕" },
      { keys: "right", action: "选中下一个分段，到尾回绕" },
      { keys: "home", action: "选中第一个分段" },
      { keys: "end", action: "选中最后一个分段" },
    ],
    motion:
      "选中块随选择滑行，分段宽度变化时用弹簧跟随；reduced motion 下选中块直接跳位。",
    responsive:
      "分段宽于容器时轨道内部横向滚动，选中项自动滚入视野；390px 下建议开 fullWidth。",
    performance:
      "共享元素的选中块只做一次布局测量，选项保持个位数；onOptionIntent 可先预加载而不提前渲染全部内容。",
    notesForAi:
      "客户端组件；value 是 string，options 的 accessory 显示在标签后。只有选中项是 Tab 停点，方向键会直接改选中值。",
  },
  "toggle-group": {
    whenNotToUse: [
      "互斥的视图切换用 segmented-control，有明确的选中块。",
      "一次性命令用 button，不需要保持按下状态。",
    ],
    keyboard: [
      { keys: "left", action: "焦点移到上一个选项" },
      { keys: "right", action: "焦点移到下一个选项" },
      { keys: "home", action: "焦点移到第一个选项" },
      { keys: "end", action: "焦点移到最后一个选项" },
      { keys: "space", action: "切换当前选项，enter 等效" },
    ],
    motion:
      "单选时按压填充在选项之间滑行，多选时各自淡入，相邻按下的项合成一块；reduced motion 下只做淡入淡出。",
    responsive:
      "单行排布，390px 下图标与文字间距被压缩，只剩图标时必须提供 label。",
    performance:
      "选项都是 button，数量保持在工具条级别；填充共用 layoutId，一次只有一个共享元素参与测量。",
    notesForAi:
      "客户端组件；type 决定 value 是 string 还是 string[]，单选可取消为 null。只显示图标的选项必须给 label。",
  },
  rating: {
    whenNotToUse: [
      "需要输入任意数值时用 number-field，星级只有固定档位。",
      "只展示已有评分、不需要交互时用静态图标加文字即可。",
    ],
    keyboard: [
      { keys: "left", action: "减半星，allowHalf 关闭时为整星" },
      { keys: "right", action: "加半星，allowHalf 关闭时为整星" },
      { keys: "up", action: "加半星，与 right 一致" },
      { keys: "down", action: "减半星，与 left 一致" },
      { keys: "end", action: "跳到满分" },
    ],
    motion:
      "星星按分值弹簧填充、被选中的星轻微上浮，旁边文案随数值滚动；reduced motion 下填充直接到位。",
    responsive:
      "星星与文案同一行，390px 下文案换行、星间距收紧，命中区包含左右各半颗星。",
    performance:
      "每颗星有填充层与命中区两层节点，max 通常为 5；不要为小数精度把 max 设到几十。",
    notesForAi:
      "客户端组件；value 是 number，allowHalf 开启后可为 3.5，0 表示未评分。readOnly 或 disabled 时转为纯展示。",
  },
  "billing-toggle": {
    whenNotToUse: [
      "与价格无关的二元设置用 switch。",
      "周期多于两个或要并排比较时用 segmented-control。",
    ],
    keyboard: [
      { keys: "left", action: "切到上一个周期" },
      { keys: "right", action: "切到下一个周期" },
      { keys: "home", action: "切到第一个周期" },
      { keys: "end", action: "切到最后一个周期" },
      { keys: "space", action: "选中当前聚焦的周期，enter 等效" },
    ],
    motion:
      "选中块在轨道上滑行，价格数字像滚轮一样滚到新金额，徽标同步淡入；reduced motion 下数字直接替换。",
    responsive:
      "轨道与价格同宽排布，390px 下价格与周期标签换行，轨道仍保持可点击高度。",
    performance:
      "价格数字是滚轮节点，只在切换时重排；避免在切换过程中重建整组价格节点。",
    notesForAi:
      "客户端组件；value 与 options 的 value 都是周期字符串。价格用 BillingPrice，amount 是 number 而非格式化字符串。",
  },
};
