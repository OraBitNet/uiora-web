/**
 * 组件详情页的补充章节内容
 * ---------------------------------------------------------------------------
 * 承载详情页的「何时不要使用 / 键盘交互 / 动效 / 响应式 / 性能 / AI 说明」。
 * 按组件 slug 索引，缺省字段对应章节不渲染，也不会出现在右侧目录里。
 * 文案按分类拆分在 content/details/part-*.ts，这里只负责汇总。
 */
import { detailsA } from "./details/part-a";
import { detailsB } from "./details/part-b";
import { detailsC } from "./details/part-c";
import { detailsD } from "./details/part-d";
import { detailsE } from "./details/part-e";
import { detailsF } from "./details/part-f";
import { detailsG } from "./details/part-g";
import { detailsH } from "./details/part-h";
import { detailsI } from "./details/part-i";
import { detailsJ } from "./details/part-j";
import { detailsK } from "./details/part-k";
import { detailsL } from "./details/part-l";
import { detailsM } from "./details/part-m";
import { detailsN } from "./details/part-n";
import type { ComponentDetail } from "./details/types";

export type { ComponentDetail, KeyboardShortcut } from "./details/types";

export const details: Record<string, ComponentDetail> = {
  ...detailsA,
  ...detailsB,
  ...detailsC,
  ...detailsD,
  ...detailsE,
  ...detailsF,
  ...detailsG,
  ...detailsH,
  ...detailsI,
  ...detailsJ,
  ...detailsK,
  ...detailsL,
  ...detailsM,
  ...detailsN,
};

export function getDetail(slug: string): ComponentDetail | undefined {
  return details[slug];
}
