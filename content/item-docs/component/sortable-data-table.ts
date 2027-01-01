import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "rows",
      description: "表格的数据行，泛型 T 是行对象的形状；排序与选择都基于这份数组计算。",
    },
    {
      name: "columns",
      description: "列定义，泛型 T 与 rows 一致；每项含 key、label 与可选的 render、numeric、width，sortable 默认为 true，设为 false 可关闭该列排序。",
    },
    {
      name: "rowKey",
      description: "行的唯一键来源，用于排序动画、选择集合与行定位。",
    },
    {
      name: "caption",
      description: "表格标题，同时作为表格的可访问名称。",
    },
    {
      name: "emptyMessage",
      description: "没有数据时横跨整行显示的文案。",
    },
    {
      name: "defaultSort",
      description: "首次渲染时使用的排序，形如 { key, direction }。",
    },
    {
      name: "onSortChange",
      description: "点击可排序表头后回传当前排序键与方向。",
    },
    {
      name: "selectable",
      description: "增加复选框列、点击行选择，以及带清除操作的计数行。",
    },
    {
      name: "selectedKeys",
      description: "受控的已选行键；传入后选择状态完全跟随外部。",
    },
    {
      name: "defaultSelectedKeys",
      description: "非受控时的初始已选行键。",
      defaultNote: "[]",
    },
    {
      name: "onSelectionChange",
      description: "选择变化时回传已选行键，顺序与当前排序后的行序一致。",
    },
    {
      name: "itemName",
      description: "计数行里的名词，按数量分单数与复数。",
    },
  ],
  a11y: [
    "表格是带 caption 的 role=\"table\"，表头单元格是 columnheader；可排序表头里的按钮带「Sort by 列名」名称，columnheader 用 aria-sort 标记 ascending 与 descending。",
    "行选择是可读名称的复选框：表头为「Select all rows」，行内为「Select 首列值」，Shift 加点击扩展一段范围。",
    "键盘在表头控件带与行复选框之间移动：表头用左右方向键与 Home/End，全选框按向下进入第一行，行内用上下方向键与 Home/End，首行再向上回到全选；Escape 清空选择。",
    "排序结果、选择数量与清空动作写入 role=\"status\" 状态区域；reduced motion 下行移动、表头箭头翻转与计数滚动都改为即时切换。",
  ],
  en: {
    props: {
      rows: "The table's data rows; generic T is the shape of a row object. Sorting and selection are both computed from this array.",
      columns: "Column definitions; generic T matches rows. Each item has key and label plus optional render, numeric and width; sortable defaults to true, set it to false to disable sorting for that column.",
      rowKey: "Source of a row's unique key, used for sort animation, the selection set and row location.",
      caption: "Table caption, also used as the table's accessible name.",
      emptyMessage: "Text shown spanning the full row when there is no data.",
      defaultSort: "Sort used on first render, shaped as { key, direction }.",
      onSortChange: "Called with the current sort key and direction after clicking a sortable header.",
      selectable: "Adds a checkbox column, click-to-select rows, and a count row with a clear action.",
      selectedKeys: "Controlled selected row keys; when provided, the selection state fully follows the outside.",
      defaultSelectedKeys: "Initial selected row keys when uncontrolled.",
      onSelectionChange: "Called with selected row keys when selection changes, in the same order as the currently sorted rows.",
      itemName: "The noun used in the count row, with singular and plural forms by quantity.",
    },
    a11y: [
      "The table is role=\"table\" with a caption, header cells are columnheader; the button in a sortable header has the name “Sort by column name”, and columnheader marks ascending and descending with aria-sort.",
      "Row selection is checkboxes with readable names: “Select all rows” in the header and “Select first-column value” within rows; Shift plus click extends a range.",
      "Keyboard moves between the header controls and row checkboxes: in the header use left/right arrows and Home/End, Down from the select-all box enters the first row, within rows use up/down arrows and Home/End, and Up from the first row returns to select-all; Escape clears the selection.",
      "Sort results, selection counts and clear actions are written to a role=\"status\" region; under reduced motion, row movement, header arrow flips and count rolling all switch instantly.",
    ],
  },
} satisfies ItemDocs;
