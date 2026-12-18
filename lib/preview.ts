import type { RegistryPreview } from "@/content/generated/registry";

/** 预览产物元数据与 registry 生成物共用一份类型，避免运行时再拉 index.json。 */
export type PreviewEntry = RegistryPreview;

export function previewUrl(
  file: string,
  revision?: string,
  base: "free" | "pro" = "free",
) {
  const prefix = base === "pro" ? "/preview/pro" : "/preview";
  return `${prefix}/${file}${revision ? `?v=${encodeURIComponent(revision)}` : ""}`;
}
