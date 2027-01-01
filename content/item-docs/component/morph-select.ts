import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，同时是触发器与列表的可访问名称。",
    },
    {
      name: "hideLabel",
      description: "标签只留给读屏器，不显示在界面上。",
    },
    {
      name: "items",
      description: "按显示顺序排列的选项 { value, label, icon?, meta?, keywords?, disabled? }，或分组 { label, options }。",
    },
    {
      name: "value",
      description: "受控的选中值。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始选中值。",
    },
    {
      name: "onValueChange",
      description: "选中时同时给出值与完整选项。",
    },
    {
      name: "placeholder",
      description: "没有选中值时触发器显示的文字。",
    },
    {
      name: "searchable",
      description: "展开时用搜索框替代触发器；auto 在选项超过八个时自动开启。",
    },
    {
      name: "searchPlaceholder",
      description: "搜索框占位文字，默认先取当前选中标签，再退回「Search」。",
    },
    {
      name: "panelWidth",
      description: "展开面板的宽度，像素；不会窄于触发器。",
    },
    {
      name: "maxListHeight",
      description: "选项列表滚动前的高度上限，像素。",
    },
    {
      name: "align",
      description: "展开时保持不动的一侧。",
    },
    {
      name: "name",
      description: "提供隐藏 input，用于原生表单提交。",
    },
    {
      name: "disabled",
      description: "禁用触发器。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "收起时触发器是 role=\"combobox\"，带 aria-haspopup=\"listbox\"、aria-expanded 与指向当前项的 aria-activedescendant。",
    "开启搜索后由搜索框接管 combobox 角色与 aria-autocomplete=\"list\"，触发器转为惰性，避免出现两个同名控件。",
    "选项是 role=\"option\" 并带 aria-selected 与 aria-disabled，分组为 role=\"group\" 并由分组标题命名。",
    "搜索结果数量与「无匹配」经礼貌区域播报；PageUp / PageDown 每次跨八项，Home / End 到首尾，Escape 关闭并把焦点交回触发器。",
  ],
  en: {
    props: {
      label: "Visible label, which is also the accessible name of both the trigger and the list.",
      hideLabel: "Keeps the label for screen readers only, hidden from the UI.",
      items: "Options in display order { value, label, icon?, meta?, keywords?, disabled? }, or groups { label, options }.",
      value: "Controlled selected value.",
      defaultValue: "Initial selected value when uncontrolled.",
      onValueChange: "Called on selection, providing both the value and the full option.",
      placeholder: "Text shown in the trigger when no value is selected.",
      searchable: "Replaces the trigger with a search field when expanded; auto enables it when there are more than eight options.",
      searchPlaceholder: "Search field placeholder; defaults to the currently selected label, falling back to “Search”.",
      panelWidth: "Width of the expanded panel in pixels; never narrower than the trigger.",
      maxListHeight: "Maximum height of the option list in pixels before it scrolls.",
      align: "The side that stays fixed when expanding.",
      name: "Provides a hidden input for native form submission.",
      disabled: "Disables the trigger.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "When collapsed, the trigger is role=\"combobox\" with aria-haspopup=\"listbox\", aria-expanded, and aria-activedescendant pointing to the current item.",
      "When search is enabled, the search field takes over the combobox role and aria-autocomplete=\"list\", while the trigger becomes inert to avoid two controls with the same name.",
      "Options are role=\"option\" with aria-selected and aria-disabled; groups are role=\"group\" and named by their group heading.",
      "The number of search results and “no matches” are announced through a polite region; PageUp / PageDown jump eight items at a time, Home / End go to the first or last item, and Escape closes and returns focus to the trigger.",
    ],
  },
} satisfies ItemDocs;
