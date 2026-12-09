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
import { registry } from "../registry/registry.ts";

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

if (problems.length > 0) {
  console.error(
    `文档覆盖校验失败：\n${problems.map((problem) => `  - ${problem}`).join("\n")}`,
  );
  process.exit(1);
}

console.log(`文档覆盖 OK: ${components.length} 个组件均有 Props、可访问性与示例。`);
