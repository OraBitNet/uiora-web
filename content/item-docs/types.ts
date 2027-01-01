export type Locale = "zh" | "en";

/**
 * 人工 Props 文档只记录展示分组和说明。类型与默认值以组件源码为准；只有
 * 分组行或源码无法提取的行才提供 `type`，只有源码默认值无法表达展示含义
 * 时才保留 `defaultNote`。
 */
export interface PropDoc {
  name: string;
  description: string;
  type?: string;
  defaultNote?: string;
}

export interface ItemDocs {
  props?: PropDoc[];
  a11y?: string[];
  en?: {
    props?: Record<string, string>;
    a11y?: string[];
  };
}

export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface GeneratedProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
}

export interface GeneratedMember {
  name: string;
  type: string;
  optional?: boolean;
  description?: string;
}

export interface GeneratedProps {
  typeName: string | null;
  props: GeneratedProp[];
  interfaces: Record<string, { members: GeneratedMember[]; heritage: string[] }>;
}

export interface ResolvedItemDocs {
  props: PropRow[];
  a11y: string[];
}

export interface LoadedItemDocs {
  zh: ResolvedItemDocs;
  en: ResolvedItemDocs;
}
