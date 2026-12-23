import type { ReactNode } from "react";

export interface Example {
  title: string;
  /** 站点内直接渲染的演示；与 demo 二选一。 */
  node?: ReactNode;
  /** 预编译预览包里的演示名；源码在 uiora 的 preview/demos。 */
  demo?: string;
  code: string;
  /** 完整示例的文件名，供 CodeBlock 展示。 */
  filename?: string;
  /** 完整示例的说明。 */
  summary?: string;
  /** 完整示例的接入注意事项。 */
  note?: string;
  block?: boolean;
  /** 图表演示使用独立画布：外层留白、锁定最小高度，与代码块分离。 */
  canvas?: boolean;
  standalone?: boolean;
  /** 使用带 Preview/Code 标签栏、尺寸切换与全屏的外骨骼画布（代码作为 Code 标签展示）。 */
  shell?: boolean;
}
