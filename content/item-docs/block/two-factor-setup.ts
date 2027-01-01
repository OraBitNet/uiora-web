import type { ItemDocs } from "../types";

export default {
  a11y: [
    "二维码图片有描述性 alt，密钥以可复制文本给出；验证码输入是带标签的 group，错误通过 role=\"alert\" 播报。",
    "六位验证码支持左右方向键、Backspace、Delete 与粘贴；复制、下载、上一步、继续都是原生按钮。",
    "验证成功与备份码保存状态通过实时区域播报；备份码表格有列标题，下载按钮给出文件名。",
    "reduced motion 下二维码面板与对勾形变直接切换，不播放收束动画。",
  ],
} satisfies ItemDocs;
