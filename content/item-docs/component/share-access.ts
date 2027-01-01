import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "共享对象的名称；标题显示为 Share “title”，并作为面板的可访问名称。",
    },
    {
      name: "members / defaultMembers / onMembersChange",
      description: "成员：{ id, email, name?, src?, role, pending? }。受控或非受控。",
      type: "ShareAccessMember[] / ShareAccessMember[] / (members: ShareAccessMember[]) => void",
    },
    {
      name: "access / defaultAccess / onAccessChange",
      description: "通用访问范围：仅拥有访问权限的人，或任何持链接的人。",
      type: "\"restricted\" | \"link\"",
      defaultNote: "\"restricted\"",
    },
    {
      name: "linkRole / defaultLinkRole / onLinkRoleChange",
      description: "持链接者的角色：editor、commenter 或 viewer。",
      type: "ShareRole",
      defaultNote: "\"viewer\"",
    },
    {
      name: "directory",
      description: "邀请建议：{ email, name?, src? }，输入时按邮箱过滤。",
    },
    {
      name: "link",
      description: "分享链接文本。",
    },
    {
      name: "selfId",
      description: "当前用户的成员 id；该行标记「you」且不可移除。",
    },
    {
      name: "defaultInviteRole",
      description: "新邀请成员的默认角色。",
    },
    {
      name: "onInvite / onCopyLink / onDone",
      description: "邀请、复制链接与完成回调；返回 Promise 时显示进行中。",
      type: "(contacts, role) => void | Promise<unknown> / () => void | Promise<unknown> / () => void",
    },
  ],
  a11y: [
    "面板标题为 Share “title”，并作为可访问名称；邀请输入是 combobox，建议列表用 listbox/option 语义，方向键移动，Enter 或逗号选中，Backspace 先标记后删除。",
    "成员角色菜单是 radio group，每个成员行有明确的角色文本；移除后 5 秒内可 Undo，恢复原位置；People with access 后随人数。",
    "通用访问在「受限」与「持链接者」之间切换，图标与文字同时变化；复制链接的三态（复制、进行中、已复制）由 aria-live 播报。",
  ],
  en: {
    props: {
      title: "Name of the shared object; the heading reads Share “title” and also serves as the panel's accessible name.",
      "members / defaultMembers / onMembersChange": "Members: { id, email, name?, src?, role, pending? }. Controlled or uncontrolled.",
      "access / defaultAccess / onAccessChange": "General access scope: only people with access, or anyone with the link.",
      "linkRole / defaultLinkRole / onLinkRoleChange": "Role for people with the link: editor, commenter, or viewer.",
      directory: "Invite suggestions: { email, name?, src? }, filtered by email as you type.",
      link: "The share link text.",
      selfId: "Member id of the current user; that row is marked “you” and cannot be removed.",
      defaultInviteRole: "Default role for newly invited members.",
      "onInvite / onCopyLink / onDone": "Invite, copy-link, and done callbacks; returning a Promise shows an in-progress state.",
    },
    a11y: [
      "The panel heading is Share “title” and serves as the accessible name; the invite input is a combobox, the suggestion list uses listbox/option semantics, arrow keys move, Enter or comma selects, and Backspace first marks then deletes.",
      "The member role menu is a radio group, and each member row has explicit role text; a removal can be undone within 5 seconds and restores the original position; People with access is followed by the count.",
      "General access toggles between “restricted” and “anyone with the link”, with both icon and text changing; the three states of copy link (copy, in progress, copied) are announced via aria-live.",
    ],
  },
} satisfies ItemDocs;
