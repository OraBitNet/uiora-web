import type { ReactNode } from "react";

export interface Example {
  title: string;
  node: ReactNode;
  code: string;
  block?: boolean;
}
