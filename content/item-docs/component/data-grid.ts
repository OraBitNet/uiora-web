import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "columns",
      description: "列定义 { key, header, width?, type?, options?, pinned?, editable?, aggregate?, render? 等 }。render(value, row, display) 可在单元格中显示头像等自定义内容；复制和导出仍使用格式化文本。",
    },
    {
      name: "label",
      description: "表格与导出文件的可访问名称。",
    },
    {
      name: "rows",
      description: "受控行数据；省略时由表格自己维护编辑结果。",
    },
    {
      name: "defaultRows",
      description: "非受控时的初始行数据。",
    },
    {
      name: "onRowsChange",
      description: "行数据变化（编辑、粘贴、删除）时回调。",
    },
    {
      name: "dataSource",
      description: "服务端模式：按块请求行、排序、筛选与搜索。",
    },
    {
      name: "sort",
      description: "受控的多列排序。",
    },
    {
      name: "defaultSort",
      description: "非受控时的初始排序。",
    },
    {
      name: "onSortChange",
      description: "排序变化时回调。",
    },
    {
      name: "filters",
      description: "受控的列筛选。",
    },
    {
      name: "defaultFilters",
      description: "非受控时的初始筛选。",
    },
    {
      name: "onFiltersChange",
      description: "筛选变化时回调。",
    },
    {
      name: "search",
      description: "受控的全局搜索词。",
    },
    {
      name: "defaultSearch",
      description: "非受控时的初始搜索词。",
    },
    {
      name: "onSearchChange",
      description: "搜索词变化时回调。",
    },
    {
      name: "selectedIds",
      description: "受控的选中行 id。",
    },
    {
      name: "defaultSelectedIds",
      description: "非受控时的初始选中行。",
    },
    {
      name: "onSelectionChange",
      description: "选中行变化时回调。",
    },
    {
      name: "hiddenColumns",
      description: "受控的隐藏列 key。",
    },
    {
      name: "defaultHiddenColumns",
      description: "非受控时的初始隐藏列。",
    },
    {
      name: "onHiddenColumnsChange",
      description: "列显隐变化时回调。",
    },
    {
      name: "pinnedColumns",
      description: "受控的列固定状态：left、right 或 null。",
    },
    {
      name: "defaultPinnedColumns",
      description: "非受控时的初始列固定状态。",
    },
    {
      name: "onPinnedColumnsChange",
      description: "列固定状态变化时回调。",
    },
    {
      name: "density",
      description: "受控的行密度。",
    },
    {
      name: "defaultDensity",
      description: "非受控时的初始行密度。",
    },
    {
      name: "onDensityChange",
      description: "行密度变化时回调。",
    },
    {
      name: "groupBy",
      description: "受控的分组列 key；为 null 时不分组。",
    },
    {
      name: "defaultGroupBy",
      description: "非受控时的初始分组列。",
    },
    {
      name: "onGroupByChange",
      description: "分组变化时回调。",
    },
    {
      name: "rowNumbers",
      description: "显示行号列。",
    },
    {
      name: "selectable",
      description: "显示行选择框并允许范围选择。",
    },
    {
      name: "editable",
      description: "允许双击编辑、粘贴和拖动填充柄。",
    },
    {
      name: "showToolbar",
      description: "显示搜索、筛选、分组与列设置工具条。",
    },
    {
      name: "showFooter",
      description: "显示行数与聚合汇总页脚。",
    },
    {
      name: "maxHeight",
      description: "滚动区域最大高度，像素。",
    },
    {
      name: "overscanRows",
      description: "虚拟化时上下额外渲染的行数。",
    },
    {
      name: "overscanColumns",
      description: "虚拟化时左右额外渲染的像素。",
    },
    {
      name: "emptyLabel",
      description: "无数据时的占位文案。",
    },
    {
      name: "loadingLabel",
      description: "加载中的播报文案。",
    },
    {
      name: "error",
      description: "错误文案；设置后用错误状态替换表格。",
    },
    {
      name: "exportFileName",
      description: "导出 CSV、JSON 或 XLSX 时使用的文件名。",
    },
    {
      name: "onDeleteRows",
      description: "删除选中行时回调，参数为行 id。",
    },
    {
      name: "onExport",
      description: "导出时回调，参数为格式与当前行数据。",
    },
    {
      name: "rowLabel",
      description: "生成每行可访问名称的函数。",
    },
    {
      name: "className",
      description: "追加在根容器上的类名。",
    },
  ],
  a11y: [
    "网格使用 grid 与行列角色并带可访问名称；方向键移动单元格，Enter 或 F2 进入编辑，Escape 取消。",
    "Shift + 方向键扩展选区，Home/End 与 PageUp/PageDown 快速跳转，Ctrl/Cmd+A 全选；复制、粘贴与 Delete 都可用键盘完成。",
    "排序通过 aria-sort，工具条切换通过 aria-pressed 表达；编辑、填充与选择结果写入礼貌实时区域。",
    "空态、加载与错误状态都有可读文案；reduced motion 下排序与行位移动画关闭。",
  ],
} satisfies ItemDocs;
