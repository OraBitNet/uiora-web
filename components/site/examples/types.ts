import type { ReactNode } from "react";

export interface Example {
  title: string;
  node: ReactNode;
  code: string;
  block?: boolean;
  /** 图表演示使用独立画布：外层留白、锁定最小高度，与代码块分离。 */
  canvas?: boolean;
}
