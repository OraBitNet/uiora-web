"use client";

import type { Example } from "./types";

const buttonVariantsCode = `<div className="s-row">
  <Button>保存更改</Button>
  <Button variant="secondary">预览</Button>
  <Button variant="ghost">取消</Button>
  <Button variant="danger">删除</Button>
</div>`;

const buttonStatesCode = `<Button size="sm" variant="secondary">小</Button>
<Button variant="secondary">中</Button>
<Button size="lg" variant="secondary">大</Button>
<Button loading>保存中</Button>
<Button disabled>不可用</Button>`;

const buttonMorphCode = `<Button variant="secondary" onClick={save}>
  {saved ? "已保存" : "保存草稿"}
</Button>`;

const buttonLinkCode = `<Button asChild>
  <a href="#button">查看组件</a>
</Button>`;

const actionButtonCode = `<ActionButton
  label="发布版本"
  pendingLabel="发布中"
  successLabel="已发布"
  onAction={publish}
/>`;

const splitButtonCode = `<SplitButton
  label="合并"
  actions={actions}
  onClick={merge}
/>`;

const buttonGroupCode = `<ButtonGroup
  label="邮件操作"
  items={items}
  menu={menu}
/>`;

const floatingButtonGroupCode = `<FloatingButtonGroup
  label="画布操作"
  items={items}
  variant="floating"
/>`;

const expandingButtonGroupCode = `<ExpandingButtonGroup
  label="消息操作"
  items={items}
/>`;

const copyButtonCode = `<CopyButton value="npm i uiora" />
<CopyButton value="https://ui.orabit.net" label="复制链接" iconOnly />`;

const confirmMorphCode = `<ConfirmMorph
  label="删除项目"
  prompt="删除这个项目？"
  onConfirm={remove}
  onUndo={restore}
/>`;

const holdToConfirmCode = `<HoldToConfirm label="按住撤销访问" confirmedLabel="已撤销" onConfirm={revoke} />`;

const actionSwapCode = `<ActionSwap states={states} />`;

const iconMorphCode = `<IconMorph name="menu" state={on} size={20} />`;

const swipeActionsCode = `<SwipeActions label="收件箱">
  {messages.map((message) => (
    <SwipeActionsRow
      key={message.id}
      label={message.subject}
      leading={[
        {
          label: "未读",
          icon: <MailOpen size={18} />,
          tone: "accent",
          keepRow: true,
          onSelect: markUnread,
        },
      ]}
      trailing={[
        {
          label: "归档",
          icon: <Archive size={18} />,
          tone: "danger",
          onSelect: () => archive(message.id),
        },
      ]}
    >
      <div className="s-swipe-row">
        <span className="s-swipe-title">{message.subject}</span>
        <span className="s-swipe-preview">{message.preview}</span>
      </div>
    </SwipeActionsRow>
  ))}
</SwipeActions>`;

const reactionsCode = `<Reactions
  options={options}
  value={value}
  onValueChange={setValue}
/>`;

const dropdownMenuCode = `<DropdownMenu
  label="操作"
  items={[
    { label: "重命名", icon: <Pencil size={15} />, onSelect: rename },
    { label: "复制", icon: <Copy size={15} />, onSelect: duplicate },
    {
      label: "删除",
      icon: <Trash2 size={15} />,
      destructive: true,
      separatorBefore: true,
      onSelect: remove,
    },
  ]}
/>`;

const contextMenuCode = `<ContextMenu
  label="文件操作"
  items={[
    { id: "copy", label: "复制链接", icon: <Link2 size={15} />, onSelect: copyLink },
    {
      id: "delete",
      label: "删除文件",
      icon: <Trash2 size={15} />,
      destructive: true,
      onSelect: remove,
    },
  ]}
>
  <div className="s-menu-target">
    <FileText size={18} strokeWidth={1.75} aria-hidden="true" />
    <span className="s-menu-target-text">
      <span className="s-swipe-title">季度报告.pdf</span>
      <span className="s-swipe-preview">右键、轻点或按 Shift+F10 打开</span>
    </span>
  </div>
</ContextMenu>`;

const userMenuCode = `<UserMenu
  user={{ name: "林清", email: "linqing@orabit.net", plan: "Team" }}
  showName
  theme={theme}
  onThemeChange={setTheme}
  items={[
    { label: "个人资料", icon: <UserRound size={16} />, onSelect: openProfile },
    { label: "设置", icon: <Settings size={16} />, keys: ["⌘", ","], onSelect: openSettings },
    { label: "账单", icon: <CreditCard size={16} />, onSelect: openBilling },
  ]}
  onSignOut={signOut}
/>`;

const cartFlyCode = `<CartFly
  className="s-demo-cartfly"
  defaultCount={1}
  onAdd={(item) => setLastAdded(item.label ?? "Object")}
>
  <header className="s-demo-cartfly-head">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Studio objects</h3>
      <p className="s-demo-meta">
        {lastAdded ? \`\${lastAdded} added just now\` : "Small runs, made nearby"}
      </p>
    </div>
    <CartFlyCart label="Studio cart" />
  </header>

  <div className="s-demo-cartfly-grid">
    {objects.map((object) => (
      <article
        key={object.id}
        className="s-demo-cartfly-card"
        data-cart-fly-item={object.id}
        data-cart-fly-label={object.name}
        data-cart-fly-image={object.image}
      >
        <div className="s-demo-cartfly-photo">
          <img src={object.image} alt="" data-cart-fly-source="" loading="lazy" />
        </div>
        <div className="s-demo-cartfly-copy">
          <div>
            <h4>{object.name}</h4>
            <p>{object.detail}</p>
          </div>
          <span>{object.price}</span>
        </div>
        <CartFlyButton
          item={{ id: object.id, label: object.name, image: object.image }}
          addLabel="Add to cart"
          addedLabel="Added"
        />
      </article>
    ))}
  </div>
</CartFly>`;

export const buttonsExamples: Record<string, Example[]> = {
  button: [
    {
      title: "变体",
      code: buttonVariantsCode,
      demo: "Variants",
    },
    {
      title: "尺寸与状态",
      code: buttonStatesCode,
      demo: "States",
    },
    {
      title: "标签形变",
      code: buttonMorphCode,
      demo: "Morph",
    },
    {
      title: "作为链接",
      code: buttonLinkCode,
      demo: "Link",
    },
  ],

  "action-button": [
    {
      title: "异步动作",
      code: actionButtonCode,
      demo: "AsyncAction",
    },
  ],

  "split-button": [
    {
      title: "主操作与变体",
      code: splitButtonCode,
      demo: "Merge",
    },
  ],

  "button-group": [
    {
      title: "相关动作",
      code: buttonGroupCode,
      demo: "MailActions",
    },
  ],

  "floating-button-group": [
    {
      title: "浮动工具条",
      code: floatingButtonGroupCode,
      demo: "FloatingToolbar",
    },
  ],

  "expanding-button-group": [
    {
      title: "紧凑操作条",
      code: expandingButtonGroupCode,
      demo: "CompactActions",
    },
  ],

  "copy-button": [
    {
      title: "复制并在原位确认",
      code: copyButtonCode,
      demo: "CopyInline",
    },
  ],

  "confirm-morph": [
    {
      title: "删除并提供撤销",
      code: confirmMorphCode,
      demo: "DeleteProject",
    },
  ],

  "hold-to-confirm": [
    {
      title: "按住确认",
      code: holdToConfirmCode,
      demo: "HoldRevoke",
    },
  ],

  "action-swap": [
    {
      title: "长期状态切换",
      code: actionSwapCode,
      demo: "Follow",
    },
  ],

  "icon-morph": [
    {
      title: "八个双状态图标",
      code: iconMorphCode,
      demo: "IconSet",
    },
  ],

  "swipe-actions": [
    {
      title: "滑动露出操作",
      code: swipeActionsCode,
      demo: "Inbox",
    },
  ],

  reactions: [
    {
      title: "带计数的回应",
      code: reactionsCode,
      demo: "Counts",
    },
  ],

  "dropdown-menu": [
    {
      title: "触发器上的动作列表",
      code: dropdownMenuCode,
      demo: "Actions",
    },
  ],

  "context-menu": [
    {
      title: "右键与键盘打开",
      code: contextMenuCode,
      demo: "FileActions",
    },
  ],

  "user-menu": [
    {
      title: "头像后的账户入口",
      code: userMenuCode,
      demo: "Account",
    },
  ],

  "cart-fly": [
    {
      title: "商品飞入购物车",
      code: cartFlyCode,
      demo: "StudioObjects",
    },
  ],
};
