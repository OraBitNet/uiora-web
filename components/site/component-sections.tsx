"use client";

import { CopyButton } from "@/components/uiora/copy-button/copy-button";
import { CodeBlock } from "./code-block";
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

/** 用法：首个示例的代码，配合安装章节的 import 一起读。 */
export function ComponentUsage({ slug }: { slug: string }) {
  const first = getExamples(slug)?.[0];
  if (!first) return null;
  return <CodeBlock code={first.code} language="tsx" />;
}

/** 示例：其余示例，保持各自的画布形态。 */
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
          <div>
            <Preview
              block={example.block}
              canvas={example.canvas}
              shell={example.shell}
              code={example.code}
            >
              <ExampleBody slug={slug} example={example} />
            </Preview>
            {example.shell ? null : <CodeBlock code={example.code} language="tsx" />}
          </div>
        </div>
      ))}
    </div>
  );
}

/** 复制页面：把整份组件文档拼成 Markdown 放进剪贴板。 */
export function CopyPageButton({ markdown }: { markdown: string }) {
  return <CopyButton value={markdown} label="复制页面" variant="outline" />;
}