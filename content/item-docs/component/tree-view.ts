import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "nodes",
      description: "树的节点，每项含 id、label 与可选的 children、icon。",
    },
    {
      name: "defaultExpandedIds",
      description: "初始展开的分支 id，仅在非受控时生效。",
    },
    {
      name: "expandedIds",
      description: "受控的展开集合；传入后必须同时处理 onExpandedChange。",
    },
    {
      name: "onExpandedChange",
      description: "展开集合变化时回调。",
    },
    {
      name: "onSelect",
      description: "节点被选中时回调，点击、回车或空格都会触发。",
    },
    {
      name: "aria-label",
      description: "树的可见名称，读屏进入树时播报。",
      defaultNote: "\"File tree\"",
    },
  ],
  a11y: [
    "整棵树是 role=\"tree\"，名称来自 aria-label（默认「File tree」）并标记 aria-multiselectable=\"false\"；每个节点是 treeitem，带 aria-level、aria-posinset、aria-setsize、aria-expanded 与 aria-selected。",
    "上下方向键移动，Home/End 跳首尾，右方向键展开分支或进入第一个子项，左方向键收起或回到父节点，Enter 或空格选中节点并切换分支。",
    "图标、文件夹形变与滑动的选中底色都 aria-hidden，选中状态只由 aria-selected 表达；roving tabindex 让整棵树只有一个 Tab 停点。",
    "展开分支时新出现的子项依次淡入；reduced motion 下行高、位移与图标切换即时完成，结构不变。",
  ],
  en: {
    props: {
      nodes: "Tree nodes; each item has id, label and optional children and icon.",
      defaultExpandedIds: "Initially expanded branch IDs, effective only when uncontrolled.",
      expandedIds: "Controlled expansion set; when provided you must also handle onExpandedChange.",
      onExpandedChange: "Called when the expansion set changes.",
      onSelect: "Called when a node is selected, triggered by click, Enter or Space.",
      "aria-label": "The tree's visible name, announced when a screen reader enters the tree.",
    },
    a11y: [
      "The whole tree is role=\"tree\" named by aria-label (default “File tree”) and marked aria-multiselectable=\"false\"; each node is a treeitem with aria-level, aria-posinset, aria-setsize, aria-expanded and aria-selected.",
      "Up/down arrows move, Home/End jump to first/last, Right expands a branch or enters the first child, Left collapses or returns to the parent node, and Enter or Space selects the node and toggles the branch.",
      "Icons, folder morphing and the sliding selection background are all aria-hidden, selection is expressed only by aria-selected, and a roving tabindex gives the whole tree a single Tab stop.",
      "When a branch expands, newly appearing children fade in one after another; under reduced motion, row height, movement and icon switching complete instantly with the structure unchanged.",
    ],
  },
} satisfies ItemDocs;
