import type { ComponentDetail } from "./types";

/** 设置区块：账户设置、工作区设置、安全、账单、取消、用量、引导与通知 */
export const detailsH: Record<string, ComponentDetail> = {
  "settings-page": {
    whenNotToUse: [
      "需要双因素、修改密码与活跃会话时用 security-settings，不要把这些表单塞进通用设置页。",
      "需要套餐选择、发票与支付方式时用 billing-overview，设置页只保留入口。",
      "邀请成员与权限管理用 share-access 或独立页面，不要复用账户资料表单。",
    ],
    keyboard: [
      { keys: "up", action: "在左侧分区导航中移到上一个分区" },
      { keys: "down", action: "在左侧分区导航中移到下一个分区" },
      { keys: "home", action: "跳到第一个分区" },
      { keys: "end", action: "跳到最后一个分区" },
      { keys: "mod+s", action: "保存当前未提交的修改" },
      { keys: "tab", action: "在字段、开关与底部保存栏之间移动" },
    ],
    motion:
      "分区指示条在导航项之间滑动，保存栏在第一次修改时从底部变形展开，变更数量用滚动数字更新；保存成功后收束为已保存状态。reduced motion 下取消滑动与变形，只保留淡入和数字直接替换。",
    responsive:
      "容器低于 720px 时左侧分区导航变成顶部横向滚动行，表单字段改为单列；低于 460px 时保存栏隐藏次要说明，低于 360px 时资料头部改为纵向排列。",
    performance:
      "表单在固定高度的面板内滚动，ResizeObserver 只用于让分区指示条保持对齐；只有保存栏与指示条参与动画，字段本身是普通受控输入。",
    notesForAi:
      "客户端组件，无 props。初始资料、通知、安全与账单值以及保存、上传动作都是演示数据；接入时替换为你的用户 API，保存时只发送变更字段，并在失败时保留未保存状态。",
  },
  "settings-command": {
    whenNotToUse: [
      "只有少量字段、按分区翻页的资料表单用 settings-page，不需要搜索面板。",
      "应用级导航与动作搜索用独立的命令面板，不要和设置搜索混在一起。",
      "单个设置项直接放在页面里即可，用搜索来定位一行反而更慢。",
    ],
    keyboard: [
      { keys: "mod+k", action: "焦点在区块内时打开设置搜索" },
      { keys: "/", action: "焦点不在输入框时打开设置搜索" },
      { keys: "up", action: "在搜索结果中移到上一项" },
      { keys: "down", action: "在搜索结果中移到下一项" },
      { keys: "enter", action: "跳到当前结果并把焦点交给对应控件" },
      { keys: "esc", action: "关闭搜索面板并回到搜索框" },
      { keys: "tab", action: "在分区导航、控件与保存、放弃按钮之间移动" },
    ],
    motion:
      "搜索框沿一条弹簧生长成面板，位置、尺寸与圆角一起变化；选中结果后面板飞向目标行并滚动到视野内，目标行泛起两次涟漪。分区导航高亮随滚动滑动，未保存栏从小圆点长出并滚动数量。reduced motion 下飞行改为淡入、滚动即时完成，只保留一次柔和脉冲。",
    responsive:
      "低于 720px 时左侧分区导航变成内容上方的横向滚动行；低于 480px 时下拉与分段控件换到标签下方，开关保持同行。搜索面板始终留 12px 边距，并隐藏提示行。",
    performance:
      "搜索是对 settings 数组的同步过滤，几百条设置仍然即时；滚动监听每帧最多读一次。面板与保存栏各自只对一个元素做尺寸与透明度动画。",
    notesForAi:
      "客户端组件；sections 与 settings 是页面唯一结构来源，defaultValues 用来计算未保存数量，suggested 控制搜索面板的初始推荐。onSave(values, changedIds) 只接收变更项，reject 会保留面板并显示 Retry。",
  },
  "security-settings": {
    whenNotToUse: [
      "一般资料、通知与账单设置用 settings-page，不要把这些内容放进安全页。",
      "需要取消订阅或挽留流程时用 cancel-flow，安全页只处理账户保护。",
      "只差一个验证码输入时用 otp-input，不需要完整的双因素引导。",
    ],
    keyboard: [
      { keys: "tab", action: "在双因素步骤、密码字段与活跃会话按钮之间移动" },
      { keys: "enter", action: "提交验证码、密码修改或当前聚焦的操作" },
      { keys: "space", action: "按住以确认撤销会话" },
    ],
    motion:
      "双因素步骤沿导轨推进，标记滑动到当前步骤，展开的分区用高度弹簧展开；验证成功时输入槽收束为对勾，备份码区域展开时卡片高度跟随。reduced motion 下使用即时切换并跳过高度动画。",
    responsive:
      "容器低于 640px 时备份码改为两列；低于 560px 时二维码叠在设置密钥上方，分区内边距收紧。",
    performance:
      "各分区是普通 DOM，展开时只做高度弹簧；没有循环或观察器开销。会话列表不虚拟化，账户通常只有少量会话。",
    notesForAi:
      "客户端组件，无 props。TOTP 校验、备份码生成、密码更新与会话撤销目前是演示计时器；接入时替换为你的验证、密码与会话接口，并把数据文件中的账户、密钥、二维码图案与初始会话换成真实数据。",
  },
  "billing-overview": {
    whenNotToUse: [
      "公开定价页的套餐对比不要用这张账单卡，使用独立的定价区块。",
      "取消订阅用 cancel-flow，账单页只负责套餐、用量与发票。",
      "只想展示单个配额时用 usage-meter，不需要整套账单页面。",
    ],
    keyboard: [
      { keys: "left", action: "在套餐选择器中移到上一个套餐" },
      { keys: "right", action: "在套餐选择器中移到下一个套餐" },
      { keys: "home", action: "跳到套餐选择器的第一个选项" },
      { keys: "end", action: "跳到套餐选择器的最后一个选项" },
      { keys: "esc", action: "关闭套餐选择器或取消卡片编辑" },
    ],
    motion:
      "套餐卡在卡片与选择器之间变形，容器高度用弹簧跟随，选中高亮用共享布局滑动；更换文案时旧行升起、新行落下，总额滚动，卡号逐列翻动。用量条进入视口时依次填充。reduced motion 下变形与填充即时完成。",
    responsive:
      "容器低于 780px 时套餐卡与支付卡堆叠；低于 700px 时用量计量改为单列、发票行换行；低于 480px 时报价按钮拉满宽度，低于 340px 时卡片表单字段堆叠。",
    performance:
      "用量条只有在 30% 进入视口时播放一次；发票列表不虚拟化，账单历史很长时应在页面层分页。",
    notesForAi:
      "客户端组件，无 props。套餐、用量、卡片与发票都是模拟数据；接入时从账单服务商读取并用真实接口替换 confirmPlan、saveCard、pay 与 download。按剩余天数计算的升级报价只是演示，生产环境应使用服务商的预览发票。",
  },
  "cancel-flow": {
    whenNotToUse: [
      "没有挽留方案的单个破坏性操作直接用 dialog 配合 hold-to-confirm，不必做成三步流程。",
      "用户是在选择套餐而不是离开时用定价或套餐对比区块，不要用取消流程。",
      "普通账单管理用 billing-overview，取消入口只从这里进入。",
    ],
    keyboard: [
      { keys: "left", action: "在原因卡片之间移动并选择，首尾循环" },
      { keys: "right", action: "在原因卡片之间移动并选择，首尾循环" },
      { keys: "home", action: "选择第一个原因；在暂停方案中选择最短暂停" },
      { keys: "end", action: "选择最后一个原因；在暂停方案中选择最长暂停" },
      { keys: "up", action: "在暂停方案中缩短暂停月数" },
      { keys: "down", action: "在暂停方案中延长暂停月数" },
      { keys: "space", action: "在最终确认上按住以完成取消" },
      { keys: "enter", action: "在最终确认上按住以完成取消" },
    ],
    motion:
      "步骤在原因、方案与确认之间横向滑动，选择高亮用共享布局滑动，价格与影响数字滚动；最终确认按住时进度环闭合。reduced motion 下滑动改为淡入，数字直接替换。",
    responsive:
      "容器低于 520px 时原因卡片改为单列，操作按钮拉满宽度；最终确认在鼠标、触摸与键盘下都通过 hold-to-confirm 完成。",
    performance:
      "同一时间只挂载当前步骤，价格滚动只影响数字节点；没有观察器或循环，主要成本是步骤切换时的少量弹簧动画。",
    notesForAi:
      "客户端组件，无 props。原因、报价、暂停日期与影响范围来自数据文件；接受挽留、暂停订阅与最终取消目前是演示动作，接入时分别调用折扣、暂停与取消接口，并把备注写入反馈存储。",
  },
  "spend-alert": {
    whenNotToUse: [
      "只读的用量报告没有设置项时用 usage-billing，不要放可编辑的告警卡。",
      "按席位计费、没有计量支出的套餐不需要这层告警。",
      "需要跨多个项目、多条预算策略时用预算表格，每行再打开这张卡片。",
    ],
    keyboard: [
      { keys: "left", action: "在阈值滑杆上把告警线移动 1%" },
      { keys: "right", action: "在阈值滑杆上把告警线移动 1%" },
      { keys: "shift+left", action: "把告警线移动 10%" },
      { keys: "shift+right", action: "把告警线移动 10%" },
      { keys: "pageup", action: "跳到下一个阈值标记" },
      { keys: "pagedown", action: "跳到上一个阈值标记" },
      { keys: "up", action: "预算字段增加 100，按住 Shift 时增加 1,000" },
      { keys: "down", action: "预算字段减少 100，按住 Shift 时减少 1,000" },
      { keys: "space", action: "切换聚焦的渠道或硬性停止开关" },
    ],
    motion:
      "支出与预测填充在卡片进入视口时生长一次，之后随预算变化在 160ms 内跟随；滑块在拖动时 1:1 跟随指针，点击、标记跳转与键盘操作时滑动 160ms。状态、提示与页脚在同一网格单元内交叉淡入，不改变卡片高度；关闭 Slack 时预览交叉淡出为占位。reduced motion 下保留终态并取消生长与滑动。",
    responsive:
      "360px 到 580px 宽度都能保持布局；低于 440px 时内边距收紧，渠道目标移到名称下方，页脚操作拉满宽度。所有文案单行省略，状态变化不改变卡片高度；滑杆轨道高 28px，保留纵向页面滚动。",
    performance:
      "填充动画使用 clip-path，滑块只改变单个元素的 left；文本不做布局动画。IntersectionObserver 只运行到第一次展示，之后断开。",
    notesForAi:
      "客户端组件；spend 与 period 来自用量接口，未传 forecast 时按当前支出与周期线性预测。onSave 与 onSendTest 都接收 AbortSignal，卡片自行处理 loading、成功、错误与未保存状态。保持为设置页中的一张卡，不要嵌进另一张卡。",
  },
  "usage-billing": {
    whenNotToUse: [
      "没有计量项的固定席位套餐用 billing-overview，不需要预测线与计量表。",
      "公开定价页的套餐对比不要复用这张账单仪表盘。",
      "只展示一个配额时用 usage-meter，完整账单页才有意义。",
    ],
    keyboard: [
      { keys: "tab", action: "在图表、套餐卡、告警与发票下载之间移动" },
      { keys: "left", action: "图表获得焦点时把游标向前移动一天" },
      { keys: "right", action: "图表获得焦点时把游标向后移动一天" },
      { keys: "enter", action: "在告警金额输入框中提交金额，失焦后按金额重新排序" },
      { keys: "esc", action: "关闭升级确认面板，支付进行中除外" },
    ],
    motion:
      "支出线进入视口时绘制一次，预测线与告警线跟随出现；编辑告警金额时告警线滑到新高度。计量条以短 stagger 填充，升级后所有限额增长，计量条原地收缩、告警清除。套餐卡沿一条弹簧长成确认面板，升级完成后折回卡片。reduced motion 下取消绘制、stagger 与飞行，只保留短淡入。",
    responsive:
      "700px 起图表与套餐卡并排，计量表在告警旁；低于 520px 时发票日期与超量价格隐藏，其余内容堆叠。确认面板保持 12px 边距，并避开页面的粘性导航。",
    performance:
      "图表是一个由 ResizeObserver 设定尺寸的 SVG，悬停只更新游标与提示；计量条只对 transform 做动画，确认面板的飞行只改变单个元素的 transform 与尺寸。",
    notesForAi:
      "客户端组件；period、daily、meters、plan、upgrade、defaultAlerts、invoices、payment 都有演示默认值。预测取最近七天平均值推到周期结束；计划限额按 meter id 关联。onUpgrade 拒绝时显示 declined，onDownloadInvoice 可返回 Promise 控制下载状态。",
  },
  "onboarding-survey": {
    whenNotToUse: [
      "包含自由文本或大量字段的长表单用普通表单或 multi-step-form，不要拆成逐题卡片。",
      "覆盖真实界面的操作引导用 onboarding-checklist 或引导层，这里只负责问卷。",
      "设置页里的单个选择用 radio-cards，不需要完整问卷与个性化清单。",
    ],
    keyboard: [
      { keys: "1", action: "选择当前题的第 1 个选项，最多支持 9 个" },
      { keys: "enter", action: "选定选项后继续下一题" },
      { keys: "left", action: "在选项之间移动并选择" },
      { keys: "right", action: "在选项之间移动并选择" },
      { keys: "tab", action: "在选中选项、Skip、Back 与主操作之间移动" },
      { keys: "space", action: "选择聚焦的选项或按下聚焦的按钮" },
    ],
    motion:
      "步骤交叉淡入：旧步骤 100ms 淡出，新步骤 160ms 淡入并上浮 2px；舞台用无回弹弹簧跟随新步骤高度，底部操作随之滑动。进度条从左侧缩放，选项勾选与清单图标用短促的缩放淡入。按数字键与 Enter 时键帽和主按钮会按下 150ms。reduced motion 下保留交叉淡入与终态，取消上浮、高度弹簧与自动演示。",
    responsive:
      "宽度上限 560px；高于 440px 时选项为 2×2 卡片网格，低于 440px 时每个选项变成一行紧凑布局。标签与说明单行省略，保证每个选项同高。360px 下保持 16px 内边距且无横向滚动，触控目标至少 40px 高。",
    performance:
      "单组件本地状态，只挂载当前步骤与 100ms 内正在离场的上一步。自动演示一次只有一个计时器，离屏时暂停。图标是内联 SVG，不发起图片或网络请求。",
    notesForAi:
      "客户端组件；questions 每题建议 2 到 4 个选项，setupSteps 可以是数组或按回答计算的函数。personalize(answers, signal) 在最后一题后执行，最后一项清单等待它完成；onComplete 控制完成按钮的 pending。autoPlay 只用于演示，真实接入时关闭或保持默认。",
  },
  "notification-preferences": {
    whenNotToUse: [
      "只有少量通知开关时用 settings-page，不必使用完整路由矩阵。",
      "管理成员权限用 share-access；那是以角色为中心的权限矩阵，不是通知投递矩阵。",
      "阅读通知内容用 notification 相关组件，这里只负责配置投递方式。",
    ],
    keyboard: [
      { keys: "up", action: "在事件名、单元格、静音按钮与列标题之间向上移动" },
      { keys: "down", action: "在事件名、单元格、静音按钮与列标题之间向下移动" },
      { keys: "left", action: "在同一行内向前移动" },
      { keys: "right", action: "在同一行内向后移动" },
      { keys: "home", action: "跳到当前行第一个元素，按住 Ctrl 时跳到表格第一个" },
      { keys: "end", action: "跳到当前行最后一个元素，按住 Ctrl 时跳到表格最后一个" },
      { keys: "space", action: "切换单元格、列标题、事件预览或静音状态" },
      { keys: "enter", action: "切换单元格、列标题、事件预览或静音状态" },
      { keys: "mod+z", action: "撤销上一次变更，可连续回退" },
      { keys: "esc", action: "关闭项目覆盖抽屉并把焦点还给触发器" },
    ],
    motion:
      "列标题切换时整列涟漪：每个变化的单元格按行依次填充，并扩散一圈柔和的环；保存完成后变更格旁弹出勾选、停留后淡出。选中事件条在行间滑动，预览中的通道开启时生长、关闭时收缩，切换事件时整个预览交叉淡入。reduced motion 下取消涟漪、滑动与高度变化，状态、勾选与提示即时更新。",
    responsive:
      "880px 起预览位于矩阵右侧，低于该宽度落到矩阵下方；低于 560px 时每个事件占两行，事件名与静音按钮一行，四个通道格在整行列标题下方。所有单元格、静音按钮与列标题至少 44px 见方。项目覆盖抽屉在宽屏滑过卡片，在窄屏变成页面级底部面板。",
    performance:
      "涟漪、勾选与填充由 Motion 在每帧执行，状态只在用户操作与保存结果时变化。保存约 380ms 防抖，一串切换只触发一次 onChange。设计目标约为 30 个事件与 4 到 5 个通道，更多时按分类拆成独立区块。",
    notesForAi:
      "客户端组件；categories、channels、routing、muted、projects、overrides 与 recipient 都有演示默认值。预览文案应针对每个事件真实编写，这是区块的核心价值。安全类事件可锁定必须开启的通道并标记为不可静音；安静时段与摘要频率不属于这里。",
  },
};
