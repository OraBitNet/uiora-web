"use client";

import { CodeBlock } from "./code-block";
import { Preview } from "./preview";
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
};

export function getExamples(slug: string): Example[] | undefined {
  return EXAMPLES[slug];
}

export function Examples({ slug }: { slug: string }) {
  const examples = EXAMPLES[slug];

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
              shell={example.shell}
              code={example.code}
            >
              {example.node}
            </Preview>
            {example.shell ? null : <CodeBlock code={example.code} />}
          </div>
        </div>
      ))}
    </div>
  );
}
