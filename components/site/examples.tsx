import generatedExamples from "@/content/generated/examples.json";
import type { RegistryPreview } from "@/content/generated/registry";
import { componentCodeExamplesFor } from "@/content/component-examples";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { Preview } from "./preview";
import { RemotePreview } from "./remote-preview";
import { buttonsExamples } from "./examples/buttons";
import { inputsExamples } from "./examples/inputs";
import { selectorsExamples } from "./examples/selectors";
import { slidersExamples } from "./examples/sliders";
import { pickersExamples } from "./examples/pickers";
import { editorsExamples } from "./examples/editors";
import { navigationExamples } from "./examples/navigation";
import { expandExamples } from "./examples/expand";
import { overlaysExamples } from "./examples/overlays";
import { messagesExamples } from "./examples/messages";
import { progressExamples } from "./examples/progress";
import { avatarsExamples } from "./examples/avatars";
import { cardsExamples } from "./examples/cards";
import { chartsExamples } from "./examples/charts";
import { tablesExamples } from "./examples/tables";
import { activityExamples } from "./examples/activity";
import { mediaExamples } from "./examples/media";
import { textEffectsExamples } from "./examples/text-effects";
import { systemExamples } from "./examples/system";
import { interactiveLibraryExamples } from "./examples/interactive-library";
import { aiExamples } from "./examples/ai";
import type { Example } from "./examples/types";

const EXAMPLES: Record<string, Example[]> = {
  ...buttonsExamples,
  ...inputsExamples,
  ...selectorsExamples,
  ...slidersExamples,
  ...pickersExamples,
  ...editorsExamples,
  ...navigationExamples,
  ...expandExamples,
  ...overlaysExamples,
  ...messagesExamples,
  ...progressExamples,
  ...avatarsExamples,
  ...cardsExamples,
  ...chartsExamples,
  ...tablesExamples,
  ...activityExamples,
  ...mediaExamples,
  ...textEffectsExamples,
  ...systemExamples,
  ...interactiveLibraryExamples,
  ...aiExamples,
};

const EXAMPLE_CODE = (generatedExamples as {
  items: Record<string, Record<string, string>>;
}).items;

/**
 * 示例代码以预览包的渲染树为准：`content/generated/examples.json` 由
 * scripts/generate-docs.mjs 从 `uiora/preview/demos/<name>.tsx` 序列化生成，
 * 这里只按 demo 名取用，避免代码块与真实渲染节点漂移。
 */
export function getExamples(slug: string): Example[] | undefined {
  const fullExamples = componentCodeExamplesFor(slug);
  const examples = EXAMPLES[slug];
  if (!examples) {
    if (!fullExamples) {
      const codes = EXAMPLE_CODE[slug];
      if (!codes) return undefined;
      return Object.entries(codes).map(([demo, code]) => ({
        title: demo === "Default" ? "默认" : demo,
        demo,
        code,
      }));
    }
    return Object.entries(fullExamples).map(([demo, example], index) => ({
      title: index === 0 ? "默认" : demo,
      demo,
      code: example.code,
      filename: example.filename,
      summary: example.summary,
      note: example.note,
    }));
  }
  return examples.map((example) => {
    const fullExample = example.demo ? fullExamples?.[example.demo] : undefined;
    if (fullExample) {
      return {
        ...example,
        code: fullExample.code,
        filename: fullExample.filename,
        summary: fullExample.summary,
        note: fullExample.note,
      };
    }
    if (example.shell && example.code) {
      return example;
    }
    const code = example.demo ? EXAMPLE_CODE[slug]?.[example.demo] : undefined;
    return code ? { ...example, code } : example;
  });
}

/** 演示要么来自预编译包，要么是站点内联节点；两种形态共用同一套画布。 */
export function ExampleBody({
  slug,
  example,
  preview,
}: {
  slug: string;
  example: Example;
  preview?: RegistryPreview;
}) {
  if (example.demo) {
    return <RemotePreview entry={slug} demo={example.demo} preview={preview} />;
  }
  return <>{example.node}</>;
}

export function Examples({ slug, preview }: { slug: string; preview?: RegistryPreview }) {
  const examples = getExamples(slug);

  if (!examples) {
    return null;
  }

  return (
    <div className="s-stack">
      {examples.map((example) => (
        <div key={example.title} className="s-stack-tight">
          <h2 className="s-h3">{example.title}</h2>
          <div>
            <Preview
              block={example.block}
              canvas={example.canvas}
              definition={example.shell && example.demo ? {
                slug,
                title: example.title,
                demo: example.demo,
                preview,
                canvas: example.canvas,
                shell: example.shell,
                strategy: preview?.strategy ?? "inline",
              } : undefined}
              code={example.code}
              filename={example.filename}
              note={example.note}
            >
              {example.shell ? example.node : <ExampleBody slug={slug} example={example} preview={preview} />}
            </Preview>
            {example.shell ? null : <CodeBlock code={example.code} />}
          </div>
        </div>
      ))}
    </div>
  );
}
