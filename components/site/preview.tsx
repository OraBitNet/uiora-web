import type { ReactNode } from "react";

export function Preview({
  children,
  block = false,
  canvas = false,
}: {
  children: ReactNode;
  block?: boolean;
  canvas?: boolean;
}) {
  if (canvas) {
    return (
      <div className="s-preview-chart">
        <div className="s-demo-canvas">{children}</div>
      </div>
    );
  }

  return (
    <div className={block ? "s-preview s-preview-block" : "s-preview"}>
      {children}
    </div>
  );
}