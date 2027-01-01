import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { assessPageTranslationHealth } from "../content/i18n/health.ts";
import { LOCALES } from "../lib/i18n/config.ts";
import { messageCoverage } from "../lib/i18n/messages.ts";

const snapshotFile =
  process.env.UIORA_I18N_HEALTH_FILE ?? "content/i18n/health-snapshots.json";
let snapshots = [];

if (existsSync(snapshotFile)) {
  const data = JSON.parse(await readFile(snapshotFile, "utf8"));
  if (!Array.isArray(data)) {
    throw new Error(`${snapshotFile} 必须包含翻译健康度数组`);
  }
  snapshots = data;
}

for (const locale of LOCALES) {
  const coverage = messageCoverage(locale);
  const percent = Math.round(coverage.ratio * 1000) / 10;
  console.log(
    `${locale}: UI 文案 ${coverage.translated}/${coverage.total} (${percent}%)`,
  );
}

const assessments = snapshots.map((snapshot) =>
  assessPageTranslationHealth(snapshot, new Date()),
);
for (const assessment of assessments.filter((entry) => entry.alert)) {
  const percent = Math.round(assessment.fallbackRatio * 1000) / 10;
  console.warn(
    `[i18n alert] ${assessment.locale} ${assessment.path}: ${percent}% 单元回退源文，已超过复核期限 ${assessment.overdueDays.toFixed(1)} 天；负责人 ${assessment.owner}，请补齐或人工决定是否撤下已发布翻译。`,
  );
}

console.log(
  `i18n 健康度快照 ${assessments.length} 个，告警 ${assessments.filter((entry) => entry.alert).length} 个。本命令不修改 SEO 状态。`,
);
