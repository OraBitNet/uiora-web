import type { RegistryPreview, PreviewStrategy } from "@/content/generated/registry";

export interface PreviewDefinition {
  slug: string;
  title: string;
  demo: string;
  strategy: PreviewStrategy;
  preview?: RegistryPreview;
  canvas?: boolean;
  shell?: boolean;
}

/** 预览产物元数据与 registry 生成物共用一份类型，避免运行时再拉 index.json。 */
export type PreviewEntry = RegistryPreview;

export function previewUrl(
  file: string,
  revision?: string,
) {
  return `/preview/${file}${revision ? `?v=${encodeURIComponent(revision)}` : ""}`;
}
