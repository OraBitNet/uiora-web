import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CopyPageButton } from "@/components/site/component-sections";
import { registryItemUrl } from "@/lib/config";

export function PageActions({ markdown, name }: { markdown: string; name: string }) {
  return (
    <div className="s-page-actions">
      <CopyPageButton markdown={markdown} />
      <Link
        className="s-page-action"
        href={registryItemUrl(name)}
        target="_blank"
        rel="noreferrer"
      >
        查看源码
        <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.75} />
      </Link>
    </div>
  );
}
