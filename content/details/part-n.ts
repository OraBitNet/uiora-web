import type { ComponentDetail } from "./types";

/** AI 组件 */
export const detailsN: Record<string, ComponentDetail> = {
  "account-health": {
    whenNotToUse: [
      "需要并列比较许多客户时用带分数列的表格，不要在一张卡里塞入组合视图。",
      "需要坐标轴、区间和完整指标探索时用图表组件。",
      "只有一个 KPI 且没有建议动作时用 metric-card。",
    ],
    keyboard: [
      { keys: "tab", action: "在时间范围、重新生成和推荐动作之间移动焦点" },
      { keys: "left", action: "切换到上一个时间范围" },
      { keys: "right", action: "切换到下一个时间范围" },
      { keys: "enter", action: "重新生成摘要或执行推荐动作" },
      { keys: "space", action: "重新生成摘要或执行推荐动作" },
    ],
    motion:
      "首次进入视口时仪表扫入、分数滚动，指标趋势按顺序绘制，续约进度条同步填充。摘要先显示思考态，再按短词组流式出现，每个片段只做轻微淡入。切换时间范围时趋势在相同点位上形变，卡片尺寸保持稳定。减少动效时直接展示终态和完整摘要。",
    responsive:
      "卡片宽度上限 600px 并填满更窄容器。低于 520px 时趋势图让位，内边距收紧；低于 440px 时分数与续约信息上下堆叠。长标签与证据行使用省略号，数值和状态保持固定列。",
    performance:
      "仪表和趋势使用内联 SVG，摘要与动作各自持有 AbortController，切换范围、重新生成、重试或卸载时中止旧请求。入场动画只在首次可见时运行。",
    notesForAi:
      "用于单个客户的客户成功、续约或账户页。periods 中每个时间段应保留相同数量的趋势点，这样切换时趋势可以逐点形变。summarize 返回纯文本，onAction 返回 Promise 时卡片会显示处理中与失败重试；模拟模式需要在结果文案中说明不会真的发送邀请。",
  },
  "agent-approvals": {
    whenNotToUse: [
      "只是查看一次代理运行及其工具调用时用 agent-console。",
      "需要在执行前整体审阅并修改步骤时用 agent-plan。",
      "需要管理工具连接与默认权限时用设置类界面，不要逐个调用审批。",
    ],
    keyboard: [
      { keys: "j", action: "将下一条待审批请求移到焦点" },
      { keys: "k", action: "将上一条待审批请求移到焦点" },
      { keys: "a", action: "批准当前请求" },
      { keys: "enter", action: "焦点不在按钮或输入框时批准当前请求" },
      { keys: "enter", action: "在参数编辑框中保存；多行参数用 Shift+Enter 换行" },
      { keys: "tab", action: "在参数输入框、保存与取消之间移动；离开编辑区时保存" },
      { keys: "d", action: "拒绝当前请求" },
      { keys: "esc", action: "在参数编辑或浮层中取消并恢复原值" },
      { keys: "up", action: "在 Always allow 菜单或规则面板中上移" },
      { keys: "down", action: "在 Always allow 菜单或规则面板中下移" },
    ],
    motion:
      "切换待审批项时旧请求淡出、新请求从 3px 内淡入，卡片高度在无过冲弹簧上跟随。决策后下一条请求上滑进入，被规则覆盖的行先换成 Allowed by rule 再收起。Always allow 会把规则胶囊送入 Rules 按钮，计数逐位滚动。减少动效时保留所有状态、焦点和播报，只移除位移、飞行与滚动。",
    responsive:
      "卡片宽度上限 640px，从 320px 起不产生横向滚动。低于 540px 时隐藏快捷键提示与队列中的代理名称；低于 440px 时模型名和风险文字退出元信息行，参数标签移到值上方，Approve 按钮不再显示 Enter 键帽。",
    performance:
      "只渲染当前请求的完整参数与动作，其余请求保持单行。相对时间共用一个低频时钟，模拟发送、规则匹配和收起计时器在卸载时清理。异步回调读取最新状态引用，避免重复订阅。",
    notesForAi:
      "为权限使用稳定的 tool.id，例如 vercel.deploy。规则按 tool.id 匹配，agent 作用域还要匹配 agent.id。onDecision 会收到修改后的参数：应使用 decision.args 而不是原始 args，并保留 edited 供审计。允许规则覆盖的请求以 outcome=\"allowed\" 上报。返回 rejected Promise 时保留当前请求并显示错误与重试。",
  },
  "agent-console": {
    whenNotToUse: [
      "一次性工具调用放在聊天消息里时用 tool-call 或 chat-thread。",
      "执行前需要编辑并批准整份计划时用 agent-plan。",
      "多个模型并行工作且需要比较泳道时用 agent-orchestrator。",
    ],
    keyboard: [
      { keys: "tab", action: "在 Stop 或 Resume 与工具调用之间移动焦点" },
      { keys: "enter", action: "展开或收起工具调用的输入与输出" },
      { keys: "space", action: "展开或收起工具调用的输入与输出" },
    ],
    motion:
      "运行时三束光沿顶部相互穿行，细点阵随光带起伏；每个工具结果从中间向两侧送出一圈脉冲。工具调用先展开，完成后折叠成结果行；新增输出行依次淡入。停止或完成后光带平滑淡出。日志默认跟随最新步骤，用户向上滚动或打开工具行后停止跟随，回到底部时恢复。减少动效时顶部保持一张静态画面，行与文本即时变化。",
    responsive:
      "低于 560px 的容器中，token 与成本移到标题下方，主要按钮只保留图标。长输入与输出在固定高度区域内滚动，不能撑破卡片。",
    performance:
      "顶部光带使用一块 72px 高、DPR 上限为 2 的 canvas，离屏或页面隐藏时暂停；完成后等光带与结果脉冲淡出再停止绘制。流式文本按批次更新，自动滚动只在用户仍位于底部时执行。",
    notesForAi:
      "steps 只负责按顺序展示思考、工具和答案，组件不会自行推进真实代理。每次新增或更新步骤时保持稳定 id。工具结果应保持二到三个词，完整内容放在 output。runId 变化会让旧日志先退场，适合开始新一轮运行。",
  },
  "agent-cursor": {
    whenNotToUse: [
      "普通问答或连续对话用 chat-thread。",
      "需要真正可编辑的富文本正文时接入编辑器自身的协作光标，这张卡只渲染只读块。",
      "超过十个长段落的文档不适合在卡内演示，应进入完整编辑器。",
    ],
    keyboard: [
      { keys: "tab", action: "在 Stop、Run again、Undo 与 Accept changes 之间移动" },
      { keys: "enter", action: "激活当前按钮" },
      { keys: "space", action: "激活当前按钮" },
    ],
    motion:
      "代理与协作者光标沿轻微弧线移动，选区按行填充。改写先让旧文字淡出，再按短词组流式替换；插入的块从零高度展开，修正词短暂显示波浪下划线后替换。评审栏从底部上移淡入。减少动效时光标直接跳转、文本一次显示，循环与漂移停止。",
    responsive:
      "卡片宽度上限 680px。低于 480px 时收紧正文内边距，评审栏隐藏代理归属但保留操作。光标标签接近右边时翻到箭头左侧，从 360px 起保持无横向滚动。",
    performance:
      "光标位置和选区使用 Motion 值与 DOM Range 测量，避免逐帧 React 渲染。卡片离屏、页面隐藏或悬停聚焦评审栏时暂停循环。run 接受 AbortSignal，Stop、卸载和重新运行都会中止请求。",
    notesForAi:
      "blocks 使用稳定 id。rewrite 会替换目标块文本，insert 在目标块后增加块，fix 需要提供目标块内准确出现的 word。真实接入时用 run 返回编辑数组，并在 onAccept 中持久化最终 blocks；如果不需要自动播放，设置 autoPlay=false 并让用户主动开始。",
  },
  "agent-orchestrator": {
    whenNotToUse: [
      "单个代理顺序执行时用 agent-console。",
      "需要人工调整并批准计划时用 agent-plan。",
      "多个彼此独立、不会合并为一份结果的任务用任务列表，而不是编排视图。",
    ],
    keyboard: [
      { keys: "left", action: "降低并发上限" },
      { keys: "right", action: "提高并发上限" },
      { keys: "home", action: "把并发上限设为 1" },
      { keys: "end", action: "把并发上限设为最大值 4" },
      { keys: "enter", action: "开始或停止运行，或展开当前泳道记录" },
      { keys: "space", action: "开始或停止运行，或展开当前泳道记录" },
    ],
    motion:
      "泳道从首帧就以等待状态存在。计划步骤逐条出现并分词淡入，派发包按顺序沿连接线进入泳道；等待、计划、启动与工具状态都在原位短交叉淡入，不会整张卡片入场。泳道输出保持单行流动，token、成本和耗时使用等宽数字更新。泳道记录与总计在无过冲弹簧上展开。减少动效时移除脉冲、旋转、流式和高度位移，也不会自动开始。",
    responsive:
      "容器宽度超过 800px 时最多四条泳道并列，主代理下方通过总线和分支连接，每条泳道底部再经结果总线汇入 Summary；更窄时泳道在同一列堆叠，主干继续延伸到 Summary。连接线从真实布局测量，换行、同时展开多条记录或容器变化后会重算。低于 440px 时收紧侧边距，隐藏并发标签和主代理耗时，总计改为两列。",
    performance:
      "运行事件进入同一个 reducer，泳道只在事件到达时更新。连接线在 ResizeObserver 报告尺寸变化时重算，派发脉冲随开始态结束移除。abort signal 覆盖 Stop、重新运行和卸载。",
    notesForAi:
      "run 是返回异步事件流的函数。先发送 plan，再在某个子任务第一次工具事件前发送 dispatch；每个已派发子任务最终应发送 result 或 fail，随后发送 summary 增量和 done。并发上限通过 context.concurrency() 实时读取。usage 事件表示增量而不是累计；没有 subtaskId 的用量只计入总计。",
  },
  "agent-plan": {
    whenNotToUse: [
      "需要查看代理完整运行轨迹与工具输出时用 agent-console。",
      "需要在执行过程中逐项批准高危工具调用时用 agent-approvals。",
      "任务彼此独立、不需要合并为一个有序计划时用任务队列。",
    ],
    keyboard: [
      { keys: "alt+up", action: "在步骤标题中把该步骤上移并保持光标位置" },
      { keys: "alt+down", action: "在步骤标题中把该步骤下移并保持光标位置" },
      { keys: "up", action: "在步骤把手上移到上一条步骤" },
      { keys: "down", action: "在步骤把手下移到下一条步骤" },
      { keys: "enter", action: "保存步骤标题但不离开输入框" },
      { keys: "esc", action: "撤销本次标题修改" },
      { keys: "backspace", action: "标题为空时删除该步骤并把焦点移到上一步" },
    ],
    motion:
      "重排、增删和活动行在无过冲弹簧上移动。完成步骤绘制对勾并把标题降为次要颜色，当前步骤标题轻微流光并带旋转弧。代理插入的步骤进入时带一层短暂强调底色。批准后把手变成状态环，进度条与计数同步更新。减少动效时保留状态、焦点和播报，移除位移、旋转、绘制与流式淡入。",
    responsive:
      "容器查询在低于 420px 时收紧内边距。步骤网格固定首尾列，批准前后标题宽度不会跳动。草稿页脚按钮在窄容器中均分一行；触摸设备始终显示删除按钮，拖动不会带动页面滚动。组件从 320px 起可用，演示宽度约 560px。",
    performance:
      "模拟运行任意时刻最多只有一个计时器；暂停会清除计时器。流式标题只更新当前步骤的可见文本，其他步骤保持稳定。只对 transform、opacity 和必要的高度变化做动画，流光只在当前步骤位于视口内时运行。",
    notesForAi:
      "传入 status 后组件完全受 steps 和 status 控制，不再自行推进。一次只让一个步骤处于 active，完成后设置 done 和以秒计的 duration，失败时设置 failed 与 error。代理中途新增的步骤使用 note=\"Added by agent\"。Keep planning 只负责发出请求，调用方需要把新建议加入 steps。",
  },
};

