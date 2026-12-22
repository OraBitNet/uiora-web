import type { ComponentDetail } from "./types";

/** 导航 / 展开 / 卡片 / 表格 */
export const detailsD: Record<string, ComponentDetail> = {
  tabs: {
    whenNotToUse: [
      "需要在同一屏对照两组内容而非互斥切换时，用 segmented-control 或 toggle-group。",
      "内容是逐段折叠阅读的说明而非平行视图时，用 accordion。",
      "入口是多级分组导航或需要悬停展开时，用 mega-menu-morph。",
    ],
    keyboard: [
      { keys: "left", action: "移动到上一个标签并立即切换面板" },
      { keys: "right", action: "移动到下一个标签并立即切换面板" },
      { keys: "home", action: "跳到第一个标签" },
      { keys: "end", action: "跳到最后一个标签" },
      { keys: "tab", action: "从标签条进入当前面板，或从面板回到标签条" },
    ],
    motion:
      "选中指示器用共享 layout 弹簧在标签间滑动，面板按选中顺序左右位移淡入。reduced motion 下指示器瞬移、面板只做交叉淡入。",
    responsive:
      "标签总宽超出容器时出现左右滚动按钮，选中项自动滚入可视区。390px 下标签条横向滚动，不挤压文字也不换行。",
    performance:
      "面板按需挂载、离场即卸载，未选中面板的子树不会渲染。给面板加 forceMount 会让所有内容常驻，长列表请避免。",
    notesForAi:
      "use client 组件，value 与 defaultValue 双模式。每个 TabsTrigger 与 TabsContent 的 value 必须严格一致，TabsList 的 aria-label 需自行传入。",
  },
  breadcrumb: {
    whenNotToUse: [
      "表达多步流程的进度而非当前位置时，用 stepper。",
      "层级很深、需要折叠中间项腾出空间时，用 mega-menu-morph 承载导航。",
      "同一层的几个视图互相切换时用 tabs，面包屑只表示位置。",
    ],
    keyboard: [
      { keys: "tab", action: "在可点击的层级之间依次移动" },
      { keys: "enter", action: "打开当前聚焦的链接层级" },
      { keys: "space", action: "触发只提供 onClick 的按钮层级" },
    ],
    motion:
      "首帧就存在的层级静止不动，只有后续新增的层级从前一级滑入并带轻微模糊。reduced motion 下新层级直接出现。",
    responsive:
      "路径变长时整行换行，单个层级内部不换行，组件本身不做省略截断。390px 下建议在业务侧先裁掉中间层级。",
    performance:
      "纯列表渲染，无状态与测量，成本可忽略。层级很多时逐个渲染按钮才是唯一开销。",
    notesForAi:
      "use client 组件，items 必填且按顺序表示从根到当前页。最后一项永远渲染为不可点击的当前位置，不要给它传 href。",
  },
  pagination: {
    whenNotToUse: [
      "表达流程步骤或进度而非页码时，用 stepper。",
      "数据可以无限追加、不需要跳页时，用滚动加载代替分页。",
      "只是在少量视图之间切换时，用 tabs 或 segmented-control。",
    ],
    keyboard: [
      { keys: "tab", action: "在页码、上一页与下一页按钮之间移动" },
      { keys: "enter", action: "跳转到聚焦的页码" },
      { keys: "space", action: "跳转到聚焦的页码" },
    ],
    motion:
      "页码窗口平移时五个数字像传送带一样整体滑动，当前页标记用独立弹簧跟随。reduced motion 下位置与标记直接切换。",
    responsive:
      "容器变窄时整行换行，按钮不被压缩，点击区保持尺寸。无论总页数多少，始终只渲染五个页码。",
    performance:
      "只渲染五页窗口，页码计算与总页数无关，还做了一次布局测量来压缩按钮间距。数据量大时真正的成本在请求与列表渲染。",
    notesForAi:
      "use client 组件，page、pageCount、onPageChange 三项必填，页码从 1 开始。越界值会被钳制到合法范围。",
  },
  "mega-menu-morph": {
    whenNotToUse: [
      "只有三五个链接、不需要分组的场景用 dropdown-menu 更直接。",
      "移动端只需要一条纵向层级列表时，用 drawer 承载。",
      "同页内容的折叠阅读用 accordion，不要塞进页头菜单。",
    ],
    keyboard: [
      { keys: "left", action: "在顶层分区之间循环移动并切换展开项" },
      { keys: "right", action: "在顶层分区之间循环移动并切换展开项" },
      { keys: "down", action: "打开当前分区菜单并进入第一个链接" },
      { keys: "enter", action: "展开分区菜单或跳转普通链接" },
      { keys: "esc", action: "关闭菜单，焦点留在触发项上" },
    ],
    motion:
      "展开面板的宽度、位置与高度在同一个不越界的弹簧上形变，高亮块跟随指针滑动。reduced motion 下形变与位移一步到位。",
    responsive:
      "整行放不下时按实测宽度自动折叠为菜单按钮加手风琴面板，可用 collapseBelow 指定折叠阈值。390px 下通常直接进入折叠态。",
    performance:
      "折叠判定依赖 ResizeObserver 实测与一份隐藏的测量副本，分区与链接越多，布局测量越成为主要成本。",
    notesForAi:
      "use client 组件，items 必填且每项要有唯一 value。只有带 groups 或 feature 的项才展开面板，折叠态需保证窄屏仍可点开。",
  },
  "toc-progress": {
    whenNotToUse: [
      "只是表示加载或完成百分比时，用 progress。",
      "需要在页面层级导航中同时提示位置时，用 mega-menu-morph 或 breadcrumb。",
      "文章只有两三个小标题时不必占侧栏，直接省略该组件。",
    ],
    keyboard: [
      { keys: "tab", action: "在标题锚点之间依次移动" },
      { keys: "enter", action: "跳到聚焦的标题并把焦点交给目标" },
    ],
    motion:
      "阅读位置在平滑值上跟随滚动，当前标题状态切换带位移与模糊淡入，折线标记连续填充。reduced motion 下滚动与标记瞬时到位。",
    responsive:
      "折线与缩进随标题层级收窄，长标题在窄容器中单行省略。390px 下建议只保留标题文本，去掉额外两栏。",
    performance:
      "滚动回调里按帧更新平滑进度，并线性扫描标题位置数组，标题越多每帧遍历越长。items 只放真实标题即可。",
    notesForAi:
      "use client 组件，items 必填且 id 必须与正文标题锚点一致。默认读窗口滚动，滚动容器不是窗口时需显式传 scrollContainer。",
  },
  accordion: {
    whenNotToUse: [
      "需要同时展开多段内容对照阅读时，用 expandable-card。",
      "每段都是独立富媒体卡片、需要各自的操作区时，用 card 或 expandable-card。",
      "切换的是互斥视图而不是折叠长文时，用 tabs。",
    ],
    keyboard: [
      { keys: "up", action: "移动到上一个分区标题" },
      { keys: "down", action: "移动到下一个分区标题" },
      { keys: "home", action: "跳到第一个分区标题" },
      { keys: "end", action: "跳到最后一个分区标题" },
      { keys: "enter", action: "展开或收起当前分区" },
    ],
    motion:
      "分区高度沿不越界的弹簧展开，答案文字随之上移并淡出模糊；收起是展开的镜像。reduced motion 下高度与透明度一步到位。",
    responsive:
      "标题长文本可换行，面板宽度始终跟随容器，390px 下结构不变，只放宽行高与内边距。",
    performance:
      "同一时间只有当前分区的答案留在可访问树中，收起即移出。内容很重时用 defaultOpen 传 -1 让全部收起。",
    notesForAi:
      "use client 组件，items 必填，展开项由组件内部维护，只暴露 defaultOpen 索引。传 -1 表示全部收起，空答案的分区不可展开。",
  },
  "expandable-card": {
    whenNotToUse: [
      "只需要原地快速查看详情时用 card 的 details，不必让卡片长高。",
      "折叠的只是一段长文本时，用 expandable-text。",
      "细节需要全屏或侧滑展示时，用 dialog 或 drawer。",
    ],
    keyboard: [
      { keys: "enter", action: "展开或收起详细内容" },
      { keys: "space", action: "展开或收起详细内容" },
      { keys: "tab", action: "从标题按钮进入展开后的正文" },
    ],
    motion:
      "同一个弹簧同时形变宽度与高度，收起是展开的精确镜像，摘要逐词滚动切换。reduced motion 下形变与文字替换一步到位。",
    responsive:
      "width 与 expandedWidth 只是上限，容器更窄时自动收窄。390px 下卡片占满容器宽度，展开不再横向生长。",
    performance:
      "正文常驻并用 inert 屏蔽而不是卸载，展开不重建 DOM。正文含大量节点时，隐藏态仍占内存。",
    notesForAi:
      "use client 组件，title 与 children 必填。width、expandedWidth 单位为 px 且只是最大宽度，expandedWidth 缺省等于 width。",
  },
  "expandable-text": {
    whenNotToUse: [
      "正文包含媒体、表格或操作按钮时，用 expandable-card。",
      "关键信息不允许被截断时不要使用，直接展示全文。",
      "只需要一句短说明、不涉及折叠时，用 tooltip 或普通文本。",
    ],
    keyboard: [
      { keys: "enter", action: "展开全文或收起" },
      { keys: "space", action: "展开全文或收起" },
      { keys: "tab", action: "聚焦被裁剪内容中的链接时自动展开" },
    ],
    motion:
      "高度与底部渐隐遮罩由同一个进度值驱动，展开从容减速，收起更快。reduced motion 下高度直接跳变。",
    responsive:
      "按 lines 与真实行高测量是否溢出，宽度或字号变化后重新判定。390px 下同样的行数更容易触发折叠。",
    performance:
      "每个实例用 ResizeObserver 观测内容与探针，页面里实例很多时测量回调会累积，长列表要控制数量。",
    notesForAi:
      "use client 组件，children 必填。expanded 与 defaultExpanded 二选一，受控时需自己处理 onExpandedChange。",
  },
  "resizable-panels": {
    whenNotToUse: [
      "只是查看溢出内容、不需要调整比例时，用 scroll-area。",
      "移动优先的单栏布局不要依赖拖拽调宽，用 tabs 或 drawer。",
      "左右对照两张图片时，用 image-compare。",
    ],
    keyboard: [
      { keys: "left", action: "把分隔条向左移动一步" },
      { keys: "right", action: "把分隔条向右移动一步" },
      { keys: "home", action: "把当前面板推到最小尺寸" },
      { keys: "end", action: "把当前面板推到最大尺寸" },
      { keys: "enter", action: "收起或恢复可折叠面板" },
    ],
    motion:
      "拖动跟手，越过极限出现阻力与渐变，快速甩动可收起，收起后的恢复标签弹簧滑入。reduced motion 下尺寸与标签瞬时切换。",
    responsive:
      "组需要确定高度，窄屏下面板不重排，宽度低于 minSize 的内容改为裁剪淡出。390px 下建议减少面板数量。",
    performance:
      "拖动时面板尺寸以 motion value 逐帧更新，布局变化会触发 onLayoutChange。面板内的重量级内容仍要跟着尺寸反复重排。",
    notesForAi:
      "use client 组件，children 是 ResizablePanel 配置数组，每项必填 id、label、defaultSize。外层必须有确定高度，否则面板高度为 0。",
  },
  "scroll-area": {
    whenNotToUse: [
      "需要整页吸附或分页浏览时，用 carousel。",
      "需要可拖拽调整宽度的分栏时，用 resizable-panels。",
      "页面本身自然滚动即可，不必再套一层固定高容器。",
    ],
    keyboard: [
      { keys: "down", action: "把视口向下滚动一行" },
      { keys: "up", action: "把视口向上滚动一行" },
      { keys: "tab", action: "把焦点移入可滚动的视口并显示滚动条" },
    ],
    motion:
      "滚动条在滚动或悬停时淡入、静止后延迟淡出，边缘渐隐随剩余内容量连续变化。开启减少动效后滚动改为瞬时，隐藏过渡一并关闭。",
    responsive:
      "横向模式把纵向滚轮与拖动换算成横向滚动，触控沿用原生行为。390px 下常用于单行卡片列表或代码区。",
    performance:
      "滚动位置直接写 DOM 变量驱动边缘渐隐与滑块，不触发 React 重渲染。子节点增删靠 MutationObserver 重新观测尺寸。",
    notesForAi:
      "use client 组件，children 可选。传 label 会让视口成为具名且可聚焦的 region，高度限制用 maxHeight，不要在外层裁剪。",
  },
  card: {
    whenNotToUse: [
      "折叠起来只是一段说明文字时，用 expandable-card。",
      "只需要展示单个数值指标时，用 metric-card。",
      "表示列表为空或数据缺失时，用 empty-state。",
    ],
    motion:
      "悬停时卡片轻微上移、媒体缓慢缩放，快速查看从原位形变放大并在关闭时收回。reduced motion 下去掉位移与缩放，只保留淡入。",
    responsive:
      "窄屏下卡片占满容器宽度，媒体按比例收缩，长标题换行显示。390px 下页脚操作会自动换行，不挤压标题。",
    performance:
      "只有传入 details 时才挂载快速查看的 Dialog 逻辑。媒体建议给定尺寸，避免图片加载引起卡片高度抖动。",
    notesForAi:
      "use client 组件，title 必填。传入 details 才启用快速查看，open 与 defaultOpen 等属性与 Radix Dialog 一致。",
  },
  "spotlight-card": {
    whenNotToUse: [
      "静态内容、列表或大量重复卡片中，用普通 card，不要把聚光当作默认装饰。",
      "内容本身需要强对比插图或媒体焦点时，用 card 的 media 区域，而不是额外叠加高光。",
      "需要展示指标数值与变化趋势时，用 metric-card。",
    ],
    motion:
      "指针移动时柔和光斑跟随坐标，离开后淡出；只在非触控指针设备上启用。reduced motion 下移除透明度过渡，传 spotlight={false} 可完全关闭。",
    responsive:
      "卡片宽度跟随容器，内边距使用全局间距令牌；390px 窄屏下按单列铺满，光斑尺寸固定、不参与布局。",
    performance:
      "指针位置直接写入 CSS 变量，不触发 React 重渲染；光斑用模糊的单个伪元素实现，避免为每张卡片挂载额外的动画库。",
    notesForAi:
      "use client 组件且 forwardRef；tone 默认 accent，spotlight 默认 true。聚光层 aria-hidden，触摸设备不跟踪指针；组件没有业务回调，children 与其余 div 属性原样透传。",
  },
  "metric-card": {
    whenNotToUse: [
      "需要多条指标横向滚动或带趋势折线时，用 metric-ticker。",
      "只想要一个滚动变化的数字时，用 animated-counter。",
      "表达容量与配额占比时，用 usage-meter。",
    ],
    motion:
      "数值变化时数字逐位滚动，标签与说明逐词上浮，开启 morph 后卡片宽度用弹簧跟随新文本。reduced motion 下文字直接替换。",
    responsive:
      "标签与说明在窄容器中换行，数值保持完整不被截断。390px 下卡片按单列堆叠，不并排压缩。",
    performance:
      "只做文本与数字动画，开销很低。避免在高频刷新中不断传入新 value，数字滚动会被反复重启。",
    notesForAi:
      "use client 组件，label、value、context 必填。change 以 + 或 - 开头决定正负配色，组件不做数值解析。",
  },
  "empty-state": {
    whenNotToUse: [
      "首次加载、内容即将出现时，用 skeleton 而不是空态。",
      "操作失败需要说明原因与处理方式时，用 alert。",
      "引导用户完成多步准备动作时，用 onboarding-checklist。",
    ],
    motion:
      "内容替换时旧文案淡出、新文案升起，容器高度用弹簧跟随新内容。reduced motion 下高度直接跳变，图标动画关闭。",
    responsive:
      "图标、标题与说明居中单列堆叠，动作按钮随容器收窄换行。390px 下不出现横向溢出。",
    performance:
      "纯静态渲染，成本可忽略。不要在其中放重量级图表占位，空态应当快速出现。",
    notesForAi:
      "use client 组件，title 与 description 必填。action 只放一个主要引导动作，图标缺省为文件夹。",
  },
  "metric-ticker": {
    whenNotToUse: [
      "指标只有一两条、也不需要带趋势的迷你图时，用 card 或 metric-card。",
      "只需要一个滚动数字时，用 animated-counter。",
      "指标需要逐项对照、排序与筛选时，用 sortable-data-table。",
    ],
    keyboard: [
      { keys: "left", action: "把焦点移到上一个指标并切换选中，首项回绕" },
      { keys: "right", action: "把焦点移到下一个指标并切换选中，末项回绕" },
      { keys: "home", action: "跳到第一个指标" },
      { keys: "end", action: "跳到最后一个指标" },
      { keys: "esc", action: "关闭已打开的详情面板" },
    ],
    motion:
      "放不下时进入缓慢跑马灯，悬停、聚焦或打开面板即暂停。reduced motion 下改为可滚动的吸附列表，不会自动移动。",
    responsive:
      "按实测宽度在自适应、跑马灯与滚动三种模式间切换，溢出时横向滚动。390px 下通常进入跑马灯，减少动效时退化为滚动列表。",
    performance:
      "跑马灯每帧推进偏移并复制一份内容做无缝衔接，指标很多时复制与逐帧回调是主要成本，别在里面放重型图表。",
    notesForAi:
      "use client 组件，metrics 必填，id 要稳定用于跨更新的数字匹配。locale 缺省固定为 en-US，是为了服务端与客户端渲染一致。",
  },
  "sortable-data-table": {
    whenNotToUse: [
      "行存在层级或需要展开子行时，用 tree-table。",
      "行数多到需要翻页时才考虑分页，配 pagination 而不是一次渲染。",
      "需要手动调整行序而非按列排序时，用 reorderable-list。",
    ],
    keyboard: [
      { keys: "left", action: "在表头排序按钮之间移动" },
      { keys: "right", action: "在表头排序按钮之间移动" },
      { keys: "down", action: "从全选框进入第一行，或在行间向下移动" },
      { keys: "up", action: "在行间向上移动，首行回到全选框" },
      { keys: "esc", action: "清空当前选择" },
    ],
    motion:
      "排序与筛选后行进位用共享 layout 弹簧移动，表头箭头翻转与选择计数同步滚动。reduced motion 下位置与箭头即时切换。",
    responsive:
      "容器窄于 620px 时每行折成两行：首列与数字在前，其余明细落到下一行，表头收成可横向滚动的排序带。全选框固定在左侧。",
    performance:
      "排序与选择都在渲染期按 rows 计算，行数上千时排序、测量与渲染会明显变慢，应先分页再交给表格。",
    notesForAi:
      "use client 组件，rows、columns、rowKey 必填，rowKey 决定排序动画与选择集合。列必须有唯一 key，numeric 缺省时按值类型自动推断。",
  },
  "tree-table": {
    whenNotToUse: [
      "只有层级浏览、没有列数据的场景，用 tree-view。",
      "平铺数据只需要排序与多选时，用 sortable-data-table。",
      "需要在同级之间拖拽调序时，用 reorderable-list。",
    ],
    keyboard: [
      { keys: "down", action: "移动到下一行" },
      { keys: "right", action: "展开当前行，或进入第一个子行" },
      { keys: "left", action: "收起当前行，或回到父行" },
      { keys: "space", action: "勾选或取消当前行，需开启 selectable" },
      { keys: "enter", action: "切换展开状态或激活叶子行" },
    ],
    motion:
      "展开时子行按序用高度弹簧进入，缩进引导线随层级延展，排序箭头同时旋转。reduced motion 下行高与箭头即时完成。",
    responsive:
      "列可用 hideBelow 在窄表格中隐藏，表体在 maxHeight 内滚动。390px 下只保留树列与一列数值最稳。",
    performance:
      "子行可按需通过 loadChildren 懒加载，但展开后所有可见行一次性渲染。行数多时限制 maxHeight 或先折叠。",
    notesForAi:
      "use client 组件，rows 与 columns 必填，每行要有唯一 id。排序只作用于同级兄弟，不会改变层级与父节点。",
  },
  "tree-view": {
    whenNotToUse: [
      "需要列数据、排序或批量勾选时，用 tree-table。",
      "只是同级条目要调整顺序时，用 reorderable-list。",
      "折叠的只是一段说明文字时，用 accordion 或 expandable-text。",
    ],
    keyboard: [
      { keys: "down", action: "移动到下一个可见节点" },
      { keys: "up", action: "移动到上一个可见节点" },
      { keys: "right", action: "展开分支，或进入第一个子节点" },
      { keys: "left", action: "收起分支，或回到父节点" },
      { keys: "enter", action: "选中节点并切换分支展开" },
    ],
    motion:
      "选中底色用共享 layout 弹簧在节点间滑动，展开的子项依次淡入并描出引导线，文件夹图标开合换形。reduced motion 下全部即时完成。",
    responsive:
      "缩进随层级累计，长标签在窄容器中单行省略。390px 下层级过深会明显压缩文本宽度，建议默认只展开两层。",
    performance:
      "整棵树一次渲染当前可见节点，展开时才挂载子项。节点极多时应默认折叠，避免展开成几百行的长列表。",
    notesForAi:
      "use client 组件，nodes 必填且 id 唯一。受控时传 expandedIds 必须同时处理 onExpandedChange，aria-label 缺省是英文 File tree。",
  },
  "reorderable-list": {
    whenNotToUse: [
      "需要按列排序、筛选或批量选择时，用 sortable-data-table。",
      "卡片式浏览与滑动决策的场景，用 card-stack。",
      "条目存在层级嵌套时，用 tree-view 承载结构。",
    ],
    keyboard: [
      { keys: "up", action: "把当前聚焦条目上移一位" },
      { keys: "down", action: "把当前聚焦条目下移一位" },
      { keys: "tab", action: "在各项的拖动手柄之间移动" },
    ],
    motion:
      "拖动时条目抬起并微放大，落位沿短弹簧归槽，序号滚动切换。reduced motion 下不缩放、不回弹，直接落到目标槽位。",
    responsive:
      "触屏以指针拖拽为主，键盘方向键仍可用。390px 下副标题单行省略，手柄保持足够可点面积。",
    performance:
      "只在拖动期间计算位移，静止时接近普通列表。条目很多时每个 item 仍在参与布局动画，长列表应谨慎。",
    notesForAi:
      "use client 组件，items 与 onReorder 必填，顺序由外部数组决定。重排后必须把新数组写回自身状态，否则界面不更新。",
  },
  "filter-toolbar": {
    whenNotToUse: [
      "只是展示已选标签并允许删除时，用 chip-group。",
      "多值输入与自由录入场景，用 multi-select 或 tag-input。",
      "筛选结果本身仍需要表格呈现时，用 sortable-data-table 承接。",
    ],
    keyboard: [
      { keys: "down", action: "在字段菜单中向下移动" },
      { keys: "up", action: "在字段菜单中向上移动" },
      { keys: "right", action: "进入当前字段的取值列表" },
      { keys: "left", action: "从取值列表返回字段列表" },
      { keys: "esc", action: "关闭面板，焦点回到触发按钮" },
    ],
    motion:
      "打开时面板宽高在同一个弹簧上形变，高亮条跟随选项滑动，chip 增删带位移与高度过渡。reduced motion 下形变与位移即时到位。",
    responsive:
      "chip 自动换行，工具条在 520px 以下改为纵向排列，动作区右对齐。390px 下筛选面板靠近整宽展开。",
    performance:
      "面板内容按字段分组一次性渲染，字段与取值都很多时列表本身是成本。每次增删只重建 chip 行，不重建整条工具条。",
    notesForAi:
      "use client 组件，filters 必填并用 id 作为移除键。未提供 onClearAll 时 Clear all 仍会渲染，但不会真的清空。",
  },
  "code-block": {
    whenNotToUse: [
      "只是让用户复制一段短文本时，用 copy-button。",
      "结构化数据需要折叠、搜索与路径复制时，用 json-viewer。",
      "需要用户编辑源码时，用 textarea，而不是只读展示块。",
    ],
    keyboard: [
      { keys: "tab", action: "进入源码滚动区，再移到展开与复制按钮" },
      { keys: "enter", action: "展开或收起超出 maxLines 的其余行" },
      { keys: "space", action: "展开或收起超出 maxLines 的其余行" },
    ],
    motion:
      "超出 maxLines 时高度用弹簧展开，换行与文件名词条上浮切换，箭头同时旋转。reduced motion 下高度与文字切换即时完成。",
    responsive:
      "源码区保持单行不换行并横向滚动，420px 以下收窄内边距与字号，头部按钮只留图标。",
    performance:
      "轻量正则高亮在渲染时一次性生成节点，超长文件会明显变慢。优先用 maxLines 折叠，或先截取再传入 code。",
    notesForAi:
      "use client 组件，code 必填。language 只影响标签与高亮，maxLines 才启用折叠；源码区本身是一个 Tab 停点。",
  },
  "json-viewer": {
    whenNotToUse: [
      "只是展示一段无需折叠与搜索的 JSON 文本时，用 code-block。",
      "数据是业务树形对象而非 JSON 结构时，用 tree-view 或 tree-table。",
      "需要编辑数据而不仅是查看时，用 textarea 或表单控件。",
    ],
    keyboard: [
      { keys: "up", action: "移动到上一行" },
      { keys: "down", action: "移动到下一行" },
      { keys: "right", action: "展开当前分支，或进入第一个子项" },
      { keys: "left", action: "收起当前分支，或回到父级" },
      { keys: "enter", action: "切换分支展开，或加载该分支的更多行" },
    ],
    motion:
      "展开分支时行高用弹簧展开，卡片内高亮块滑动跟随，搜索命中会滚动到位。reduced motion 或行数超过 400 时过渡直接关闭。",
    responsive:
      "420px 以下收窄内边距与行距，长键名与长值单行省略并保留横向滚动。缩进随层级累计，深层嵌套会挤占文本宽度。",
    performance:
      "每次渲染展开的可见行，大分支按 pageSize 分段加载，超过 400 行关闭过渡。超大对象应提前裁剪，不要整体塞入。",
    notesForAi:
      "use client 组件，data 接任意 unknown 值。defaultExpandDepth 缺省为 1，传 defaultExpanded 会覆盖它；搜索与复制依赖浏览器 API。",
  },
};
