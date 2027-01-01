import type { ItemDocs } from "../types";

export default {
  a11y: [
    "表单每个字段都有 label，错误用 aria-invalid 与 aria-describedby 指向错误文本，提交失败写入 alert 区域。",
    "主题是 radiogroup，方向键在选项间移动；渠道是纵向 tablist，上下方向键与 Home/End 切换。",
    "成功态标题获得焦点，重置换回表单后焦点回到姓名字段；办公室开放状态同时用圆点与文字。",
  ],
} satisfies ItemDocs;
