import type { ComponentDetail } from "./types";

/** 应用外壳：页头、命令面板、通知中心、空状态、侧栏、搜索结果与选择工具条 */
export const detailsI: Record<string, ComponentDetail> = {
  "crm-contacts": {
    usage: `"use client";

import { useState } from "react";
import CrmContacts, { type CrmContact } from "@/components/uiora/screen/crm-contacts/crm-contacts";
import { sampleContacts, sampleOwners } from "@/components/uiora/screen/crm-contacts/crm.data";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<CrmContact[]>(sampleContacts);

  return (
    <div style={{ height: "100dvh" }}>
      <CrmContacts
        contacts={contacts}
        onContactsChange={setContacts}
        owners={sampleOwners}
        currentUser="Ryan Sullivan"
        currentUserEmail="ryan@vela.so"
        workspace="Arc CRM"
      />
    </div>
  );
}`,
    whenNotToUse: [
      "只需要独立联系人表格时使用 data-table。",
      "只需要导航时使用 sidebar。",
    ],
    keyboard: [
      { keys: "mod+k", action: "聚焦联系人搜索框" },
      { keys: "tab", action: "在导航、筛选、表格行和记录面板操作之间移动" },
      { keys: "enter", action: "打开聚焦的联系人、公司或交易记录" },
      { keys: "esc", action: "关闭移动端导航或记录面板" },
    ],
    motion: "行选择、筛选和记录面板切换使用短时过渡；reduced motion 下保留状态更新并移除位移动画。",
    responsive: "容器低于 600px 时侧栏和记录面板转为抽屉，表格维持横向可滚动布局。",
    performance: "表格只渲染当前页面数据，联系人、公司、交易和任务共用同一份上下文状态。",
    notesForAi: "客户端组件。传入 contacts、tasks、owners 和 stages 可接入真实数据，受控选择与变化回调适合连接路由或后端状态。",
  },
  "page-header": {
    whenNotToUse: [
      "只有标题与返回链接的简单页面用 breadcrumb 或普通页头即可，完整项目页头会显得过重。",
      "需要横向切换多个独立视图时用 tabs，页头只负责项目概况与入口。",
      "营销页顶部需要导航与转化按钮时用站点页头，不要复用项目页头。",
    ],
    keyboard: [
      { keys: "tab", action: "在面包屑、操作按钮与项目标签之间移动" },
      { keys: "left", action: "在项目标签之间移到上一个标签" },
      { keys: "right", action: "移到下一个项目标签并切换面板" },
      { keys: "home", action: "跳到第一个项目标签" },
      { keys: "end", action: "跳到最后一个项目标签" },
      { keys: "enter", action: "触发聚焦的面包屑、操作或当前标签" },
      { keys: "esc", action: "关闭更多操作菜单并把焦点还给触发按钮" },
    ],
    motion:
      "滚动超过 16px 后页头收起描述、成员与进度行，标题缩到紧凑字号并收紧间距；标签计数上下滚动替换，进度条首次进入时从 0 生长到目标值。reduced motion 下所有折叠与生长即时完成，只保留透明度变化。",
    responsive:
      "容器低于 600px 时 Follow 与 Share 收进更多菜单；低于 560px 时减少横向留白并隐藏第一段面包屑；低于 460px 时 New issue 只留图标、元数据组隐藏、里程碑两端对齐。",
    performance:
      "滚动只读取 scrollTop 并切换一个 data 属性，收起与展开全部由 CSS 过渡完成；ResizeObserver 只在根容器尺寸变化时更新紧凑标记，标签面板只在选中时渲染内容。",
    notesForAi:
      "客户端组件，无 props；内容全部来自 page-header.data.ts。把面包屑、状态、成员、里程碑、标签与概览数据替换成你的项目数据；操作按钮目前通过内部状态播报，接入时改为路由跳转或打开真实对话框。",
  },
  "command-palette": {
    whenNotToUse: [
      "在表单里选择单个值时用 combobox，命令面板不是表单控件。",
      "只有三五个固定动作时用 dropdown-menu，直接列出更快。",
      "需要在层级数据中浏览与预览时用 search-results 或专门的导航面板。",
    ],
    keyboard: [
      { keys: "mod+k", action: "把焦点移到命令输入框" },
      { keys: "up", action: "在筛选后的命令之间上移" },
      { keys: "down", action: "在筛选后的命令之间下移" },
      { keys: "home", action: "跳到第一条命令" },
      { keys: "end", action: "跳到最后一条命令" },
      { keys: "enter", action: "执行当前高亮的命令" },
      { keys: "esc", action: "清空搜索词；搜索词为空时关闭面板" },
      { keys: "tab", action: "在输入框与关闭按钮之间移动" },
    ],
    motion:
      "面板以轻微上移与缩放入场，结果分组的高度变化由布局弹簧跟随；高亮项的背景在行间滑动。reduced motion 下入场与布局变化即时完成，只保留短淡入。",
    responsive:
      "宽度跟随容器，最大 640px；480px 以下隐藏快捷键提示并收紧内边距，340px 以下隐藏底部品牌文字。",
    performance:
      "每次输入对 items 做一次打分与排序，结果用 useMemo 缓存；命令数量在数百条内可即时响应，更大规模应在数据层分片或延迟加载。",
    notesForAi:
      "客户端组件；items 必填，每项需要唯一 id 与 label，可选 description、group、keywords、icon 与 shortcut。onSelect 接收原始 CommandItem；onClose 只在搜索词为空时按 Escape 触发。全局 ⌘K / Ctrl+K 监听挂在 window 上，同一页面只保留一个实例。",
  },
  "notification-center": {
    whenNotToUse: [
      "只需要短暂的成功或错误提示时用 toast-stack，通知中心用于持久消息。",
      "需要整页处理大量消息与筛选时用 inbox-triage。",
      "只展示一条静态公告时用 alert 或 banner，不需要铃铛与未读状态。",
    ],
    keyboard: [
      { keys: "enter", action: "打开铃铛面板或展开当前通知" },
      { keys: "space", action: "触发聚焦的通知行或操作按钮" },
      { keys: "tab", action: "在视图切换、通知行与底部操作之间移动" },
      { keys: "esc", action: "关闭面板并把焦点还给铃铛" },
    ],
    motion:
      "铃铛打开时轻转 8°，面板从触发器一侧缩放淡入；通知行展开高度走弹簧，忽略或清空时行高收起并让相邻行补位。reduced motion 下铃铛不旋转、面板与行高即时到位。",
    responsive:
      "面板宽 424px，空间不足时通过 avoidCollisions 翻转或平移；380px 以下宽度改为 calc(100vw - 16px)，Mark all read 只留图标并保留可访问名称。",
    performance:
      "通知列表保存在组件内部状态，读、忽略与展开都只更新受影响的行；面板内容只在打开时挂载，长列表应在外层分页或限制条数。",
    notesForAi:
      "客户端组件；notifications 必填，组件挂载后维护自己的副本，之后父级传入的新数组不会覆盖本地变更。onReadChange 与 onDismiss 用来同步后端；open / onOpenChange 可受控。每条通知的 id 必须稳定，time 是展示字符串。",
  },
  "empty-states": {
    whenNotToUse: [
      "只有一个固定空状态时用 empty-state，不需要四场景标签页。",
      "内容仍在加载时用 skeleton，空状态只用于确定的空结果。",
      "错误页需要状态码与重试说明时用专门的错误页模板。",
    ],
    keyboard: [
      { keys: "left", action: "在四个空状态标签之间循环上移" },
      { keys: "right", action: "在四个空状态标签之间循环下移" },
      { keys: "home", action: "跳到第一个空状态标签" },
      { keys: "end", action: "跳到最后一个空状态标签" },
      { keys: "enter", action: "切换到聚焦的空状态场景" },
      { keys: "space", action: "与 Enter 一致" },
      { keys: "tab", action: "从标签条进入当前场景的主操作" },
    ],
    motion:
      "四个场景共用一幅路径一致的插画，切换标签时路径、颜色与文案交叉形变；文案上浮淡入，主操作原位更新。reduced motion 下形变直接跳变，只保留透明度变化。",
    responsive:
      "标签条在 480px 以下缩窄并降低字号，面板减少内边距，插画随容器等比缩放；560px 以上标题提升到 3xl。",
    performance:
      "四个面板都常驻 DOM 但只有当前面板可见，插画是内联 SVG 路径，没有图片请求；场景数量固定，切换只更新一次索引。",
    notesForAi:
      "客户端组件，无 props；四个场景来自 empty-states.data.ts 的 emptyStateScenes。替换文案与插画路径时保持四个场景的路径结构一致，形变才连贯；主操作目前只更新状态播报，接入时按场景绑定真实动作。",
  },
  sidebar: {
    whenNotToUse: [
      "只有三五个页面的营销站用顶部导航即可，常驻侧栏会浪费横向空间。",
      "一次性任务或引导流程用全屏步骤页，不需要常驻导航。",
      "需要同时展示大量筛选条件时用专门的筛选面板，不要塞进导航侧栏。",
    ],
    keyboard: [
      { keys: "[", action: "折叠或展开当前侧栏" },
      { keys: "esc", action: "关闭工作区切换器、新建项目输入、撰写面板或清空搜索" },
      { keys: "enter", action: "打开聚焦的收藏、项目、文件夹或文档节点" },
      { keys: "space", action: "选择聚焦的文档节点或切换当前行" },
      { keys: "up", action: "在文档树中移到上一个节点" },
      { keys: "down", action: "在文档树中移到下一个节点" },
      { keys: "left", action: "折叠文档分组或回到父节点" },
      { keys: "right", action: "展开文档分组或进入第一个子节点" },
    ],
    motion:
      "工作区侧栏在筛选时让收藏与项目行走布局弹簧，折叠时宽度从 240px 收到 64px 并淡出文字；文档侧栏的树展开高度走弹簧，大纲随滚动高亮切换。reduced motion 下宽度、行高与树展开即时完成，只保留透明度变化。",
    responsive:
      "工作区与收件箱在窄容器下折叠为 64px 图标栏，标签转为视觉隐藏并保留 tooltip；收件箱低于 720px 时只留文件夹图标与未读计数。文档布局在 1000px 以上显示右侧大纲，740px 以下收窄为 56px 导航栏，620px 以下改为单列并提供抽屉。",
    performance:
      "导航行与文档树都是扁平化后的列表渲染，筛选与搜索在本地数组上完成；折叠只切换一个 data 属性，避免整棵树的布局重算。大量文档应在数据层按分组懒加载。",
    notesForAi:
      "客户端组件，导出 SidebarRail（别名 Sidebar）、WorkspaceSidebar、InboxSidebar 与 DocsSidebar 四个变体。WorkspaceSidebar 接受 onNavigate、defaultCollapsed、onCollapsedChange；InboxSidebar 与 DocsSidebar 接受 defaultCollapsed、onCollapsedChange。数据分别来自 sidebar.data.ts 的 railGroups、workspaceFavorites / workspaceProjects、inboxMessages 与 docsTree。`[` 折叠会忽略输入框、菜单与对话框内的按键。",
  },
  "search-results": {
    whenNotToUse: [
      "只需要在表单中选定一个对象时用 combobox，完整搜索页过重。",
      "只有一种内容类型且结果很少时用列表或简单搜索框。",
      "应用级命令跳转用 command-palette，这里面向内容与成员检索。",
    ],
    keyboard: [
      { keys: "/", action: "焦点不在输入框时把焦点移到搜索框" },
      { keys: "down", action: "在搜索建议中下移；建议关闭时进入结果列表" },
      { keys: "up", action: "在搜索建议中上移" },
      { keys: "enter", action: "运行当前搜索或打开高亮建议" },
      { keys: "esc", action: "关闭建议、清空搜索词或从结果回到搜索框" },
      { keys: "j", action: "在结果之间下移" },
      { keys: "k", action: "在结果之间上移，在第一条时回到搜索框" },
      { keys: "home", action: "跳到第一条结果" },
      { keys: "end", action: "跳到最后一条结果" },
      { keys: "space", action: "打开当前高亮的结果" },
      { keys: "tab", action: "在搜索框、筛选、结果与预览操作之间移动" },
    ],
    motion:
      "查询时先显示骨架再交叉淡入真实结果，活动结果左侧的强调条在行间滑动；筛选标签与计数滚动更新，预览面板在同一栏内交叉淡入。低于 1120px 时预览改为覆盖层，低于 680px 时筛选改为底部 sheet。reduced motion 下骨架不闪动，强调条与面板切换即时完成。",
    responsive:
      "1120px 以上为 236px 筛选栏、弹性结果栏与 344px 预览栏三栏；1120px 以下预览折叠为抽屉并通过结果操作打开；680px 以下筛选栏收进 sheet，结果行改为紧凑两行，顶栏隐藏次要提示。",
    performance:
      "每次查询在已加载结果上同步过滤与打分，数百条结果可保持即时；latency 只用于演示骨架，设为 0 可跳过等待。预览内容只在选中结果时渲染，图片带固定尺寸避免布局跳动。",
    notesForAi:
      "客户端组件；results、teams、recentSearches、suggestedSearches 有默认数据，defaultQuery、defaultSort、today、workspace、latency 控制初始状态。onSearch 在每次实际运行查询时触发，onOpen 在预览主操作时触发。每条结果必须带唯一 id、team 与 updated；doc、person、file 三种形状分别遵循 SearchResult 联合类型。",
  },
  "selection-toolbar": {
    whenNotToUse: [
      "只选择一行并立即进入详情时不需要批量工具条。",
      "页面级主操作应放在页头或内容区上方，不要悬浮在内容之上。",
      "选中项为 0 时不要保留空工具条；组件会自动卸载。",
    ],
    keyboard: [
      { keys: "tab", action: "在计数区、各批量操作与清除按钮之间移动" },
      { keys: "enter", action: "执行当前批量操作或清除选择" },
      { keys: "space", action: "与 Enter 一致" },
    ],
    motion:
      "数量变化时数字按增减方向上下滚动，单复数后缀的宽度由弹簧展开；工具条从底部升起，清除后更快下沉并卸载。reduced motion 下数字与宽度即时切换，只保留短淡入淡出。",
    responsive:
      "520px 以下工具条改为整行换行，操作独占第二行并均分宽度，清除按钮留在第一行右侧；默认最大宽度跟随内容，不会超过容器。",
    performance:
      "组件只在 count > 0 时挂载，计数或操作列表变化才重渲染；动作按钮保持少量，更多操作应收进菜单。",
    notesForAi:
      "客户端组件；count 与 actions 必填，onClear 负责重置外层选择状态。noun 默认 item，count 不等于 1 时自动加 s。actions 的 key 使用 label，必须唯一；destructive 只改变视觉与语义提示，不会自动弹出确认。",
  },
  "status-dot": {
    whenNotToUse: [
      "需要带背景的标签式状态时用 badge。",
      "状态需要解释或附带动作时用 alert。",
      "有可测量完成度的工作用 progress。",
    ],
    motion:
      "所有形状共用一个元素，切换即形变：填充退成圆环、方角转成菱形、减去与月牙从内部切入；变换走弹簧约 380–480ms，颜色 240ms 交叉。标签从轻微模糊中上浮 0.35em 进入、旧文案向上离开，槽位宽度随形变弹簧到新宽度。live 状态每 2.8s 呼吸一次光晕到 2.6 倍后淡出。reduced motion 下移除光晕，形状与标签近似即时切换。",
    responsive:
      "内联且 nowrap，只占圆点与标签的宽度，可放在 320px 列表行末；标签槽动画宽度而非重排，状态变化时相邻文字不跳动。",
    performance:
      "形状与光晕都用 CSS transition 与单个 transform / opacity 动画；大列表中只需圆点时可设 showLabel={false} 关闭标签动画。",
    notesForAi:
      "presence 用 online / away / busy / offline；服务健康用 online 配 label=Operational、degraded、offline 配 label=Down。自定义状态同时传 status、label、tone、shape。pulse 只给真正实时的状态，列表行关闭 pulse、摘要保留。头像上使用 showLabel={false} 并通过圆点自带的留白与背景形成挖空。",
  },
  "theme-switcher": {
    whenNotToUse: [
      "只需要一个普通图标按钮、不需要外观双面时，用更轻的图标切换。",
      "需要三态（浅色 / 深色 / 跟随系统）时应在页面层扩展，不要塞进单个开关。",
      "品牌主题设置需要更完整的选择时，用设置类组件承载。",
    ],
    motion:
      "两枚图标常驻同一网格，切换时按 variant 进入：reveal 旋转 -30°、eclipse 平移 5px、split 水平压缩、rise 上移 6px，并配合不透明度过渡，均走 --duration-spring 与 --ease-spring；首次水合后的校正直接换图标、不播放。reduced motion 下不做位移，仅即时切换。",
    responsive:
      "非 iconOnly 时宽度贴合内容并隐藏溢出；iconOnly 固定 38×38，在窄屏页头可只用图标。",
    performance: "仅两枚图标常驻切换，成本极低；切换后的主题与视图过渡由页面负责。",
    notesForAi:
      "受控组件：必须传 theme 与 onThemeChange；variant 决定图标进入方式（reveal / eclipse / split / rise，默认 reveal）。可在 onThemeChange 里用 document.startViewTransition 包裹主题变更以获得整页过渡；iconOnly 时必须提供 label。",
  },
  "slot-text": {
    whenNotToUse: [
      "内容不变时用普通文本即可。",
      "需要进入视口才滚动的数字用 animated-counter。",
      "超长句子不要逐字滚动，用整句过渡的 text-morph 之类。",
    ],
    motion:
      "每个字符一个滚轮：数字按增减方向滚过轮盘，字母在字母表中打乱，列从左到右依次停下，缓动为快出长落、绝不越过目标；字符增删时槽宽走弹簧展开或收起，滚动速度带轻微模糊。reduced motion 下直接落到新值，仅保留淡入淡出。",
    responsive:
      "内联 nowrap，宽度随内容；数字等宽（tabular-nums），长数字在窄屏也不换行，建议外层允许横向滚动或缩小字号。",
    performance:
      "仅在值变化时重建受影响列的序列；大量实例或高频更新时建议关闭 announce，必要时降低 spins 或 duration。",
    notesForAi:
      "value 为字符串或数字；数字默认 en-US 分组，可用 format 自定义。align 控制长度变化时的对齐端（数字默认 end）。announce 用于需要播报的关键数值，列表或高频场景关闭。",
  },
};
