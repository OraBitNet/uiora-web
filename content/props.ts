/**
 * Props 表数据
 * ---------------------------------------------------------------------------
 * 类型的唯一事实来源是组件源码：`content/generated/props.json` 由
 * `scripts/generate-docs.mjs` 用 TypeScript Compiler API 提取（属性名、类型、
 * 必填性、默认值与 JSDoc）。`content/props.data.ts` 只保留人工撰写的说明与
 * 分组方式，作为展示层覆盖：源码里新增的属性会自动出现在表格末尾。
 */
import generatedJson from "./generated/props.json";
import { props as documented } from "./props.data";

export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

interface GeneratedProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
}

interface GeneratedMember {
  name: string;
  type: string;
  optional?: boolean;
  description?: string;
}

interface GeneratedItem {
  typeName: string | null;
  props: GeneratedProp[];
  interfaces: Record<string, { members: GeneratedMember[]; heritage: string[] }>;
}

const generated = (generatedJson as { items: Record<string, GeneratedItem> }).items;

function partsOf(name: string): string[] {
  return name.split(" / ").map((part) => part.trim());
}

function covers(rowName: string, propName: string): boolean {
  return rowName === propName || partsOf(rowName).includes(propName);
}

function buildRows(component: string): PropRow[] {
  const rows = (documented[component] ?? []).map((row) => ({ ...row }));
  const generatedRows = generated[component]?.props ?? [];
  const covered = new Set<string>();

  for (const row of rows) {
    const exact = generatedRows.find((prop) => prop.name === row.name);
    if (exact) {
      row.type = exact.type;
      if (exact.defaultValue !== undefined) row.defaultValue = exact.defaultValue;
      covered.add(exact.name);
      continue;
    }
    for (const prop of generatedRows) {
      if (covers(row.name, prop.name)) covered.add(prop.name);
    }
  }

  for (const prop of generatedRows) {
    if (covered.has(prop.name)) continue;
    const documentedGroup = rows.find((row) => covers(row.name, prop.name));
    rows.push({
      name: prop.name,
      type: prop.type,
      ...(prop.defaultValue !== undefined ? { defaultValue: prop.defaultValue } : {}),
      description:
        documentedGroup?.description ||
        prop.description ||
        "源码中未写 JSDoc；类型与默认值来自最新一次构建。",
    });
  }

  return rows;
}

export const props: Record<string, PropRow[]> = Object.fromEntries(
  Object.keys(generated).map((component) => [component, buildRows(component)]),
);
