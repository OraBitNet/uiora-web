import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "filters",
      description: "已生效的筛选，每项含 id、label 与可选的 value。",
    },
    {
      name: "onRemove",
      description: "点击 chip 上的移除按钮时按 id 回调。",
    },
    {
      name: "onClearAll",
      description: "点击 Clear all 时回调；不传时按钮仍会渲染，但不会移除筛选。",
    },
    {
      name: "children",
      description: "追加在操作区、Clear all 之前的自定义控件。",
    },
    {
      name: "label",
      description: "工具条分组的可访问名称。",
    },
    {
      name: "addFilter",
      description: "加入 Add filter 触发器：点开后先选字段再选取值。",
    },
  ],
  a11y: [
    "工具条是带 label 的 role=\"group\"（默认「Active filters」）；每个 chip 的移除按钮名称包含字段与取值，Add filter 触发器用 aria-haspopup=\"dialog\"、aria-expanded 与 aria-controls 关联面板。",
    "面板是 role=\"dialog\"，两步菜单都是 role=\"menu\"：上下方向键循环移动，Home/End 跳首尾，右方向键进入字段取值，左方向键返回字段列表，字母键做前缀匹配，Escape 关闭并聚焦回触发器。",
    "取值步骤的选项是 menuitemradio 并带 aria-checked；移除 chip 后焦点交给相邻 chip，列表清空时交给 Add filter 触发器，键盘打开时焦点落在第一项。",
    "新增、修改、移除与全部清空都写入 role=\"status\"；reduced motion 下面板形变、chip 位移与高度弹簧即时到位。",
  ],
  en: {
    props: {
      filters: "Active filters; each item has id, label and an optional value.",
      onRemove: "Called with the id when a chip's remove button is clicked.",
      onClearAll: "Called on clicking Clear all; when omitted the button still renders but does not remove filters.",
      children: "Custom controls appended to the action area, before Clear all.",
      label: "Accessible name for the toolbar group.",
      addFilter: "Adds an Add filter trigger: open it, pick a field, then pick a value.",
    },
    a11y: [
      "The toolbar is role=\"group\" with a label (default “Active filters”); each chip's remove button name includes the field and value, and the Add filter trigger links to the panel with aria-haspopup=\"dialog\", aria-expanded and aria-controls.",
      "The panel is role=\"dialog\" and both step menus are role=\"menu\": up/down arrows cycle, Home/End jump to first/last, Right enters a field's values, Left returns to the field list, letter keys do prefix matching, and Escape closes and focuses back to the trigger.",
      "Value step options are menuitemradio with aria-checked; after removing a chip, focus goes to the adjacent chip, moving to the Add filter trigger when the list is emptied, and keyboard opening places focus on the first item.",
      "Additions, modifications, removals and clearing all are written to role=\"status\"; under reduced motion, panel morphing, chip movement and height spring land instantly.",
    ],
  },
} satisfies ItemDocs;
