import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";

/** Pro 条目的统一解锁引导：不渲染任何源码、用法或安装命令。 */
export function ProUnlock({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`s-pro-unlock${compact ? " s-pro-unlock-compact" : ""}`}>
      <span className="s-pro-unlock-icon" aria-hidden="true">
        <Lock size={compact ? 15 : 18} strokeWidth={1.75} />
      </span>
      <div className="s-pro-unlock-copy">
        <p className="s-pro-unlock-title">需要 Pro 访问</p>
        <p className="s-pro-unlock-desc">
          解锁后可获取完整源码、用法与安装命令。
        </p>
      </div>
      <Link className="s-page-action" href="/account/pro-access">
        获取 Pro 访问
        <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.75} />
      </Link>
    </div>
  );
}
