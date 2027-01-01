import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { createTranslator } from "use-intl/core";
import { CORE_CONTENT_OWNERS } from "../content/i18n/ownership.ts";
import { assessPageTranslationHealth } from "../content/i18n/health.ts";
import { localizedPublicationState } from "../content/i18n/publication.ts";
import {
  resolveContent,
  sourceDigest,
} from "../content/i18n/translations.ts";
import {
  UNIT_ID_PATTERN,
  validateUnitRegistry,
} from "../content/i18n/unit-ids.ts";
import {
  LOCALE_CONFIG,
  LOCALES,
  SOURCE_LOCALE,
  localePath,
  stripLocale,
} from "../lib/i18n/config.ts";
import {
  MESSAGES,
  messageCoverage,
  messagesFor,
} from "../lib/i18n/messages.ts";

const problems = [];
const reports = [];
const fail = (message) => problems.push(message);

function leaves(messages, prefix = "") {
  return Object.entries(messages).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? [{ path, value }] : leaves(value, path);
  });
}

const sourceLeaves = leaves(MESSAGES[SOURCE_LOCALE]);
const numericVariables = new Set([
  "ai",
  "blocks",
  "components",
  "count",
  "days",
  "screens",
]);

for (const locale of LOCALES) {
  const coverage = messageCoverage(locale);
  if (coverage.translated !== coverage.total) {
    reports.push(
      `${locale}: ICU 消息覆盖 ${coverage.translated}/${coverage.total}，缺失项会回退源语言`,
    );
  }

  const translator = createTranslator({
    locale,
    messages: messagesFor(locale),
  });
  for (const { path, value } of leaves(MESSAGES[locale])) {
    const variables = new Set(
      [...value.matchAll(/\{([a-zA-Z][a-zA-Z0-9_]*)/g)].map(
        (match) => match[1],
      ),
    );
    const values = Object.fromEntries(
      [...variables].map((name) => [
        name,
        numericVariables.has(name) ? 1 : "Test",
      ]),
    );
    try {
      translator(path, values);
    } catch (error) {
      fail(`${locale}: ${path} 的 ICU 消息无效：${error.message}`);
    }
  }
}

for (const locale of LOCALES) {
  assert.equal(localePath(locale, "/"), `/${locale}`);
  assert.equal(localePath(locale, "/docs/ai"), `/${locale}/docs/ai`);
  assert.equal(stripLocale(`/${locale}/docs/ai`), "/docs/ai");
  assert.equal(stripLocale(`/${locale}`), "/");
  assert.equal(LOCALE_CONFIG[locale].htmlLang, locale);
  assert(LOCALE_CONFIG[locale].openGraphLocale.length > 0);
}

for (const route of [
  "app/[locale]/layout.tsx",
  "app/[locale]/page.tsx",
  "app/[locale]/components/page.tsx",
  "app/[locale]/docs/page.tsx",
  "app/[locale]/changelog/page.tsx",
  "app/[locale]/not-found.tsx",
  "app/global-not-found.tsx",
  "app/(preview)/layout.tsx",
]) {
  await access(route).catch(() => fail(`缺少国际化路由文件 ${route}`));
}

for (const entry of CORE_CONTENT_OWNERS) {
  if (!entry.owner || entry.reviewWindowDays <= 0) {
    fail(`核心内容责任配置无效：${entry.path}`);
  }
}

const sourceBlocks = [
  { id: "overview", kind: "paragraph", text: "共享的源文。" },
  { id: "usage", kind: "heading", text: "使用方式" },
];
const digest = sourceDigest(sourceBlocks);
assert.equal(
  digest,
  sourceDigest([
    { id: "usage", kind: "heading", text: " 使用方式 " },
    { id: "overview", kind: "paragraph", text: "共享的源文。" },
  ]),
  "移动单元或空白变化不应改变源文指纹",
);
const current = resolveContent({
  unitId: "example",
  source: sourceBlocks,
  sourceLocale: "zh-CN",
  requestedLocale: "en",
  translation: {
    unitId: "example",
    locale: "en",
    sourceLocale: "zh-CN",
    sourceDigest: digest,
    status: "current",
    blocks: [{ id: "overview", kind: "paragraph", text: "Independent copy." }],
  },
});
assert.equal(current.fallback, false);
assert.equal(current.contentLocale, "en");
assert.equal(
  resolveContent({
    unitId: "example",
    source: [
      ...sourceBlocks,
      { id: "new", kind: "paragraph", text: "Changed." },
    ],
    sourceLocale: "zh-CN",
    requestedLocale: "en",
    translation: {
      unitId: "example",
      locale: "en",
      sourceLocale: "zh-CN",
      sourceDigest: digest,
      status: "current",
      blocks: [],
    },
  }).reason,
  "stale",
);
const missing = resolveContent({
  unitId: "example",
  source: sourceBlocks,
  sourceLocale: "zh-CN",
  requestedLocale: "en",
});
assert.equal(missing.reason, "missing");
assert.equal(missing.contentLocale, "zh-CN");

const published = localizedPublicationState("/");
assert.deepEqual(published.published, [...LOCALES]);
const sourceOnly = localizedPublicationState("/docs");
assert.deepEqual(sourceOnly.published, [SOURCE_LOCALE]);
assert.equal(sourceOnly.indexable("en"), false);

assert(UNIT_ID_PATTERN.test("docs.theming.override"));
assert(UNIT_ID_PATTERN.test("component.button.install"));
assert(!UNIT_ID_PATTERN.test("docs"));
assert(!UNIT_ID_PATTERN.test("Docs.Theming"));
assert(!UNIT_ID_PATTERN.test("docs..theming"));
assert.deepEqual(validateUnitRegistry(["docs.intro", "docs.theming"]), []);
assert(
  validateUnitRegistry(["docs.intro", "docs.intro"]).some((error) =>
    error.includes("碰撞"),
  ),
);
assert(
  validateUnitRegistry(["docs.intro"], new Set(["docs.intro"])).some((error) =>
    error.includes("退役"),
  ),
);

const alertAssessment = assessPageTranslationHealth(
  {
    path: "/",
    locale: "en",
    units: [
      { unitId: "home.hero", state: "fallback", fallbackSince: "2027-01-01" },
      { unitId: "home.faq", state: "fallback", fallbackSince: "2027-01-02" },
      { unitId: "home.closing", state: "current" },
    ],
  },
  new Date("2027-01-15T00:00:00Z"),
);
assert.equal(alertAssessment.alert, true);
assert.equal(alertAssessment.suggestedAction, "consider-manual-withdrawal");
assert.equal(localizedPublicationState("/").indexable("en"), true);
assert.equal(
  assessPageTranslationHealth(
    {
      path: "/",
      locale: "en",
      units: [
        { unitId: "home.hero", state: "fallback" },
        { unitId: "home.faq", state: "current" },
      ],
    },
    new Date("2027-01-15T00:00:00Z"),
  ).alert,
  false,
  "恰好 50% 回退不应越过告警阈值",
);

assert.equal(sourceLeaves.length > 0, true);
if (problems.length > 0) {
  throw new Error(`国际化检查失败：\n- ${problems.join("\n- ")}`);
}

console.log(
  `i18n checks passed: ${LOCALES.length} locales, ${sourceLeaves.length} ICU messages, ${CORE_CONTENT_OWNERS.length} owners`,
);
for (const report of reports) console.log(`i18n report: ${report}`);
