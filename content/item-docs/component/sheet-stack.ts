import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "触发器、页面内容和各个 Sheet 声明。",
    },
    {
      name: "stack",
      description: "受控的面板 ID 列表，按栈底至栈顶排序。",
    },
    {
      name: "defaultStack",
      description: "初始打开的层级。",
    },
    {
      name: "onStackChange",
      description: "入栈、返回或关闭后提供新的完整层级。",
    },
    {
      name: "mode",
      description: "自动选择、固定底部面板或固定居中对话框。",
    },
    {
      name: "breakpoint",
      description: "自动模式切换为对话框的最小宽度，单位为像素。",
    },
    {
      name: "contained",
      description: "在最近的定位容器内显示面板，并使用容器宽度计算断点。",
    },
    {
      name: "Sheet.id / Sheet.title",
      description: "面板唯一 ID 和对话框标题。",
      type: "string",
    },
    {
      name: "Sheet.description / Sheet.backLabel",
      description: "可访问说明和返回该层时的按钮文案。",
      type: "string",
    },
    {
      name: "Sheet.children / Sheet.footer",
      description: "可滚动的主体和固定在底部的操作区。",
      type: "ReactNode",
    },
    {
      name: "Sheet.dismissible",
      description: "允许拖动关闭，默认开启。",
      type: "boolean",
    },
    {
      name: "Sheet.className",
      description: "面板附加样式类。",
      type: "string",
    },
    {
      name: "SheetTrigger.sheet",
      description: "按钮要打开的面板 ID。支持原生按钮属性和 preventDefault。",
      type: "string",
    },
    {
      name: "useSheetStack()",
      description: "返回 stack、push、pop、popTo、close，在 SheetStack 内使用。",
      type: "SheetStackApi",
    },
  ],
  a11y: [
    "只有栈顶对话框接受操作，底层设置 inert。每层通过标题及可选说明提供可访问名称。",
    "Tab 在当前层内循环，弹出一层后将焦点还给打开该层的控件。",
  ],
} satisfies ItemDocs;
