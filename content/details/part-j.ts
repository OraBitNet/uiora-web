import type { ComponentDetail } from "./types";

/** 营销与表单类区块：页脚、数据条、套餐对比、Logo 走马灯、CTA、FAQ、联系与对比表格 */
export const detailsJ: Record<string, ComponentDetail> = {
  "site-footer": {
    whenNotToUse: [
      "应用内部持续可见的底栏用应用外壳布局，不要在每页重复完整页脚。",
      "只需要一条简洁版权行时用 minimal 变体，不必铺开分栏与订阅。",
      "订阅表单依赖真实后端时，避免放在没有 onSubmit 处理的静态页。",
    ],
    keyboard: [
      { keys: "tab", action: "在品牌、各分栏链接、法务与社交链接、订阅输入与按钮之间移动" },
      { keys: "enter", action: "打开聚焦的链接或提交订阅表单" },
    ],
    motion:
      "logo 变体的巨大品牌标记在滚动进入视口时从下方上浮并淡入一次；分栏与行布局切换时外框高度用弹簧过渡，新布局在原地淡入。reduced motion 下取消上浮与高度弹簧，只保留即时切换。",
    responsive:
      "分栏在窄容器下由多列折为单列，订阅表单与按钮换行堆叠；minimal 变体的两行在窄屏纵向排列。长标签单行省略，状态与社交收拢到同一行右侧。",
    notesForAi:
      "三种布局：columns 带订阅与分栏、minimal 单行、logo 以超大品牌标记收尾。newsletter 传 null 隐藏订阅、status 传 null 隐藏状态。onSubscribe 收到校验通过的邮箱，拒绝 Promise 显示错误。",
  },
  "stats-band": {
    whenNotToUse: [
      "需要上下文的单个 KPI 用 metric-card，数据条更适合三到四个并列指标。",
      "只用一个大数字强调时用 animated-counter，不必套整条 band。",
      "数据实时高频变化时不建议用一次性滚入动画。",
    ],
    motion:
      "每个数字在第一次进入视口时按 duration 滚动到位，单位以小后缀形式停在数字旁；趋势、可用率、分布与地图在数字落地后绘制一次，之后断开观察。reduced motion 下直接显示终值且不做绘制。",
    responsive:
      "三到四个指标在宽容器并排，在窄容器折为单列或两列；divided 变体的上下细线与分隔随列数重排。长标签与说明会换行而不裁切数字。",
    notesForAi:
      "layout 为 plain 或 divided；stats 为数组，数字是最终值、由组件滚动呈现，notation 可选 compact。locale 固定以保证服务端与客户端首屏一致。",
  },
  "plan-comparison": {
    whenNotToUse: [
      "需要并排比较三列以上产品或竞品时用 comparison-table。",
      "只需要一个月/年切换按钮、没有整张对比表时用 billing-toggle。",
      "仅有单个套餐的简单价格展示不必用完整对比矩阵。",
    ],
    keyboard: [
      { keys: "left", action: "在计费周期分段控件上切到上一个月/年选项" },
      { keys: "right", action: "在计费周期分段控件上切到下一个月/年选项" },
      { keys: "space", action: "切换「仅看差异」开关" },
      { keys: "enter", action: "选择套餐或展开/收起全部特性" },
    ],
    motion:
      "价格数字在切换计费周期时滚到新值；特性行展开与收起用高度弹簧加淡入淡出；选中套餐时高亮底色过渡，底部指示条在列间平滑移动。reduced motion 下取消数字滚动与移动，只保留即时状态。",
    responsive:
      "宽容器保持三列（特性 + 两个套餐）；变窄后特性名独占一行、两个套餐值对齐在下方两列，xs 断点进一步收紧内边距与字号。页面无需横向滚动。",
    notesForAi:
      "双套餐对比，内置样例特性与价格。计费周期、仅看差异与选中套餐都在组件内部管理。价格以每席位每月显示，切换周期时数字动画更新。",
  },
  "logo-marquee": {
    whenNotToUse: [
      "需要展示带数值的成果时用 stats-band，而不是 Logo 走马灯。",
      "只有少量静态合作方且希望读者逐一阅读时，用普通网格而非滚动。",
      "品牌标记需要品牌色而非单色时，用图片资源另行处理。",
    ],
    keyboard: [
      { keys: "tab", action: "聚焦到播放/暂停按钮" },
      { keys: "enter", action: "切换走马灯的播放与暂停" },
      { keys: "space", action: "切换走马灯的播放与暂停" },
    ],
    motion:
      "一组品牌标记无缝循环滚动；指针悬停时暂停，移开继续；播放/暂停按钮手动切换。reduced motion 下默认停止滚动，只保留静态排布。",
    responsive:
      "走马灯按容器宽度铺满，超出部分隐藏并在内部循环；品牌标记尺寸固定，数量多时仍保持均匀间距，不引起横向页面滚动。",
    notesForAi:
      "brands 的 paths 是 0 0 24 24 视框内的单色 SVG 路径，以当前文字颜色绘制；tone 选 mono 统一为次要文字色。品牌名为可读文本，标记本身是装饰。",
  },
  "cta-section": {
    whenNotToUse: [
      "页面中部的小入口不需要整段收尾，用内联按钮即可。",
      "还需要先回答疑问时，把 faq-section 放在 cta-section 之前。",
      "横幅变体只适合一条随时可关闭的公告，不要承载主要转化流程。",
    ],
    keyboard: [
      { keys: "tab", action: "在主行动、次行动与横幅关闭按钮之间移动" },
      { keys: "enter", action: "触发聚焦的行动或关闭横幅" },
    ],
    motion:
      "split 变体的安装步骤卡在滚动进入视口时逐步打勾，进度条随之推进；横幅关闭后淡出并可从还原入口恢复。reduced motion 下步骤直接呈现完成态、横幅即时移除。",
    responsive:
      "centered 变体在窄屏收紧内边距并纵向堆叠行动按钮；split 变体由两列折为单列，视觉卡移到文案下方；banner 变体的文案与按钮换行、关闭按钮保持可点。",
    notesForAi:
      "variant 为 centered、split 或 banner。行动对象传 href 渲染为链接、传 onClick 渲染为按钮、都不传则原地确认以适配演示。secondaryAction 传 null 隐藏；faces 传空数组隐藏头像。",
  },
  "faq-section": {
    whenNotToUse: [
      "通用可折叠列表用 accordion，FAQ 区块更适合问答语义与分类。",
      "读者仍需要联系真人时，在底部用 contact-section 承接。",
      "只有一两条说明时不必用带搜索与分类的完整区块。",
    ],
    keyboard: [
      { keys: "enter", action: "展开或收起聚焦的问题" },
      { keys: "space", action: "展开或收起聚焦的问题" },
      { keys: "left", action: "在分类栏中切换到上一个分类" },
      { keys: "right", action: "在分类栏中切换到下一个分类" },
    ],
    motion:
      "答案面板用高度弹簧展开并淡入内容；分类切换时高亮底色在按钮间平滑移动；搜索过滤时列表项原地增删。reduced motion 下取消高度与位移动画，保留即时展开与筛选。",
    responsive:
      "accordion 变体保持单列居中；columns 变体在窄屏把分类栏折到顶部横向滚动；search 变体的搜索框与结果纵向堆叠。答案在任何宽度都整段可读。",
    notesForAi:
      "variant 为 accordion、columns 或 search。items 的 answer 同时用于搜索匹配。受控用法传 value/onValueChange、category/onCategoryChange 或 query/onQueryChange。contact 传 null 隐藏联系入口。",
  },
  "contact-section": {
    whenNotToUse: [
      "只需要自助回答时用 faq-section，不必放可提交的表单。",
      "页面结尾的通用转化用 cta-section，而不是完整联系区。",
      "表单字段应保持精简；需要多步采集时改用 multi-step-form。",
    ],
    keyboard: [
      { keys: "left", action: "在主题选项间向前移动选择" },
      { keys: "right", action: "在主题选项间向后移动选择" },
      { keys: "up", action: "在渠道 tablist 中切换到上一个渠道" },
      { keys: "down", action: "在渠道 tablist 中切换到下一个渠道" },
      { keys: "enter", action: "提交表单或触发渠道内的操作" },
    ],
    motion:
      "表单在提交成功后由卡片高度弹簧过渡变形成确认态，离开与进入的面沿纵向滑动并穿过轻微模糊；渠道切换时详情面板变形到新内容的高度。reduced motion 下改为纯淡入并取消高度弹簧。",
    responsive:
      "form 变体在宽容器左文右表单，820px 以下折为单列；channels 变体在窄屏把渠道列表变为顶部横向滚动，只保留标题；行内两列字段在 520px 以下堆叠。",
    notesForAi:
      "variant 为 form、channels 或 offices。onSubmit 收到校验通过的 ContactMessage，拒绝 Promise 保留表单并显示错误。channels 可受控；offices 的开放状态依据浏览器时区，仅作展示。",
  },
  "comparison-table": {
    whenNotToUse: [
      "只需比较两个带价格的套餐时用 plan-comparison 更聚焦。",
      "记录需要排序、分页与筛选时用 data-table。",
      "属性只有一两行时用简单的功能列表即可。",
    ],
    keyboard: [
      { keys: "space", action: "切换「仅看差异」开关" },
      { keys: "enter", action: "选择对比列或触发自己的列中的行动按钮" },
      { keys: "tab", action: "在对比列选择、表格滚动区与行动按钮之间移动" },
    ],
    motion:
      "自己的列高亮与对比列选择用底色过渡；仅看差异时不相符的行高度弹簧收起并在结束时移除；窄屏堆叠时列切换交叉淡入。reduced motion 下取消高度与位移动画，只保留即时状态。",
    responsive:
      "宽容器显示全部列并让表头在滚动时吸顶；低于 stackBelow（默认 640px）折为两列对比，自己的列始终保留，其余通过选择器切换。横向滚动限制在表格内部，不影响页面。",
    notesForAi:
      "columns 与 sections 提供列与分组行；单元格值可为 true、false、partial 或文本。highlight 标记自己的列（含行动的列）。maxHeight 限制高度并在内部滚动，stickyTop 适配固定页头。",
  },
};
