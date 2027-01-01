import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "user",
      description: "必填，{ name, email, plan?, avatarSrc?, avatarSrcSet? }。没有头像时回退到首字母；plan 显示为小号强调标记。",
    },
    {
      name: "items",
      description: "账户入口：{ label, icon?, keys?, onSelect? }，保持三到四项。keys 显示快捷键提示。",
    },
    {
      name: "showName",
      description: "640px 以上在头像旁显示姓名与箭头；手机上只显示头像。",
    },
    {
      name: "theme / defaultTheme",
      description: "受控或非受控的主题偏好。",
      type: "\"light\" | \"dark\" | \"system\"",
      defaultNote: "\"system\"",
    },
    {
      name: "onThemeChange",
      description: "只报告选择，应用到页面由业务决定；菜单保持打开。",
    },
    {
      name: "showTheme",
      description: "显示浅色、深色与跟随系统三选一的内联开关。",
    },
    {
      name: "status / defaultStatus",
      description: "在线状态。传入 status 或 onStatusChange 时显示状态点与内联状态开关。",
      type: "\"available\" | \"busy\" | \"away\"",
      defaultNote: "\"available\"",
    },
    {
      name: "onStatusChange",
      description: "选择状态时调用，菜单保持打开。",
    },
    {
      name: "onSignOut",
      description: "退出登录。返回 Promise 时菜单保持打开，条目显示转圈，settle 后关闭。",
    },
    {
      name: "signOutKeys",
      description: "退出登录条目上的快捷键提示。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      description: "受控或非受控的打开状态；初始打开时不会抢焦点。",
      type: "boolean / boolean / (open: boolean) => void",
      defaultNote: "false",
    },
    {
      name: "align",
      description: "桌面面板相对触发器的对齐方式。",
    },
    {
      name: "portal",
      description: "桌面面板渲染到 body。传 false 时留在触发器包裹层内，适合受限预览；移动端抽屉始终使用 body。",
    },
    {
      name: "ref",
      description: "转发到触发器按钮，用于关闭后把焦点交还。",
      type: "Ref<HTMLButtonElement>",
    },
    {
      name: "className",
      description: "追加在触发器上的类名。",
    },
    {
      name: "PresenceDot status",
      description: "独立导出的状态点，可用于其他位置的头像。每个状态同时有形状与颜色。",
      type: "\"available\" | \"busy\" | \"away\" | \"offline\"",
    },
  ],
  a11y: [
    "触发器标注「Account menu, 姓名」并在显示状态时补充当前状态；带 aria-haspopup 与 aria-expanded。",
    "条目是 menuitem，主题与状态开关是带 aria-checked 的 menuitemradio 组，左右方向键在组内选择。",
    "上下方向键、首尾跳转与字母输入定位在菜单项之间移动；Escape 与 Tab 关闭并回到头像。",
    "异步退出时按下的条目设置 aria-busy，快捷键提示对读屏器隐藏；窄屏抽屉由遮罩、下滑或外部点击关闭。",
  ],
  en: {
    props: {
      user: "Required. { name, email, plan?, avatarSrc?, avatarSrcSet? }. Falls back to initials when there is no avatar; plan is shown as a small accent badge.",
      items: "Account entries: { label, icon?, keys?, onSelect? }; keep them to three or four. keys shows a shortcut hint.",
      showName: "Show the name and chevron next to the avatar above 640px; on phones only the avatar is shown.",
      "theme / defaultTheme": "Controlled or uncontrolled theme preference.",
      onThemeChange: "Only reports the choice; applying it to the page is up to the application, and the menu stays open.",
      showTheme: "Show the inline three-way switch for light, dark and system.",
      "status / defaultStatus": "Presence status. The status dot and the inline status switch appear when status or onStatusChange is passed.",
      onStatusChange: "Called when a status is chosen; the menu stays open.",
      onSignOut: "Sign out. When it returns a Promise the menu stays open and the entry shows a spinner, then closes once it settles.",
      signOutKeys: "Shortcut hint shown on the sign-out entry.",
      "open / defaultOpen / onOpenChange": "Controlled or uncontrolled open state; opening initially does not steal focus.",
      align: "Alignment of the desktop panel relative to the trigger.",
      portal: "Render the desktop panel into body. Pass false to keep it inside the trigger wrapper, which suits constrained previews; the mobile drawer always uses body.",
      ref: "Forwarded to the trigger button so focus can be returned after closing.",
      className: "Class name appended to the trigger.",
      "PresenceDot status": "A separately exported status dot for avatars elsewhere. Every status has both a shape and a color.",
    },
    a11y: [
      "The trigger is labeled “Account menu, name” and adds the current status when it is shown; it has aria-haspopup and aria-expanded.",
      "Entries are menuitem; the theme and status switches are groups of menuitemradio with aria-checked, and the left and right arrows choose within a group.",
      "The arrow keys, the Home/End jumps and letter typeahead move between menu items; Escape and Tab close the menu and return focus to the avatar.",
      "During an async sign-out the pressed entry gets aria-busy, shortcut hints are hidden from screen readers, and the narrow-screen drawer closes via the overlay, a downward swipe or an outside click.",
    ],
  },
} satisfies ItemDocs;
