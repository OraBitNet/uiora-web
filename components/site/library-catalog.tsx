import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/site/docs-shell";
import { Badge } from "@/components/uiora/badge/badge";
import { libraryItems } from "@/content/generated/registry";
import type { RegistryKind } from "@/content/generated/registry";
import { statusMeta } from "@/content/status";

export function LibraryCatalog({
  kind,
  title,
  lede,
}: {
  kind: Extract<RegistryKind, "block" | "screen">;
  title: string;
  lede: string;
}) {
  const items = libraryItems.filter((item) => item.kind === kind);
  const basePath = kind === "block" ? "/blocks" : "/screens";

  return (
    <DocsShell>
      <div className="s-page-head">
        <div className="s-page-head-main">
          <h1 className="s-h1">{title}</h1>
          <p className="s-lede">{lede}</p>
          <p className="s-catalog-meta">
            <span className="s-catalog-meta-item">{items.length} 个{kind === "block" ? "区块" : "整屏"}</span>
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="s-body">第一批{kind === "block" ? "区块" : "整屏"}正在整理中。</p>
      ) : (
        <div className="s-catalog-grid">
          {items.map((item) => (
            <Link key={item.name} href={`${basePath}/${item.name}`} className="s-catalog-card">
              <span className="s-catalog-card-head">
                <span className="s-catalog-card-title">
                  <span className="s-catalog-card-name">{item.title}</span>
                  <Badge
                    size="sm"
                    pill
                    tone={statusMeta(item.status).tone}
                    title={statusMeta(item.status).description}
                  >
                    {statusMeta(item.status).label}
                  </Badge>
                  {item.tier === "pro" ? (
                    <Badge size="sm" pill tone="info">
                      Pro
                    </Badge>
                  ) : null}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="s-catalog-card-arrow"
                  size={14}
                  strokeWidth={1.8}
                />
              </span>
              <span className="s-catalog-card-desc">
                {item.descriptionZh ?? item.description}
              </span>
            </Link>
          ))}
        </div>
      )}
    </DocsShell>
  );
}
