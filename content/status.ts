import type { RegistryStatus } from "@/content/generated/registry";

type StatusMeta = {
  label: string;
  tone: "success" | "info" | "warning";
  description: string;
};

/**
 * 成熟度只表达可验证程度，不代表功能多少：
 * stable 有 a11y 与键盘测试；beta 可用但覆盖仍在补齐；experimental 接口可能调整。
 */
export const STATUS_META: Record<RegistryStatus, StatusMeta> = {
  stable: {
    label: "Stable",
    tone: "success",
    description: "a11y 与键盘测试已覆盖",
  },
  beta: {
    label: "Beta",
    tone: "info",
    description: "可用，测试与文档覆盖仍在补齐",
  },
  experimental: {
    label: "Experimental",
    tone: "warning",
    description: "接口可能调整，采用前先评估",
  },
};

export function statusMeta(status: RegistryStatus): StatusMeta {
  return STATUS_META[status];
}
