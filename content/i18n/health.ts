import { CORE_CONTENT_OWNERS } from "./ownership.ts";
import type { Locale } from "../../lib/i18n/config.ts";

export const FALLBACK_ALERT_RATIO = 0.5;
export const FALLBACK_ALERT_GRACE_DAYS = 2;

export interface TranslationHealthUnit {
  unitId: string;
  state: "current" | "fallback";
  /** 当前单元开始回退源文的日期；缺省时不触发超时告警。 */
  fallbackSince?: string;
}

export interface PageTranslationHealthSnapshot {
  path: string;
  locale: Locale;
  units: readonly TranslationHealthUnit[];
}

export interface TranslationHealthAssessment {
  path: string;
  locale: Locale;
  owner?: string;
  unitCount: number;
  fallbackCount: number;
  fallbackRatio: number;
  reviewWindowDays?: number;
  overdueDays: number;
  alert: boolean;
  suggestedAction?: "prioritize-translation" | "consider-manual-withdrawal";
}

function daysSince(isoDate: string, now: Date): number | undefined {
  const changedAt = Date.parse(isoDate);
  if (!Number.isFinite(changedAt)) return undefined;
  return Math.max(0, (now.getTime() - changedAt) / 86_400_000);
}

/**
 * 只评估并给出告警，不修改 publication.ts 或 SEO 状态。
 * 编辑可以优先补齐译文，也可以明确从已发布集合撤下页面。
 */
export function assessPageTranslationHealth(
  snapshot: PageTranslationHealthSnapshot,
  now: Date,
): TranslationHealthAssessment {
  const owner = CORE_CONTENT_OWNERS.find((entry) => entry.path === snapshot.path);
  const unitCount = snapshot.units.length;
  const fallbackUnits = snapshot.units.filter(
    (unit) => unit.state === "fallback",
  );
  const fallbackCount = fallbackUnits.length;
  const fallbackRatio = unitCount === 0 ? 0 : fallbackCount / unitCount;
  const fallbackAgeDays = fallbackUnits
    .map((unit) =>
      unit.fallbackSince ? daysSince(unit.fallbackSince, now) : undefined,
    )
    .filter((days): days is number => days !== undefined);
  const oldestFallbackDays =
    fallbackAgeDays.length > 0 ? Math.max(...fallbackAgeDays) : 0;
  const overdueDays = owner
    ? Math.max(0, oldestFallbackDays - owner.reviewWindowDays)
    : 0;
  const alert = Boolean(
    owner &&
      unitCount > 0 &&
      fallbackRatio > FALLBACK_ALERT_RATIO &&
      overdueDays > FALLBACK_ALERT_GRACE_DAYS,
  );

  return {
    path: snapshot.path,
    locale: snapshot.locale,
    ...(owner ? { owner: owner.owner, reviewWindowDays: owner.reviewWindowDays } : {}),
    unitCount,
    fallbackCount,
    fallbackRatio,
    overdueDays,
    alert,
    ...(alert
      ? { suggestedAction: "consider-manual-withdrawal" as const }
      : {}),
  };
}
