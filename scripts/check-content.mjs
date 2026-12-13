/**
 * 文档覆盖校验
 * ---------------------------------------------------------------------------
 * registry 自身的一致性由 uiora 仓库的 check:registry 负责；本脚本只管站点侧：
 * 每个 registry:ui 组件在 content/props.ts、content/a11y.ts 与
 * components/site/examples.tsx 中都必须有条目，避免上线后详情页缺内容。
 *
 *   npm run check:content
 */
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { a11y } from "../content/a11y.ts";
import { a11yEn } from "../content/a11y.en.ts";
import { props } from "../content/props.ts";
import { propsEn } from "../content/props.en.ts";
import { registry } from "../content/generated/registry.ts";

const ROOT = process.cwd();
const problems = [];
const fail = (message) => problems.push(message);

const components = registry.filter((item) => item.type === "registry:ui");

if (components.length === 0) {
  fail("registry 中没有 registry:ui 条目，请先确认 registry/ 已正确同步。");
}

let propsSource = "";
let a11ySource = "";
let examplesSource = "";

// 示例按组件分类拆分在 components/site/examples/，入口 examples.tsx 只负责汇总。
const examplesDir = path.join(ROOT, "components", "site", "examples");

try {
  const exampleFiles = (await readdir(examplesDir)).filter((name) => name.endsWith(".tsx"));
  const [props, a11y, barrel, ...parts] = await Promise.all([
    readFile(path.join(ROOT, "content", "props.ts"), "utf8"),
    readFile(path.join(ROOT, "content", "a11y.ts"), "utf8"),
    readFile(path.join(ROOT, "components", "site", "examples.tsx"), "utf8"),
    ...exampleFiles.map((name) => readFile(path.join(examplesDir, name), "utf8")),
  ]);
  propsSource = props;
  a11ySource = a11y;
  examplesSource = [barrel, ...parts].join("\n");
} catch (error) {
  console.error("无法读取 content/props.ts、content/a11y.ts 或 components/site/examples/。");
  throw error;
}

for (const item of components) {
  const entry = new RegExp(`\\n  "?${item.name}"?: \\[`);
  if (!entry.test(propsSource)) {
    fail(`${item.name}: content/props.ts 缺少 props.${item.name}`);
  }
  if (!entry.test(a11ySource)) {
    fail(`${item.name}: content/a11y.ts 缺少 a11y.${item.name}`);
  }
  if (!entry.test(examplesSource)) {
    fail(`${item.name}: components/site/examples.tsx 缺少 EXAMPLE.${item.name}`);
  }
}

// 英文覆盖层一致性校验。
// Phase 0 起覆盖层允许为空：解析时逐条回退中文，因此空覆盖不算失败。
// 只在「结构对不上」时报错：未知组件、未知 prop、空字符串、可访问性条目数不匹配。
const zhPropNames = new Map(
  Object.entries(props).map(([component, rows]) => [component, new Set(rows.map((row) => row.name))]),
);

let propRowsTotal = 0;
for (const rows of Object.values(props)) propRowsTotal += rows.length;
let propRowsCovered = 0;

for (const [component, overrides] of Object.entries(propsEn)) {
  const names = zhPropNames.get(component);
  if (!names) {
    fail(`props.en.ts: 组件 ${component} 在 content/props.ts 中不存在。`);
    continue;
  }
  for (const [propName, text] of Object.entries(overrides)) {
    if (!names.has(propName)) {
      fail(`props.en.ts: ${component}.${propName} 在中文 Props 源中不存在。`);
    } else if (typeof text !== "string" || text.trim() === "") {
      fail(`props.en.ts: ${component}.${propName} 的英文说明为空。`);
    } else {
      propRowsCovered += 1;
    }
  }
}

let a11yComponentsCovered = 0;
for (const [component, entries] of Object.entries(a11yEn)) {
  const zh = a11y[component];
  if (!zh) {
    fail(`a11y.en.ts: 组件 ${component} 在 content/a11y.ts 中不存在。`);
    continue;
  }
  if (!Array.isArray(entries) || entries.length !== zh.length) {
    fail(
      `a11y.en.ts: ${component} 条目数 ${Array.isArray(entries) ? entries.length : 0} 与中文源 ${zh.length} 不一致（覆盖按整组生效，需补齐或删除）。`,
    );
  } else {
    a11yComponentsCovered += 1;
  }
}

if (problems.length > 0) {
  console.error(
    `文档覆盖校验失败：\n${problems.map((problem) => `  - ${problem}`).join("\n")}`,
  );
  process.exit(1);
}

console.log(`文档覆盖 OK: ${components.length} 个组件均有 Props、可访问性与示例。`);
console.log(
  `英文覆盖层（缺失回退中文）：Props ${propRowsCovered}/${propRowsTotal} 条，可访问性 ${a11yComponentsCovered}/${components.length} 个组件。`,
);
