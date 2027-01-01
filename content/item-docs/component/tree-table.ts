import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "rows",
      description: "树形数据行，泛型 T 是行数据的形状；每行含 id、data 与可选的 children、hasChildren。",
    },
    {
      name: "columns",
      description: "列定义，泛型 T 与 rows 一致；每项含 id、header、cell，以及可选的 sortValue、width、align、hideBelow。",
    },
    {
      name: "label",
      description: "树形表格的无障碍名称。",
    },
    {
      name: "expanded",
      description: "受控的展开行 id 集合。",
    },
    {
      name: "defaultExpanded",
      description: "非受控时初始展开的行 id。",
    },
    {
      name: "onExpandedChange",
      description: "展开集合变化时回调。",
    },
    {
      name: "selectable",
      description: "增加复选框列，勾选父行会同时勾选其下所有行。",
    },
    {
      name: "selected",
      description: "受控的已选行 id。",
    },
    {
      name: "defaultSelected",
      description: "非受控时初始已选的行 id。",
    },
    {
      name: "onSelectedChange",
      description: "选择集合变化时回调。",
    },
    {
      name: "sort",
      description: "受控排序 { columnId, direction }；只在同一父级内重排兄弟行，层级结构保持不变。",
    },
    {
      name: "defaultSort",
      description: "非受控时的初始排序。",
    },
    {
      name: "onSortChange",
      description: "排序变化时回调，第三次点击同一列回到 null 表示取消排序。",
    },
    {
      name: "loadChildren",
      description: "带 hasChildren 的行首次展开时按需加载子行，失败时显示重试行。",
    },
    {
      name: "rowLabel",
      description: "为复选框命名，例如文件或团队名称。",
    },
    {
      name: "onRowActivate",
      description: "点击无子行的行，或在其上按 Enter 时触发；父行则切换展开。",
    },
    {
      name: "maxHeight",
      description: "限制高度，标题行固定而表体滚动。",
    },
    {
      name: "emptyState",
      description: "没有可见行时显示的内容。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "ref",
      description: "根节点的引用。",
    },
    {
      name: "collectExpandableIds(rows, loaded?)",
      description: "一并导出的函数：返回所有可展开且子行已知的行 id；把按需加载得到的子行传进 loaded 也会被计入，用于全部展开。",
      type: "(rows: TreeTableRow<T>[], loaded?: Record<string, TreeTableRow<T>[]>) => string[]",
    },
  ],
  a11y: [
    "根节点是带 label 的 role=\"treegrid\"，开启复选框选择时加 aria-multiselectable；表头是 columnheader 并用 aria-sort 表达排序列。",
    "行是 role=\"row\"，带 aria-level、aria-posinset、aria-setsize、aria-expanded、aria-selected 与加载中的 aria-busy；第一列承载树结构与展开按钮。",
    "键盘按 treegrid 模型工作：上下方向键移动，Home/End 跳首尾，PageUp/PageDown 跳十行，右方向键展开或进入第一个子行，左方向键收起或回到父行，星号展开同级，空格选择，Cmd 或 Ctrl 加 A 全选，Enter 切换展开或激活叶子行。",
    "整个表格只保留一个 Tab 停点，当前行被收起时焦点交给最近的可见祖先；复选框单元格不进入 Tab 序列，名称来自 rowLabel 或「Select row i of n」。加载结果、失败与排序变化写入 aria-live，失败行带 Retry 按钮；reduced motion 下行高与箭头旋转即时完成。",
  ],
  en: {
    props: {
      rows: "Tree data rows; generic T is the shape of row data. Each row has id, data and optional children and hasChildren.",
      columns: "Column definitions; generic T matches rows. Each item has id, header and cell plus optional sortValue, width, align and hideBelow.",
      label: "Accessible name for the tree table.",
      expanded: "Controlled set of expanded row IDs.",
      defaultExpanded: "Row IDs expanded initially when uncontrolled.",
      onExpandedChange: "Called when the expanded set changes.",
      selectable: "Adds a checkbox column; checking a parent row also checks all rows beneath it.",
      selected: "Controlled selected row IDs.",
      defaultSelected: "Initially selected row IDs when uncontrolled.",
      onSelectedChange: "Called when the selection set changes.",
      sort: "Controlled sort { columnId, direction }; only reorders sibling rows within the same parent, keeping the hierarchy intact.",
      defaultSort: "Initial sort when uncontrolled.",
      onSortChange: "Called when the sort changes; a third click on the same column returns to null, clearing the sort.",
      loadChildren: "Loads child rows on demand when a row with hasChildren is first expanded; shows a retry row on failure.",
      rowLabel: "Names the checkbox, for example a file or team name.",
      onRowActivate: "Fires when clicking a row without children or pressing Enter on it; a parent row toggles expansion instead.",
      maxHeight: "Limits the height so the header row stays fixed while the body scrolls.",
      emptyState: "Content shown when there are no visible rows.",
      className: "Class name appended to the root node.",
      ref: "Reference to the root node.",
      "collectExpandableIds(rows, loaded?)": "A co-exported function: returns the IDs of all rows that are expandable and whose children are known; child rows obtained through on-demand loading count too when passed into loaded, used for expanding everything.",
    },
    a11y: [
      "The root is role=\"treegrid\" with a label, adding aria-multiselectable when checkbox selection is enabled; headers are columnheader and express the sorted column with aria-sort.",
      "Rows are role=\"row\" with aria-level, aria-posinset, aria-setsize, aria-expanded, aria-selected and aria-busy while loading; the first column carries the tree structure and expand button.",
      "Keyboard follows the treegrid model: up/down arrows move, Home/End jump to first/last, PageUp/PageDown jump ten rows, Right expands or enters the first child row, Left collapses or returns to the parent row, asterisk expands siblings, Space selects, Cmd or Ctrl plus A selects all, and Enter toggles expansion or activates a leaf row.",
      "The whole table keeps a single Tab stop; when the current row is collapsed, focus goes to the nearest visible ancestor; checkbox cells are not in the tab order, and their names come from rowLabel or “Select row i of n”. Load results, failures and sort changes are written to aria-live, and failed rows carry a Retry button; under reduced motion, row height and arrow rotation complete instantly.",
    ],
  },
} satisfies ItemDocs;
