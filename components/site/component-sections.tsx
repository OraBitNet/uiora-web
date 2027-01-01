import { CopyButton } from "@/components/uiora/copy-button/copy-button";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import type { RegistryPreview } from "@/content/generated/registry";
import type { Locale } from "@/lib/i18n/config";
import { translatorFor } from "@/lib/i18n/server";
import { getExamples } from "./examples";
import { Preview } from "./preview";

/** 预览：首个演示放进带 Preview/Code 标签栏的外骨骼画布。 */
export function ComponentPreview({
  slug,
  title,
  preview,
}: {
  slug: string;
  title: string;
  preview?: RegistryPreview;
}) {
  const first = getExamples(slug)?.[0];
  if (!first) return null;

  return (
    <Preview
      block={first.block}
      canvas={first.canvas}
      definition={first.demo ? {
        slug, title, demo: first.demo, preview, canvas: first.canvas, shell: first.shell,
        strategy: preview?.strategy ?? "inline",
      } : undefined}
      code={first.code}
      filename={first.filename}
      note={first.note}
    >
      {first.node}
    </Preview>
  );
}

export function ComponentUsage({
  importSnippet,
  usage,
  locale,
}: {
  importSnippet: string | null;
  usage?: string;
  locale: Locale;
}) {
  const t = translatorFor(locale);
  if (!importSnippet) return null;
  const code = usage ?? importSnippet;
  return (
    <>
      <CodeBlock code={code} language="tsx" filename={usage ? "usage.tsx" : "import.tsx"} />
      {!usage ? <p className="s-small">{t("preview.fullExample")}</p> : null}
    </>
  );
}

/** 复制页面：把整份组件文档拼成 Markdown 放进剪贴板。 */
export function CopyPageButton({
  markdown,
  label,
}: {
  markdown: string;
  label: string;
}) {
  return <CopyButton value={markdown} label={label} variant="outline" />;
}
