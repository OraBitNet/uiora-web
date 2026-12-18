import type { ComponentDetail } from "./types";

/** 文本输入 / 编辑 / 选择 */
export const detailsB: Record<string, ComponentDetail> = {
  input: {
    whenNotToUse: [
      "需要多行文本或按 Enter 换行时改用 textarea。",
      "需要在展示文本上就地改写时改用 inline-edit。",
      "需要下拉建议或结果列表时改用 combobox。",
    ],
    motion:
      "说明与错误文案所在行以弹簧展开高度，文案带上移与轻微模糊入场；reduced motion 下高度即时到位，只保留透明度变化。",
    responsive:
      "390px 下标签、说明与错误文案各占一行自然换行，输入框撑满容器；占位符过长会被裁切，请控制在十余字内。",
    performance:
      "原生 input，渲染成本主要来自受控输入触发的父级重渲染；长表单把状态收在字段所在层，别让每次击键重算整页。",
    notesForAi:
      "客户端组件，缺少「use client」会在服务端父级下报错；label 必填，其余属性透传给原生 input，受控需同时给 value 与 onChange。",
  },
  textarea: {
    whenNotToUse: [
      "单行短文本用 input 更省垂直空间。",
      "需要 @ 提及其人与对象时改用 mention-input。",
      "需要粗体、链接等富文本格式时改用 rich-text-editor。",
    ],
    motion:
      "说明与错误文案以弹簧推开行高，文字上移并去模糊；reduced motion 下挂载即满高，不做展开动画。",
    responsive:
      "390px 下宽度随容器换行，初始高度由 rows 决定；请设置 resize: vertical 与合适的 min-height，避免长文本把卡片撑高。",
    performance:
      "原生 textarea 没有逐字动画成本，瓶颈通常是受控值配合每次击键的字符统计与重排；计数逻辑应放在组件外或改用 ref 读取。",
    notesForAi:
      "客户端组件；label 必填，其余属性透传给原生 textarea；不内建自动增高，需要时自行读 scrollHeight 并调整 style。",
  },
  "password-field": {
    whenNotToUse: [
      "需要强度评分与规则清单时改用 password-strength。",
      "普通非密码字段用 input，避免多出一个显隐按钮。",
    ],
    keyboard: [
      { keys: "tab", action: "在输入框与显隐按钮之间移动焦点" },
      { keys: "space", action: "切换密码的明文与掩码" },
      { keys: "enter", action: "焦点在显隐按钮上时触发同一个切换" },
    ],
    motion:
      "一条斜线沿路径画过眼睛的遮罩，取代两个图标互换；首次切换后才加 data-reveal 让输入值解析，reduced motion 下绘制时长归零。",
    responsive:
      "390px 下按钮固定在右端，输入区自适应；长密码在框内横向滚动，标签与说明各自换行。",
    performance:
      "只维护 visible 与 toggled 两个局部状态，重渲染代价极低；不要把整个表单包在它内部。",
    notesForAi:
      "客户端组件；label 必填；显隐按钮自带 aria-label 与 aria-pressed，文案可用 messages 覆盖；type 由组件接管，勿再传。",
  },
  "password-strength": {
    whenNotToUse: [
      "只需要显隐按钮、不展示规则时改用 password-field。",
      "策略以服务端校验为准时不要用它下结论，只作即时提示，最终报错交给 alert。",
    ],
    keyboard: [
      { keys: "tab", action: "在输入框与显隐按钮之间移动焦点" },
      { keys: "space", action: "切换明文与掩码" },
    ],
    motion:
      "强度分段按次序逐格填充，强度词与剩余字数滚动换入，校验失败时外壳弹簧抖动；reduced motion 下分段直接跳位、抖动取消。",
    responsive:
      "390px 下分段条与强度词同行收窄，规则列表逐条换行；规则超过四条建议改为两列或折叠展示。",
    performance:
      "评分为本地同步计算，每次击键重跑全部规则；rules 应稳定引用（模块级常量或 useMemo），避免每帧重建。",
    notesForAi:
      "客户端组件；可受控（value）或非受控（defaultValue），传 value 时必须配 onValueChange；estimateStrength 与 createPasswordRules 是独立导出。",
  },
  "search-field": {
    whenNotToUse: [
      "需要展开动画与分组即时结果时改用 expanding-search。",
      "需要在候选项中直接选定一个值时改用 combobox。",
    ],
    keyboard: [
      { keys: "tab", action: "在输入框与清除按钮之间移动焦点" },
      { keys: "enter", action: "在表单内提交搜索" },
      { keys: "space", action: "聚焦清除按钮后清空关键字" },
    ],
    motion:
      "清除按钮在预留槽位里以弹簧弹入、点击时轻微缩放，输入框宽度始终不变；reduced motion 下只做透明度切换。",
    responsive:
      "390px 下图标与清除按钮占固定槽位，输入区自适应；长关键字在框内横向滚动而不换行。",
    performance:
      "受控输入，每次击键都会让父级重跑一次；过滤逻辑请放进 useMemo，别在渲染期重复遍历大数据集。",
    notesForAi:
      "客户端组件；label、value、onValueChange 均为必填的受控接口；清除后组件会把焦点还回输入框，不要在外层重复抢焦点。",
  },
  "expanding-search": {
    whenNotToUse: [
      "输入框需要常驻可见时改用 search-field。",
      "需要多选或按分组过滤时改用 combobox 或 morph-select。",
    ],
    keyboard: [
      { keys: "esc", action: "收起面板并把焦点还给触发按钮" },
      { keys: "down", action: "高亮下一个结果" },
      { keys: "up", action: "高亮上一个结果" },
      { keys: "enter", action: "选中当前高亮的结果" },
      { keys: "tab", action: "移出搜索，焦点进入下一个控件" },
    ],
    motion:
      "圆形按钮展开成输入框，宽度与圆角共用同一条弹簧，结果分组淡入并让高亮块在行间滑行；reduced motion 下尺寸直接跳动、布局动画关闭。",
    responsive:
      "390px 下展开宽度取 expandedWidth 与容器宽度的较小值，不会溢出导航栏；结果标题过长会被挤压，建议在数据侧控制长度。",
    performance:
      "折叠态不挂载输入框与结果列表，成本接近空节点；展开后按 query 排序过滤，结果数受 maxResults 限制。",
    notesForAi:
      "客户端组件；非受控，query 与展开态由内部管理，选中结果通过 onSelect 回调；label 同时充当触发按钮的无障碍名称。",
  },
  "inline-edit": {
    whenNotToUse: [
      "需要同时编辑多个字段时改用 input 组成的表单。",
      "需要富文本与链接编辑时改用 rich-text-editor。",
    ],
    keyboard: [
      { keys: "enter", action: "提交并回到展示态" },
      { keys: "esc", action: "放弃修改并还原原值" },
      { keys: "shift+enter", action: "multiline 下插入换行而不提交" },
      { keys: "tab", action: "离开字段并触发失焦提交" },
    ],
    motion:
      "展示文本与输入态以模糊加纵向位移交叉切换，保存与回滚方向相反，成功时勾选路径重绘；reduced motion 下去掉位移与模糊。",
    responsive:
      "390px 下输入框占满整行，展示态长文本需自行截断；multiline 模式要给定最小高度，否则窄屏可编辑区过小。",
    performance:
      "仅编辑态挂载表单控件，空闲时不持有草稿状态；onSave 返回 Promise 时请自行处理提交中与失败重试展示。",
    notesForAi:
      "客户端组件；value 与 onSave 必填，validate 返回字符串即阻止提交；多行务必显式设置 multiline，否则 Enter 直接提交。",
  },
  "number-field": {
    whenNotToUse: [
      "只需自由输入数字、没有边界约束时改用 input。",
      "需要在滑轨上取范围值时改用 slider。",
    ],
    keyboard: [
      { keys: "up", action: "加一个步长，按住会连续加速" },
      { keys: "down", action: "减一个步长，按住会连续加速" },
      { keys: "shift+up", action: "按 largeStep 大步增加，默认是十倍步长" },
      { keys: "enter", action: "提交键入的草稿并做边界约束" },
      { keys: "esc", action: "放弃本次编辑，回到原值" },
    ],
    motion:
      "数字按位滚动换位，达到边界时按钮抖动一次并给出限制提示；reduced motion 下取消滚动与抖动，只保留短暂颜色变化。",
    responsive:
      "390px 下前后缀与步进按钮占固定槽位，数字区自适应；超长数值应限制位数或放宽容器，否则会被裁切。",
    performance:
      "按住连续步进会高频触发 onValueChange，受控用法请让父级更新保持轻量，避免每次回调都重排大列表。",
    notesForAi:
      "客户端组件；可受控（value）或非受控（defaultValue）；min/max 需成对考虑，largeStep 默认是 step 的十倍。",
  },
  "money-input": {
    whenNotToUse: [
      "只是任意数字输入、不涉及货币精度时改用 number-field。",
      "金额通过拖动或滑轨微调更自然时改用 slider。",
    ],
    keyboard: [
      { keys: "up", action: "按最小货币单位加一步" },
      { keys: "down", action: "按最小货币单位减一步" },
      { keys: "shift+up", action: "步长放大十倍，快速跳整位" },
      { keys: "enter", action: "提交草稿并按币种精度格式化" },
      { keys: "backspace", action: "删除时跨过千分位分隔符一并去掉" },
    ],
    motion:
      "数字按位滚动，货币前缀宽度随符号弹簧伸缩，快捷金额 chip 依次入场；reduced motion 下数字直接跳位、chip 不做位移。",
    responsive:
      "390px 下货币按钮与输入区同排，快捷金额 chip 自动换行；小屏建议减少 quickAdd 项或只留两个常用金额。",
    performance:
      "格式化复用共享的 Intl.NumberFormat 实例，逐字符处理只作用于当前草稿；不要在外部重复做千分位格式化。",
    notesForAi:
      "客户端组件；value 与 onValueChange 使用最小货币单位（分），不是元；受控时不要自行格式化字符串，locale 与 currency 交给组件。",
  },
  "phone-input": {
    whenNotToUse: [
      "只在单一国家使用、不需要区号选择时改用 input 配 type=\"tel\"。",
      "需要任意自定义掩码的号码格式时改用 number-field 或自建掩码。",
    ],
    keyboard: [
      { keys: "down", action: "从国家按钮打开列表，或在列表中下移一行" },
      { keys: "up", action: "在列表中上移一行" },
      { keys: "enter", action: "选中当前高亮的国家" },
      { keys: "esc", action: "关闭国家列表并把焦点还给按钮" },
      { keys: "tab", action: "关闭列表并把焦点移出字段" },
    ],
    motion:
      "国家按钮就地展开成同一块面板，宽高与圆角共用弹簧，国旗与区号按方向滚动换入；reduced motion 下直接切换内容。",
    responsive:
      "390px 下国家按钮压缩为国旗与区号，数字区自适应；部分国家的演示引导数字较长，窄屏需验证是否被裁切。",
    performance:
      "国家表是模块级常量，切换国家不会重建数据；搜索只在打开时过滤该表，成本低，别在外部再复制一份。",
    notesForAi:
      "客户端组件；value 与 onValueChange 都是 E.164 字符串；country 用 ISO 代码（如「CN」），受控时同时提供 country 与 onCountryChange。",
  },
  "scrub-input": {
    whenNotToUse: [
      "数值边界明确且以键盘输入为主时改用 number-field。",
      "需要可见滑轨与范围选择时改用 slider。",
    ],
    keyboard: [
      { keys: "up", action: "加一个步长" },
      { keys: "down", action: "减一个步长" },
      { keys: "shift+up", action: "按粗调步长跳跃，alt 配方向键为微调" },
      { keys: "enter", action: "提交键入的精确值或算式" },
      { keys: "esc", action: "拖动中取消并还原起始值" },
    ],
    motion:
      "填充条跟随拖动一比一移动，键盘与键入时用弹簧滑向新值，指针锁定期间显示虚拟光标；reduced motion 下填充直接跳位、不做拖尾。",
    responsive:
      "390px 下单位标签与数值同排，长单位符号会挤压数字区；触屏建议调大 pixelsPerStep，避免拖动过于灵敏。",
    performance:
      "拖动过程持续 emit onValueChange，松手才触发 onValueCommit；不要在回调里读取布局或重渲染长列表。",
    notesForAi:
      "客户端组件；受控时用 value 与 onValueChange，提交语义走 onValueCommit；max 越界靠橡皮筋回弹，不会静默截断。",
  },
  "tag-input": {
    whenNotToUse: [
      "候选值固定且以多选展示为主时改用 multi-select 或 chip-group。",
      "标签数量极大、需要虚拟滚动与搜索时改用 combobox。",
    ],
    keyboard: [
      { keys: "enter", action: "把当前草稿添加为标签" },
      { keys: "backspace", action: "草稿为空时先选中上一个标签，再按一次删除" },
      { keys: "left", action: "把选中环移到前一个标签" },
      { keys: "right", action: "把选中环移到后一个标签" },
      { keys: "esc", action: "清除当前的标签选中状态" },
    ],
    motion:
      "添加标签时其余标签让位，外壳换行时以弹簧跟随高度，选中环在标签之间滑行；reduced motion 下关闭布局动画，直接换位。",
    responsive:
      "390px 下输入框随标签换行下移，外壳高度跟着长高；长标签会把输入框挤到下一行，建议限制单个标签字数。",
    performance:
      "击键只更新草稿与选中态，标签数组变化才重排；外壳高度测量是主要成本，标签数量建议设上限。",
    notesForAi:
      "客户端组件；value 受控时必须配 onValueChange；Enter 或逗号提交标签，失焦也会提交换行中的草稿。",
  },
  "mention-input": {
    whenNotToUse: [
      "只需要普通多行文本时改用 textarea。",
      "需要在富文本里混排格式与提及（@）时改用 rich-text-editor。",
    ],
    keyboard: [
      { keys: "down", action: "在建议列表中下移" },
      { keys: "up", action: "在建议列表中上移" },
      { keys: "enter", action: "插入当前建议，而不是提交整段" },
      { keys: "tab", action: "插入当前建议并把焦点留在输入区" },
      { keys: "esc", action: "关闭建议面板" },
    ],
    motion:
      "建议面板淡入，高亮块随焦点滑动，输入区的提及底色由镜像层同步高亮；reduced motion 下高亮直接换位并取消缩放。",
    responsive:
      "390px 下建议面板宽度跟随输入区，长人名与职位会换行；maxRows 建议不超过六行，避免移动键盘遮挡面板。",
    performance:
      "每次击键都会用镜像层重算提及位置与高亮，文本很长时明显变慢；草稿建议控制在数千字符以内。",
    notesForAi:
      "客户端组件；value 是 { text, mentions } 结构，受控需配 onChange；submitOnEnter 默认 false，想用 Enter 提交要显式开启。",
  },
  "shortcut-recorder": {
    whenNotToUse: [
      "只是静态展示一个组合键时改用 kbd。",
      "需要展示一整张快捷键表时用 kbd 逐条拼出，而不是堆多个录制器。",
    ],
    keyboard: [
      { keys: "enter", action: "按钮获得焦点时开始录制" },
      { keys: "esc", action: "取消本次录制并还原原值" },
      { keys: "backspace", action: "清空已录制的结果" },
      { keys: "tab", action: "停止录制并把焦点移出控件" },
    ],
    motion:
      "录制中的按键以缩放加模糊逐个入场，按下时对应键帽高亮；reduced motion 下去掉缩放与模糊，只保留颜色反馈。",
    responsive:
      "390px 下键帽换行并缩小间距，组合键多于三个时会占两行；可开 hideLabel 或限制组合键数量。",
    performance:
      "录制期间在 window 上捕获 keydown，结束后立即移除监听；录制态不要同时注册其他全局快捷键，以免抢占按键。",
    notesForAi:
      "客户端组件；value 是规范化字符串（如「mod+k」），修饰键随 platform 显示；requireModifier 与 warnReserved 默认均为 true。",
  },
  "rich-text-editor": {
    whenNotToUse: [
      "只需要纯文本或简单多行输入时改用 textarea。",
      "只需展示只读代码或 JSON 时改用 code-block 与 json-viewer。",
    ],
    keyboard: [
      { keys: "mod+b", action: "加粗选区或后续输入" },
      { keys: "mod+i", action: "斜体" },
      { keys: "mod+k", action: "插入或编辑链接" },
      { keys: "mod+shift+x", action: "删除线" },
      { keys: "tab", action: "列表项中缩进一级，否则跳出编辑器" },
    ],
    motion:
      "工具栏在标记面与链接输入面之间做布局形变，斜杠命令面板随落点淡入；reduced motion 下取消形变与位移，只换内容。",
    responsive:
      "390px 下工具栏换行并压缩按钮，编辑区可横向滚动；长链接输入面占满宽度，需确认不会被键盘遮挡。",
    performance:
      "每次输入都做一次白名单清理与 HTML 到 Markdown 的转换，长文档成本明显；避免频繁整段写入 HTML 重置光标。",
    notesForAi:
      "客户端组件；可受控（value 为 HTML）或非受控（defaultValue / defaultMarkdown）；onChange 返回 { html, markdown, text, empty }。",
  },
  "signature-pad": {
    whenNotToUse: [
      "需要上传现成的签名图片时改用 file-dropzone。",
      "需要输入文字而非笔迹时改用 input 或 textarea。",
    ],
    keyboard: [
      { keys: "mod+z", action: "撤销上一笔" },
      { keys: "mod+shift+z", action: "重做被撤销的一笔" },
      { keys: "mod+y", action: "重做的另一种绑定" },
      { keys: "delete", action: "焦点在画布上时清空整块签名" },
      { keys: "esc", action: "停止正在进行的笔画回放" },
    ],
    motion:
      "清空时墨迹被逐段擦除，回放按原始节奏重绘笔画，状态文案随之切换；reduced motion 下擦除与提示切换直接完成。",
    responsive:
      "390px 下按固定视框等比缩放，笔迹随之变小；窄屏建议折叠导出菜单并缩短提示文案，避免按钮挤占画布高度。",
    performance:
      "每次指针移动都要重算当前笔画轮廓，长签名会累计大量路径点；导出 PNG 在 3 倍缩放下额外占用一次 canvas 绘制。",
    notesForAi:
      "客户端组件；非受控，onChange 返回完整笔画数组由你自行保存；导出用 signatureToSvg 与 signatureToPng，需自行保证画布已挂载。",
  },
  "file-dropzone": {
    whenNotToUse: [
      "只上传单张头像并需要裁剪时改用 avatar-upload。",
      "只需一个选择文件按钮时改用 button 搭配原生 input type=\"file\"。",
    ],
    keyboard: [
      { keys: "down", action: "把焦点移到下一行文件" },
      { keys: "up", action: "把焦点移到上一行文件" },
      { keys: "delete", action: "移除当前聚焦的文件" },
      { keys: "backspace", action: "移除当前聚焦的文件，与 delete 等价" },
    ],
    motion:
      "拖拽经过时描边与色块渐显，新文件行以高度和透明度展开，进度条平滑追随；reduced motion 下改为淡入淡出。",
    responsive:
      "390px 下内边距与按钮被压扁，文件名过长会省略；文件数达到 compactAt 后整个外壳切换为紧凑排版，窄屏建议调低该阈值。",
    performance:
      "选中文件即生成预览用的对象地址，组件在移除与卸载时释放；并发上传大文件会占用主线程，建议限制 maxFiles。",
    notesForAi:
      "客户端组件；accept 是逗号分隔字符串，maxFiles 默认 5；提供 onUpload 才进入上传态，否则只做挑选与列表管理。",
  },
  "avatar-upload": {
    whenNotToUse: [
      "需要一次上传多张普通文件时改用 file-dropzone。",
      "头像直接引用外链图片、无需裁剪时改用 avatar。",
    ],
    keyboard: [
      { keys: "enter", action: "保存裁剪结果并触发上传" },
      { keys: "esc", action: "取消裁剪并保留原图" },
      { keys: "left", action: "方向键微调裁剪位置，此处为向左" },
      { keys: "right", action: "裁剪图向右微移" },
      { keys: "up", action: "裁剪图向上微移" },
    ],
    motion:
      "上传时环形进度沿圆周填充，完成后第二道环扩散淡出、照片以弹簧回弹；reduced motion 下回弹与扩散时长归零。",
    responsive:
      "390px 下裁剪区保持正方形，缩放滑块与按钮收成一行；触屏以双指缩放为主，提示文案需相应说明。",
    performance:
      "图片解码后一次性画到 canvas，再按 outputSize 输出 Blob；大图在解码阶段耗内存，建议用 maxSize 提前拦截。",
    notesForAi:
      "客户端组件；onUpload 必须返回上传后的图片地址；接受类型与体积在解码前拦截；命令式方法通过 ref 调用。",
  },
  select: {
    whenNotToUse: [
      "需要输入关键字过滤时改用 combobox。",
      "需要触发器就地展开的强视觉反馈时改用 morph-select。",
    ],
    keyboard: [
      { keys: "enter", action: "打开选项列表或确认当前项" },
      { keys: "space", action: "在触发器上打开选项列表" },
      { keys: "down", action: "在选项中下移" },
      { keys: "up", action: "在选项中上移" },
      { keys: "esc", action: "关闭列表并保留原值" },
    ],
    motion:
      "已选文案按选择方向滚动换入（后项自下、前项自上），列表本身由 Radix 挂载；reduced motion 下改为即时淡入。",
    responsive:
      "390px 下触发器撑满容器，长选项在触发器内单行截断；列表用 popper 定位并受碰撞边距约束，不会超出视口。",
    performance:
      "选项只在打开时渲染进 Portal，触发器本身很轻；但打开后所有项都会挂载，别把上千条塞进 options。",
    notesForAi:
      "客户端组件；基于 @radix-ui/react-select，value / defaultValue / onValueChange 透传；options 必填且引用要稳定。",
  },
  combobox: {
    whenNotToUse: [
      "只在下拉里单选、无需输入过滤时改用 select。",
      "需要多选并以标签展示结果时改用 multi-select。",
    ],
    keyboard: [
      { keys: "down", action: "打开列表，或在可用选项中下移" },
      { keys: "up", action: "打开列表，或在可用选项中上移" },
      { keys: "enter", action: "选中当前高亮的选项" },
      { keys: "esc", action: "关闭列表并清空查询，已选值保留" },
    ],
    motion:
      "列表高度用临界阻尼弹簧跟随过滤结果，清除按钮以缩放加模糊进出；reduced motion 下高度与缩放立即完成。",
    responsive:
      "390px 下输入框撑满，面板与控件同宽，长标签单行截断；选项多时面板高度受限并在内部滚动。",
    performance:
      "过滤结果用 useMemo 缓存，击键只重算可见项；不要每次渲染重建 options 数组，否则缓存全部失效。",
    notesForAi:
      "客户端组件；可受控（value）或非受控（defaultValue）；option 的 keywords 参与匹配，高亮走 aria-activedescendant 而非移动焦点。",
  },
  "multi-select": {
    whenNotToUse: [
      "只需要单选下拉时改用 select 或 morph-select。",
      "选项适合平铺成可点按钮时改用 chip-group。",
    ],
    keyboard: [
      { keys: "enter", action: "打开列表或选中当前高亮项" },
      { keys: "space", action: "打开或收起列表" },
      { keys: "down", action: "高亮下一个可用选项" },
      { keys: "up", action: "高亮上一个可用选项" },
      { keys: "esc", action: "关闭列表并保留已选集合" },
    ],
    motion:
      "面板淡入并带轻微位移，超出 maxVisible 的选中项折叠成计数，清除按钮点击时缩放；reduced motion 下缩放取消。",
    responsive:
      "390px 下已选标签只显示 maxVisible 条，其余收成 +N；长标签截断，窄屏建议把 maxVisible 设为 1。",
    performance:
      "选中集合去重后只更新一次数组；选项多时仍会全量渲染按钮，超过百项请改用 combobox。",
    notesForAi:
      "客户端组件；value 为字符串数组，受控时配 onValueChange；maxVisible 只影响展示，不限制可选数量。",
  },
  "morph-select": {
    whenNotToUse: [
      "选项很少且不需要展开动画时改用 select。",
      "需要输入关键字后再选、且不需要形变时改用 combobox。",
    ],
    keyboard: [
      { keys: "down", action: "打开面板，或在面板中下移" },
      { keys: "up", action: "在面板中上移" },
      { keys: "enter", action: "打开面板或确认高亮项" },
      { keys: "esc", action: "收起面板并把焦点还给触发器" },
      { keys: "home", action: "跳到第一个可用选项" },
    ],
    motion:
      "触发器就地展开成面板，高亮块在行间滑行，选中值以飞行残影落到触发器；reduced motion 下取消飞行与布局形变。",
    responsive:
      "390px 下触发器按最长标签测宽，可能溢出容器，需给 panelWidth 与对齐方式设上限；长标签请在数据侧截断。",
    performance:
      "隐藏测量节点保证触发器宽度稳定，但每个选项都会渲染一次；选项多时启用可搜索并限制 maxListHeight。",
    notesForAi:
      "客户端组件；value 可为 null，onValueChange 回传值与完整 option；searchable 传「auto」时按选项数量决定是否出现搜索框。",
  },
  "chip-group": {
    whenNotToUse: [
      "选项多到需要滚动与搜索时改用 multi-select。",
      "只需要一个互斥选项时改用 segmented-control。",
    ],
    keyboard: [
      { keys: "left", action: "焦点移到上一个 chip" },
      { keys: "right", action: "焦点移到下一个 chip" },
      { keys: "home", action: "跳到第一个 chip" },
      { keys: "end", action: "跳到最后一个 chip" },
      { keys: "space", action: "切换当前 chip 的选中状态" },
    ],
    motion:
      "选中时勾选路径逐段绘制，其余 chip 滑动让位，展开更多时新 chip 错峰入场；reduced motion 下同时淡入、取消位移。",
    responsive:
      "390px 下 maxVisible 决定折叠数量，溢出项收进更多按钮，展开后可能占两三行；窄屏建议把 maxVisible 降到 3 以内。",
    performance:
      "每个 chip 都是带布局动画的按钮，选项很多时会拖慢动画；长列表依赖 maxVisible 折叠而不是全部展开。",
    notesForAi:
      "客户端组件；value 为字符串数组且必须受控（onValueChange 必填）；multiple 为 false 时退化为单选，maxVisible 默认不限。",
  },
};
