import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "受控区间，{ start, end } 为包含首尾的整天；null 表示未选。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始区间。",
    },
    {
      name: "onChange",
      description: "点击应用时返回新区间。",
    },
    {
      name: "label",
      description: "触发器与面板的可访问名称。",
    },
    {
      name: "placeholder",
      description: "没有选择时的触发器文案。",
    },
    {
      name: "presets",
      description: "快捷项：{ label, range: (today) => DateRange }。",
    },
    {
      name: "minDate",
      description: "可选的最早日期。",
    },
    {
      name: "maxDate",
      description: "可选的最晚日期。",
    },
    {
      name: "weekStartsOn",
      description: "0 为周日，1 为周一。",
    },
    {
      name: "locale",
      description: "月份标题与日期标签的本地化设置。",
    },
    {
      name: "months",
      description: "强制单月或双月；auto 在容器宽度足够时显示两个月。",
    },
    {
      name: "boundary",
      description: "面板需要停留其内的元素，默认使用视口。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "触发器名称来自 label，展开后是 role=\"dialog\"，关闭时焦点回到触发器。",
    "面板内是双月网格：区间起点、终点与中间日期分别有选中表达，读屏器能听到完整区间。",
    "预设项是普通按钮，键盘可以直接选中；应用与取消分别是独立按钮，未应用的改动不会写入。",
    "Escape 关闭面板并放弃未应用的区间，不会把焦点留在被卸载的元素上。",
  ],
  en: {
    props: {
      value: "Controlled range where { start, end } are whole days including both ends; null means nothing is selected.",
      defaultValue: "Initial range when uncontrolled.",
      onChange: "Returns the new range when Apply is clicked.",
      label: "Accessible name for the trigger and the panel.",
      placeholder: "Trigger text when nothing is selected.",
      presets: "Preset items: { label, range: (today) => DateRange }.",
      minDate: "The earliest selectable date.",
      maxDate: "The latest selectable date.",
      weekStartsOn: "0 is Sunday and 1 is Monday.",
      locale: "Localization for month titles and date labels.",
      months: "Force a single or double month; auto shows two months when the container is wide enough.",
      boundary: "Element the panel must stay within; defaults to the viewport.",
      className: "Class name appended to the root element.",
    },
    a11y: [
      "The trigger is named by label, expands into role=\"dialog\", and returns focus to the trigger when closed.",
      "The panel holds two month grids: the range start, end, and in-between dates each have a selected state, so screen readers announce the full range.",
      "Presets are plain buttons that can be selected from the keyboard; Apply and Cancel are separate buttons, and unapplied changes are never committed.",
      "Escape closes the panel and discards the unapplied range without leaving focus on an unmounted element.",
    ],
  },
} satisfies ItemDocs;
