"use client";

import { CopyButton } from "@/components/uiora/copy-button/copy-button";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { ExampleBody, getExamples } from "./examples";
import { Preview } from "./preview";

/** 预览：首个示例放进带 Preview/Code 标签栏的外骨骼画布。 */
export function ComponentPreview({ slug }: { slug: string }) {
  const first = getExamples(slug)?.[0];
  if (!first) return null;

  return (
    <Preview shell canvas={first.canvas} code={first.code}>
      <ExampleBody slug={slug} example={first} />
    </Preview>
  );
}

/** 用法：把导入语句与首个示例合成一个代码块，避免读成两段互不相关的代码。 */
export function ComponentUsage({
  slug,
  importSnippet,
}: {
  slug: string;
  importSnippet?: string | null;
}) {
  const first = getExamples(slug)?.[0];
  if (!first) return null;
  const code = importSnippet ? `${importSnippet}\n\n${first.code}` : first.code;
  return <CodeBlock code={code} language="tsx" filename="example.tsx" />;
}

/** 示例：与 Arc 一致，只展示可直接复制的代码块，不再重复渲染预览。 */
export function ComponentExamples({ slug }: { slug: string }) {
  const examples = getExamples(slug)?.slice(1) ?? [];

  if (examples.length === 0) {
    return (
      <p className="s-small">
        这个组件只有一组示例，已在上方的预览与用法中展示。
      </p>
    );
  }

  return (
    <div className="s-stack">
      {examples.map((example) => (
        <div key={example.title} className="s-stack-tight">
          <h3 className="s-example-title">{example.title}</h3>
          <CodeBlock code={example.code} language="tsx" filename="example.tsx" />
        </div>
      ))}
    </div>
  );
}

/** 复制页面：把整份组件文档拼成 Markdown 放进剪贴板。 */
export function CopyPageButton({ markdown }: { markdown: string }) {
  return <CopyButton value={markdown} label="复制页面" variant="outline" />;
}