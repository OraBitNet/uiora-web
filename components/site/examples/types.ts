import type { ReactNode } from "react";

export interface Example {
  title: string;
  node: ReactNode;
  code: string;
  block?: boolean;
  /** 图表演示使用独立画布：外层留白、锁定最小高度，与代码块分离。 */
  canvas?: boolean;
  /** 使用带 Preview/Code 标签栏、尺寸切换与全屏的外骨骼画布（代码作为 Code 标签展示）。 */
  shell?: boolean;
}
