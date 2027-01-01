import type { RegistryKind } from "@/content/generated/registry";
import {
  generatedPropsLoaders,
  itemDocsLoaders,
} from "@/content/generated/item-docs";
import type {
  GeneratedProps,
  ItemDocs,
  LoadedItemDocs,
  Locale,
  PropDoc,
  PropRow,
  ResolvedItemDocs,
} from "./types";

interface DocumentedItem {
  kind: RegistryKind;
  name: string;
}

function partsOf(name: string): string[] {
  return name.split(" / ").map((part) => part.trim());
}

function covers(rowName: string, propName: string): boolean {
  return rowName === propName || partsOf(rowName).includes(propName);
}

function buildRows(documentation: PropDoc[], generated: GeneratedProps | null): PropRow[] {
  const generatedRows = generated?.props ?? [];
  const rows: PropRow[] = [];
  const covered = new Set<string>();

  for (const documentationRow of documentation) {
    const exact = generatedRows.find((prop) => prop.name === documentationRow.name);
    const row: PropRow = {
      name: documentationRow.name,
      type: exact?.type ?? documentationRow.type ?? "",
      description: documentationRow.description,
    };
    const defaultValue = exact?.defaultValue ?? documentationRow.defaultNote;
    if (defaultValue !== undefined) row.defaultValue = defaultValue;
    rows.push(row);

    if (exact) {
      covered.add(exact.name);
      continue;
    }
    for (const prop of generatedRows) {
      if (covers(documentationRow.name, prop.name)) covered.add(prop.name);
    }
  }

  for (const prop of generatedRows) {
    if (covered.has(prop.name)) continue;
    const documentedGroup = documentation.find((row) => covers(row.name, prop.name));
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

function resolveLocale(documentation: ItemDocs, rows: PropRow[], locale: Locale): ResolvedItemDocs {
  const zhA11y = documentation.a11y ?? [];
  if (locale === "zh") return { props: rows, a11y: zhA11y };

  const englishProps = documentation.en?.props ?? {};
  const englishA11y = documentation.en?.a11y;
  return {
    props: rows.map((row) => ({
      ...row,
      description: englishProps[row.name] ?? row.description,
    })),
    a11y: englishA11y && englishA11y.length === zhA11y.length ? englishA11y : zhA11y,
  };
}

/** 只加载当前条目的中英文人工文档和源码提取结果。 */
export async function loadItemDocs(item: DocumentedItem): Promise<LoadedItemDocs> {
  const key = `${item.kind}/${item.name}`;
  const manualLoader = itemDocsLoaders[key as keyof typeof itemDocsLoaders];
  const generatedLoader = generatedPropsLoaders[key as keyof typeof generatedPropsLoaders];
  const [manualModule, generatedModule] = await Promise.all([
    manualLoader ? manualLoader() : Promise.resolve(null),
    generatedLoader ? generatedLoader() : Promise.resolve(null),
  ]);
  const documentation = (manualModule?.default ?? {}) as ItemDocs;
  const generated = generatedModule?.default
    ? (generatedModule.default as unknown as GeneratedProps)
    : null;
  const rows = buildRows(documentation.props ?? [], generated);

  return {
    zh: resolveLocale(documentation, rows, "zh"),
    en: resolveLocale(documentation, rows, "en"),
  };
}

export async function resolveItemDocs(item: DocumentedItem, locale: Locale): Promise<ResolvedItemDocs> {
  return (await loadItemDocs(item))[locale];
}

export type {
  ItemDocs,
  LoadedItemDocs,
  Locale,
  PropDoc,
  PropRow,
  ResolvedItemDocs,
} from "./types";
