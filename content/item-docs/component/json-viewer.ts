import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "要展示的数据，可以是对象、数组或原始值。",
    },
    {
      name: "rootName",
      description: "路径里根节点的名字，例如 root.users[0].name。",
    },
    {
      name: "defaultExpandDepth",
      description: "未传 defaultExpanded 时首次渲染展开到第几层。",
    },
    {
      name: "expanded",
      description: "受控的展开分支路径。",
    },
    {
      name: "defaultExpanded",
      description: "非受控时的初始展开路径，传入后覆盖 defaultExpandDepth。",
    },
    {
      name: "onExpandedChange",
      description: "展开集合变化时回调。",
    },
    {
      name: "searchable",
      description: "是否显示搜索框与匹配计数。",
    },
    {
      name: "query",
      description: "受控的搜索词。",
    },
    {
      name: "defaultQuery",
      description: "非受控时的初始搜索词。",
    },
    {
      name: "onQueryChange",
      description: "搜索词变化时回调。",
    },
    {
      name: "pageSize",
      description: "长数组或长对象每页显示的子项数量。",
    },
    {
      name: "copyable",
      description: "是否显示复制值与复制路径按钮。",
    },
    {
      name: "onCopy",
      description: "复制成功后回传 { kind, path, text }，kind 为 value 或 path。",
    },
    {
      name: "onSelect",
      description: "某一行成为当前行时触发。",
    },
    {
      name: "showPath",
      description: "是否在树下方显示当前行的路径。",
    },
    {
      name: "maxHeight",
      description: "树滚动区域的高度。",
    },
    {
      name: "label",
      description: "树的可见名称。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "外层是带 label（默认「JSON」）的 role=\"tree\"，每行是 treeitem，带 aria-level、aria-posinset、aria-setsize、aria-expanded 与 aria-selected，aria-label 描述该行的键、类型与数量。",
    "上下方向键移动，Home/End 跳首尾，右方向键展开或进入第一个子项，左方向键收起或回到父级，Enter 或空格切换展开与加载更多，斜杠键聚焦搜索框。",
    "Cmd 或 Ctrl 加 C 复制当前行的值，加 Shift 时复制路径；搜索框里 Enter 跳到下一个命中、Shift+Enter 上一个、Escape 清空搜索，匹配计数用 aria-live=\"polite\"，复制结果写入 role=\"status\"。",
    "整棵树只有一个 Tab 停点，行内复制按钮 tabIndex 为 -1；当前行被折叠时由最近的可见祖先接手；reduced motion 或行数超过 400 时高度与滚动动画即时完成。",
  ],
  en: {
    props: {
      data: "The data to display; can be an object, an array or a primitive value.",
      rootName: "Name of the root node in paths, for example root.users[0].name.",
      defaultExpandDepth: "How many levels to expand on first render when defaultExpanded is not provided.",
      expanded: "Controlled expanded branch paths.",
      defaultExpanded: "Initial expanded paths when uncontrolled; overrides defaultExpandDepth when provided.",
      onExpandedChange: "Called when the expansion set changes.",
      searchable: "Whether to show the search box and match count.",
      query: "Controlled search term.",
      defaultQuery: "Initial search term when uncontrolled.",
      onQueryChange: "Called when the search term changes.",
      pageSize: "Number of children shown per page for long arrays or objects.",
      copyable: "Whether to show the copy value and copy path buttons.",
      onCopy: "Called with { kind, path, text } after a successful copy, where kind is value or path.",
      onSelect: "Fires when a row becomes the current row.",
      showPath: "Whether to show the current row's path below the tree.",
      maxHeight: "Height of the tree's scroll area.",
      label: "The tree's visible name.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The outer is role=\"tree\" with a label (default “JSON”); each row is a treeitem with aria-level, aria-posinset, aria-setsize, aria-expanded and aria-selected, and aria-label describes the row's key, type and count.",
      "Up/down arrows move, Home/End jump to first/last, Right expands or enters the first child, Left collapses or returns to the parent, Enter or Space toggles expansion and load more, and the slash key focuses the search box.",
      "Cmd or Ctrl plus C copies the current row's value, adding Shift copies the path; in the search box Enter jumps to the next match, Shift+Enter to the previous, Escape clears the search, the match count uses aria-live=\"polite\", and copy results are written to role=\"status\".",
      "The whole tree has a single Tab stop and in-row copy buttons have tabIndex of -1; when the current row is collapsed, the nearest visible ancestor takes over; under reduced motion or when rows exceed 400, height and scroll animations complete instantly.",
    ],
  },
} satisfies ItemDocs;
