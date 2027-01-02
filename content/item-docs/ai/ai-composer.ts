import type { ItemDocs } from "../types";

export default {
  props: [
    { name: "onSend", description: "接收整理后的消息、模型、推理强度、开关和真实附件；可返回文本异步流或完成 Promise，signal 会随停止和卸载中止。" },
    { name: "greeting", description: "尚无消息时显示的标题。" },
    { name: "suggestions", description: "新会话中的建议入口；选择后填充输入框而不是立即发送。" },
    { name: "models", description: "模型菜单内容，包含简称、说明、默认推理强度和装饰标识。" },
    { name: "defaultModel", description: "首次选择的模型 id。" },
    { name: "placeholder", description: "输入框提示文字，同时说明命令和提及用法。" },
    { name: "maxLength", description: "最大字符数；接近上限时显示计数环，超限时停止发送。" },
    { name: "commands", description: "斜杠命令，包含插入 token 和发送给服务的说明，可用 icon 提供图标或自定义节点。" },
    { name: "mentions", description: "文件与文档提及项，选择后作为单个 token 插入。" },
    { name: "upload", description: "真实上传适配器，接收文件和进度回调；省略时文件保持本地并可直接随消息提交。" },
    { name: "onAttachSource", description: "接入云盘、代码仓库或截图等外部来源；未提供时对应菜单项禁用。" },
    { name: "transcribe", description: "把录音 Blob 转为文字的适配器；未提供时听写按钮禁用。" },
    { name: "labels", description: "覆盖输入、发送、停止、附加、新会话、复制、重试和播报等系统文案。" },
    { name: "className", description: "根节点附加样式类名。", type: "string" },
  ],
  a11y: [
    "输入框保留原生 textarea，标签、快捷键提示和 ARIA 描述可被读取；命令与提及列表使用 listbox 和 aria-activedescendant。",
    "token 只在视觉镜像层高亮，不替代真实文本；Backspace、Delete 和左右方向键会把完整 token 当作一个单元处理。",
    "发送按钮随状态修改名称和 aria-disabled，并在流式阶段变为停止；上传中、超限和不可发送都可被辅助技术识别。",
    "搜索、思考和听写使用 aria-pressed；附件移除与取消上传按文件名命名，失败信息同时包含图标和文字。",
    "已发送回答提供带名称的复制与重试操作，右上角新会话控件会中止当前流和上传并清空本轮内容。",
    "长粘贴转为附件、上传完成、模型变化、复制、回答结束、重试或停止都通过 polite 活区播报；未接入外部能力时不会伪造结果。",
    "减少动效时移除舞台滑移、发送形变、弹层缩放、进度环旋转和分块淡入，保留所有控件、焦点顺序与实时状态。",
  ],
} satisfies ItemDocs;
