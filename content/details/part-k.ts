import type { ComponentDetail } from "./types";

/** 动效背景 / 媒体 / 反馈 / 安装引导 */
export const detailsK: Record<string, ComponentDetail> = {
  "dot-grid": {
    whenNotToUse: [
      "密集阅读、表格或表单背后不要放，运动的点会与内容抢注意力。",
      "完全不需要交互时，用静态 CSS 点阵即可。",
      "同一屏不要叠加多个动态点阵背景，一个就足够。",
    ],
    motion:
      "每个点独立阻尼弹簧追随透镜与涟漪目标；透镜在半径三分之一处最强并向外衰减，点击涟漪以约 620px/s 扩散并在 1.5 秒内消失。指针离开且所有点静止后停止动画循环，reduced motion 只保留颜色变化。",
    responsive:
      "画布随容器重建并重新居中；触摸时只在手指按下期间显示透镜，轻点仍会产生涟漪。DPR 上限 2，窄屏不会因点数过多而拖慢。",
    performance:
      "点状态存放在 TypedArray 中，静止点合并为一次路径填充；循环在离屏、后台标签页或完全静止时暂停。大区域请提高 gap，22 到 32 适合全宽首屏。",
    notesForAi:
      "Canvas 是 aria-hidden 的装饰层，children 覆盖在其上并保持交互。通过 color 与 activeColor 传入任意 CSS 颜色（包括 var()）；不要让它拦截子节点的点击。",
  },
  "dot-matrix-loader": {
    whenNotToUse: [
      "按钮内或 16 到 24px 的极小位置使用更紧凑的转圈或 morph loader。",
      "步骤名称与耗时更重要时用带文字的 status loader。",
      "整页级别的进度用 progress，不要用局部点阵。",
    ],
    keyboard: [
      { keys: "tab", action: "加载器本身不进入焦点顺序，只由周围控件承担键盘操作" },
    ],
    motion:
      "单一 requestAnimationFrame 直接写 SVG 点的半径与透明度；图案、进度与结果之间用弹簧平滑交接，成功沿笔画逐点绘制勾，失败绘制叉并短暂阻尼抖动。循环在离屏与后台标签页暂停，reduced motion 冻结图案并让整组缓慢呼吸。",
    responsive:
      "固定正方形尺寸，不随状态改变大小，周边布局不会跳动；5×5 点阵在 24px 以上仍可辨认。",
    performance:
      "25 个 SVG circle 只在数值变化时写入；结果稳定后停止循环。成组展示时把除一个以外的实例设为 decorative，避免读屏器重复播报。",
    notesForAi:
      "进度未知时保持 progress 为 undefined；一旦有进度立即传入，不要等完成。成功或失败时设置 state，即使进度没有到 1。变体与进度顺序必须一致，变更 variant 会从当前点状态继续。",
  },
  "feedback-morph": {
    whenNotToUse: [
      "需要联系方式、附件或必填字段时用 dialog 中的完整表单。",
      "只需要一个星级评分时用 rating。",
      "需要任意锚定内容时用 popover，不要伪装成反馈入口。",
    ],
    keyboard: [
      { keys: "left", action: "选择上一个情绪" },
      { keys: "right", action: "选择下一个情绪" },
      { keys: "home", action: "选择第一个情绪" },
      { keys: "end", action: "选择最后一个情绪" },
      { keys: "mod+enter", action: "发送当前反馈" },
      { keys: "esc", action: "收起面板并保留草稿" },
    ],
    motion:
      "外层只保留一个表面，通过布局弹簧在 pill、面板与感谢 pill 之间改变尺寸与圆角；内容在边缘移动后淡入，情绪高亮在选项之间滑动。reduced motion 下尺寸与高亮即时切换，只保留必要的透明度变化。",
    responsive:
      "面板宽度为 min(22rem, 100vw - 2rem)，在 390px 屏幕上仍留出边距；情绪按钮保持 44px 命中区，靠近视口边缘时用 side 与 align 调整方向。",
    performance:
      "面板只在打开时挂载，关闭后不保留工作；布局动画只改变一个容器。onSubmit 返回的 Promise 被等待，发送期间会阻止重复提交。",
    notesForAi:
      "onSubmit 返回 Promise 时务必返回真实的 fetch 结果；拒绝会保留面板与草稿并显示错误。moods 至少提供三项，prompt 会替换对应情绪的输入提示。",
  },
  "folder-stack": {
    whenNotToUse: [
      "文件管理器或需要扫描大量文件的列表，用表格或网格。",
      "超过约七张图片时手牌会拥挤，改用无限情绪板。",
      "没有缩略图的非图片文件不适合这个视觉隐喻。",
    ],
    keyboard: [
      { keys: "enter", action: "打开或关闭文件夹" },
      { keys: "space", action: "打开或关闭文件夹" },
      { keys: "left", action: "聚焦上一张照片" },
      { keys: "right", action: "聚焦下一张照片" },
      { keys: "home", action: "聚焦第一张照片" },
      { keys: "end", action: "聚焦最后一张照片" },
      { keys: "esc", action: "先关闭预览，再关闭文件夹" },
    ],
    motion:
      "正面 flap 以略带弹性的弹簧向下翻开，照片从中间向外以 35ms 差速展开；悬停或聚焦时单张抬起并推开邻居，预览从原位飞向中心并在关闭时反向返回。reduced motion 直接切换姿势，只保留遮罩淡入。",
    responsive:
      "舞台固定高度，扇形半径、卡片尺寸与文件夹宽度随容器宽度缩放；320px 下仍能容纳五张卡片。触摸设备只用点击开合，不会因悬停误触。",
    performance:
      "所有卡片只动 transform，图片异步解码；一个 ResizeObserver 负责舞台测量，预览关闭后焦点回到对应文件。",
    notesForAi:
      "items 的 title 用于文件按钮名称与预览标题，建议给每张图片短标题。组件占满父容器宽度，使用 --folder-stack-height 调整舞台高度，不要把它塞进过窄的卡片。",
  },
  "gooey-menu": {
    whenNotToUse: [
      "超过五个动作或动作需要说明时用 dropdown-menu。",
      "只有一个主操作时直接用普通按钮。",
      "需要按住拖拽选择的径向菜单用 orbit-menu。",
    ],
    keyboard: [
      { keys: "enter", action: "打开菜单并把焦点放到第一个动作" },
      { keys: "space", action: "打开或关闭菜单" },
      { keys: "up", action: "在动作之间向前移动" },
      { keys: "down", action: "在动作之间向后移动" },
      { keys: "home", action: "聚焦第一个动作" },
      { keys: "end", action: "聚焦最后一个动作" },
      { keys: "esc", action: "关闭菜单并把焦点还给触发器" },
    ],
    motion:
      "所有气泡由一个 SVG 模糊加对比度滤镜合并，打开时按 40ms 差速弹出，关闭时反向合并回按钮；触发器图标弹簧旋转 45 度。reduced motion 去掉滤镜与位移，动作原位淡入淡出。",
    responsive:
      "根节点只占触发器大小，气泡和标签溢出显示；默认 56px 触发器在触摸屏上有足够命中区，横向菜单请给标签上方留出空间。",
    performance:
      "滤镜只在气泡运动时重绘，静止后保持静态；气泡使用 transform，不触发布局。菜单项较多时避免在同一屏放多个实例。",
    notesForAi:
      "用 position: fixed 或 absolute 把根节点放到角落，不要给父容器 overflow: clip。第一个动作离按钮最近，把最常用的放在前面；颜色通过 --goo-color 与 --goo-ink 覆盖。",
  },
  "holo-card": {
    whenNotToUse: [
      "普通内容或大量列表项用 card，不要用高强度的全息效果。",
      "需要认真阅读的大段文字不适合放在会移动的箔层下。",
      "同一屏不要放多张全息卡，视觉噪声会互相抵消。",
    ],
    keyboard: [
      { keys: "tab", action: "有背面时聚焦卡片" },
      { keys: "enter", action: "翻到另一面" },
      { keys: "space", action: "翻到另一面" },
    ],
    motion:
      "倾斜跟随指针的轻欠阻尼弹簧，光位用更软的弹簧滞后；翻面额外旋转半圈并带少量回弹，箔层在中途扫过。reduced motion 去掉倾斜与旋转，改为两面交叉淡入；reduced transparency 移除箔层与闪粉。",
    responsive:
      "宽度默认限制在 300px，保持 5:7 比例，在 320px 屏幕上仍可完整显示；触摸设备可跟随陀螺仪或手指拖动倾斜，首次点击会请求 iOS 权限。",
    performance:
      "倾斜与光位通过 MotionValue 写入 transform 与 CSS 变量，不触发 React 重渲染；箔、闪粉与眩光是每面三个混合层，不要在一屏渲染很多张。",
    notesForAi:
      "front/back 自行铺满整张卡片，组件只负责裁切与叠层。没有 back 时是纯倾斜卡片，不进入 Tab 顺序；有 back 时才是 role=button。不要依赖 label 之外的隐藏副本来传达信息。",
  },
  "image-trail": {
    whenNotToUse: [
      "需要逐张查看照片时用 cover-flow 或普通网格。",
      "下方是长文本且阅读优先时不要使用跟手尾迹。",
      "移动端页面滚动比效果更重要时把 disabled 打开。",
    ],
    motion:
      "只有指针累计移动超过 spacing 且距上次生成至少 40ms 才生成一张照片；照片从 60% 缩放进入、按水平速度倾斜、沿指针方向漂移并缩小淡出。reduced motion 使用更宽间距与原位交叉淡入。",
    responsive:
      "任意尺寸可用；手机触摸拖动会绘制尾迹，disabled 时把 touch-action 交回页面。传入约 384px 宽的图片即可，组件从不超过 size 显示。",
    performance:
      "固定 DOM 池复用照片节点，长尾迹不会增长 DOM；图片在挂载时预加载，动画在合成层通过 WAAPI 完成。",
    notesForAi:
      "root 必须由外部给高度。照片是装饰且 aria-hidden，真正要读的内容放 children。触摸区域会接管手势，除非 disabled；不要在可滚动页面的整段正文上启用。",
  },
  "infinite-moodboard": {
    whenNotToUse: [
      "有明确顺序或计数的图库用 carousel 或 product-gallery。",
      "滚轮必须用于页面滚动时不要用无限画板。",
      "只有少量图片且不需要探索时用普通网格。",
    ],
    keyboard: [
      { keys: "tab", action: "在可见照片之间移动；离屏照片会滑入视野" },
      { keys: "left", action: "画板向右移动一格" },
      { keys: "right", action: "画板向左移动一格" },
      { keys: "up", action: "画板向下移动一格" },
      { keys: "down", action: "画板向上移动一格" },
      { keys: "enter", action: "打开当前照片" },
      { keys: "space", action: "打开当前照片" },
      { keys: "esc", action: "关闭照片并回到原 tile" },
    ],
    motion:
      "拖拽 1:1 跟随，松手把最后 90ms 的速度交给指数衰减；每张照片按深度轻微滞后，打开时从屏幕上的精确矩形放大到中心，关闭时飞回当前 tile。reduced motion 去掉惯性与深度拖尾，打开照片改为交叉淡入。",
    responsive:
      "单元格尺寸随画框宽度变化，手机每行约两到三张；触摸画板自己接管拖拽，轻点打开照片。图片保持原始宽高比，长图不会被硬裁。",
    performance:
      "只挂载可视范围约 20 到 35 个 tile，React 只在范围变化时重渲染，每帧直接写 transform。图片解码后再淡入，画板静止后循环停止。",
    notesForAi:
      "photos 必须带原始 width/height，tile 才能保持真实比例并让打开动画只做缩放。画板会拦截滚轮，给一个清晰的边框或圆角让用户知道拖动范围；大量照片时只重复数组即可。",
  },
  "ink-fluid": {
    whenNotToUse: [
      "表格、表单或密集数据背后不要用动态流体。",
      "同一屏不要放多个实例，每个实例都运行自己的模拟。",
      "WebGL2 不可用时应接受纯背景回退，不要把它当作唯一视觉信息。",
    ],
    motion:
      "基于 WebGL2 的实时流体模拟：速度场、涡量与压力迭代驱动墨水平流与扩散，指针移动注入墨色与动量，无人操作 1.2 秒后自动缓慢搅动；WebGL2 不可用时退化为柔和背景。reduced motion 只渲染一张静止帧，离屏与后台标签页暂停。",
    responsive:
      "模拟随元素尺寸在 120ms 防抖后重建；触摸时手指按下才搅动，touch-action: pan-y 保留纵向滚动。画布 DPR 上限 1.5。",
    performance:
      "low / medium / high 分别使用 96 / 128 / 192 的模拟网格与 256 / 512 / 768 的墨水纹理，DPR 上限 1.5；WebGL2 不可用时自动退化为背景，离屏或后台标签页停止绘制。",
    notesForAi:
      "给 root 设置尺寸、背景色与圆角，墨迹绘制在透明像素上。通过 --ink-color 与 --ink-accent 覆盖墨色；children 保持 pointer-events: none，按钮等交互元素自行恢复 pointer-events: auto。不要把它当作背景动图使用，循环只在可见时运行。",
  },
  "install-snippet": {
    whenNotToUse: [
      "只有一个代码片段时用 code-block。",
      "需要真实请求 API 的交互式控制台用 api-playground。",
      "安装流程分支很多时写完整文档，而不是把所有内容塞进一张卡。",
    ],
    keyboard: [
      { keys: "tab", action: "在框架标签、包管理器、复制按钮与 Generate key 之间移动" },
      { keys: "left", action: "在 tablist 中切换到上一个标签" },
      { keys: "right", action: "在 tablist 中切换到下一个标签" },
      { keys: "home", action: "跳到第一个标签" },
      { keys: "end", action: "跳到最后一个标签" },
      { keys: "enter", action: "复制代码或生成 key" },
      { keys: "space", action: "复制代码或生成 key" },
    ],
    motion:
      "框架与包管理器高亮即时切换，代码块在保留高度的容器中交叉淡入；新 key 按字符宽度擦入占位符，生成过程中按钮显示转圈。reduced motion 下所有切换即时完成，去掉擦入与位移动画。",
    responsive:
      "卡片填满容器到 640px；460px 以下收紧内边距并只显示包管理器图标，380px 以下隐藏框架图标与版本标签，代码块内部横向滚动，不产生页面横向滚动。",
    performance:
      "高亮使用小型正则 tokenizer，不引入新依赖；代码块按最长片段预留最小高度，切换框架不会让卡跳动。生成 key 时 AbortController 在卸载或重新请求时取消。",
    notesForAi:
      "generateKey 返回 Promise<string>；省略时会模拟生成并在步骤里说明。已有 key 时传 apiKey 并隐藏生成按钮。代码里用 {{key}} 作为替换点，不要把真实密钥写进示例。",
  },
};
