import type { ItemDocs } from "../types";

export default {
  a11y: [
    "阈值是 role=\"slider\"，名称为 Alert at，aria-valuetext 同时给出百分比与金额；预算字段有 label 与帮助文本，并通过 aria-invalid 表达错误。",
    "每个渠道开关都有独立标签，硬性停止开关由整行标题命名；按 Space 可切换。",
    "保存与测试结果写入 polite 实时区域，未接入处理函数时会说明这是模拟操作；状态始终图标与文字成对出现。",
    "reduced motion 下取消填充生长与滑块滑动，保留所有终态与错误提示。",
  ],
} satisfies ItemDocs;
