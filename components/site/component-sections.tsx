"use client";

import { CopyButton } from "@/components/uiora/copy-button/copy-button";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import type { RegistryPreview } from "@/content/generated/registry";
import { ExampleBody, getExamples } from "./examples";
import { Preview } from "./preview";

/** 预览：首个示例放进带 Preview/Code 标签栏的外骨骼画布。 */
export function ComponentPreview({
  slug,
  preview,
}: {
  slug: string;
  preview?: RegistryPreview;
}) {
  const first = getExamples(slug)?.[0];
  if (!first) return null;

  return (
    <Preview shell canvas={first.canvas} code={first.code} filename={first.filename}>
      <ExampleBody slug={slug} example={first} preview={preview} />
    </Preview>
  );
}

/** 用法：把导入语句与首个示例合成一个代码块，避免读成两段互不相关的代码。 */
export function ComponentUsage({
  slug,
  importSnippet,
  code: codeOverride,
  codeInPreview = false,
}: {
  slug: string;
  importSnippet?: string | null;
  /** 区块的完整示例可以提供一段更贴近真实接入的用法，覆盖生成的首个示例。 */
  code?: string;
  /** 区块的完整示例在预览的 Code 标签中，没有独立「代码」区。 */
  codeInPreview?: boolean;
}) {
  const first = getExamples(slug)?.[0];
  if (!first && !codeOverride) return null;
  if (!codeOverride && importSnippet) {
    return (
      <>
        <CodeBlock code={importSnippet} language="tsx" filename="import.tsx" />
        <p className="s-small">
          {codeInPreview
            ? "完整可运行示例见上方预览的 Code 标签，包含数据、状态与事件处理。"
            : "完整可运行示例见本页「代码」区，包含数据、状态与事件处理。"}
        </p>
      </>
    );
  }
  const source = codeOverride ?? first?.code ?? "";
  const code = importSnippet ? `${importSnippet}\n\n${source}` : source;
  return <CodeBlock code={code} language="tsx" filename="example.tsx" />;
}

/** 示例：与 Arc 一致，只展示可直接复制的代码块，不再重复渲染预览。 */
export function ComponentExamples({
  slug,
  codeInPreview = false,
}: {
  slug: string;
  /** 区块的完整示例在预览的 Code 标签中，空示例提示需要指向那里。 */
  codeInPreview?: boolean;
}) {
  const examples = getExamples(slug)?.slice(1) ?? [];

  if (examples.length === 0) {
    return (
      <p className="s-small">
        {codeInPreview
          ? "这个组件只有一组示例，已在上方预览的 Code 标签中展示。"
          : "这个组件只有一组示例，已在本页「代码」区展示。"}
      </p>
    );
  }

  return (
    <div className="s-stack">
      {examples.map((example) => (
        <div key={example.title} className="s-stack-tight">
          <h3 className="s-example-title">{example.title}</h3>
          <CodeBlock code={example.code} language="tsx" filename={example.filename ?? "example.tsx"} />
        </div>
      ))}
    </div>
  );
}

/** 代码：展示完整可运行示例、文件名与接入注意事项。 */
export function ComponentCode({ slug }: { slug: string }) {
  const example = getExamples(slug)?.[0];
  if (!example) return null;
  return (
    <>
      {example.summary ? <p className="s-body">{example.summary}</p> : null}
      <CodeBlock code={example.code} language="tsx" filename={example.filename ?? "example.tsx"} />
      {example.note ? <p className="s-small">{example.note}</p> : null}
    </>
  );
}

/** 复制页面：把整份组件文档拼成 Markdown 放进剪贴板。 */
export function CopyPageButton({ markdown }: { markdown: string }) {
  return <CopyButton value={markdown} label="复制页面" variant="outline" />;
}
