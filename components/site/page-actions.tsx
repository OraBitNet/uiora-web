import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CopyPageButton } from "@/components/site/component-sections";
import { registryItemUrl } from "@/lib/config";
import type { Locale } from "@/lib/i18n/config";
import { translatorFor } from "@/lib/i18n/server";

export function PageActions({
  markdown,
  name,
  locale,
}: {
  markdown: string;
  name: string;
  locale: Locale;
}) {
  const t = translatorFor(locale);
  return (
    <div className="s-page-actions">
      <CopyPageButton markdown={markdown} label={t("common.copyPage")} />
      <Link
        className="s-page-action"
        href={registryItemUrl(name)}
        target="_blank"
        rel="noreferrer"
      >
        {t("common.viewSource")}
        <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.75} />
      </Link>
    </div>
  );
}
