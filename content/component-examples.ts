import generatedExamples from "@/content/generated/component-examples.json";

export interface ComponentCodeExample {
  filename: string;
  summary: string;
  note: string;
  code: string;
}

type ComponentExampleMap = Record<string, Record<string, ComponentCodeExample>>;

const ITEMS = (generatedExamples as { items: ComponentExampleMap }).items;

/** 取某个组件的全部完整示例；key 是 preview demo 名。 */
export function componentCodeExamplesFor(name: string): Record<string, ComponentCodeExample> | undefined {
  return ITEMS[name];
}

/** 取组件的主示例；没有指定 demo 时使用 demo 文件中的第一个。 */
export function componentCodeExampleFor(name: string, demo?: string): ComponentCodeExample | undefined {
  const examples = ITEMS[name];
  if (!examples) return undefined;
  if (demo) return examples[demo];
  return Object.values(examples)[0];
}
