/**
 * 文档覆盖校验（生成后校验）
 * ---------------------------------------------------------------------------
 * registry 自身的一致性由 uiora 仓库的 check:registry 负责；本脚本只管站点侧：
 * 1. 每个 registry:ui 组件在 content/props.data.ts、content/a11y.ts 与
 *    components/site/examples/ 中都必须有文案条目；
 * 2. 文案里的 prop 必须能在源码签名中找到（Props 接口删除字段时这里会失败）；
 * 3. 每个示例的代码都必须来自 content/generated/examples.json（渲染树序列化）。
 *
 *   npm run check:content
 */
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import ts from "typescript";
import { a11y } from "../content/a11y.ts";
import { a11yEn } from "../content/a11y.en.ts";
import { props as documentedProps } from "../content/props.data.ts";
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
    readFile(path.join(ROOT, "content", "props.data.ts"), "utf8"),
    readFile(path.join(ROOT, "content", "a11y.ts"), "utf8"),
    readFile(path.join(ROOT, "components", "site", "examples.tsx"), "utf8"),
    ...exampleFiles.map((name) => readFile(path.join(examplesDir, name), "utf8")),
  ]);
  propsSource = props;
  a11ySource = a11y;
  examplesSource = [barrel, ...parts].join("\n");
} catch (error) {
  console.error("无法读取 content/props.data.ts、content/a11y.ts 或 components/site/examples/。");
  throw error;
}

for (const item of components) {
  const entry = new RegExp(`\\n  "?${item.name}"?: \\[`);
  if (!entry.test(propsSource)) {
    fail(`${item.name}: content/props.data.ts 缺少 props.${item.name}`);
  }
  if (!entry.test(a11ySource)) {
    fail(`${item.name}: content/a11y.ts 缺少 a11y.${item.name}`);
  }
  if (!entry.test(examplesSource)) {
    fail(`${item.name}: components/site/examples.tsx 缺少 EXAMPLE.${item.name}`);
  }
}

// ---------------------------------------------------------------------------
// 生成数据：Props 签名与示例代码
// ---------------------------------------------------------------------------
async function readGenerated(name) {
  try {
    return JSON.parse(await readFile(path.join(ROOT, "content", "generated", name), "utf8"));
  } catch {
    fail(`content/generated/${name} 不存在，请运行 npm run generate:docs。`);
    return { items: {} };
  }
}

const generatedProps = await readGenerated("props.json");
const generatedExamples = await readGenerated("examples.json");

for (const item of components) {
  const generated = generatedProps.items?.[item.name];
  if (!generated) {
    fail(`${item.name}: content/generated/props.json 缺少该组件的签名。`);
    continue;
  }
  if (generated.props.length === 0) {
    fail(`${item.name}: 源码中没有可提取的 Props（检查 Props 接口是否导出）。`);
  }
}

/** 收集某个组件所有 Props 接口的成员名，供文案行与源码签名对账。 */
function memberNames(item) {
  const interfaces = generatedProps.items?.[item.name]?.interfaces ?? {};
  const names = new Set();
  let hasHeritage = false;
  for (const entry of Object.values(interfaces)) {
    for (const member of entry.members ?? []) names.add(member.name);
    if ((entry.heritage ?? []).length > 0) hasHeritage = true;
  }
  return { names, hasHeritage };
}

const PASSTHROUGH_ROWS = new Set(["className", "style", "ref", "children", "key"]);

for (const [component, rows] of Object.entries(documentedProps)) {
  const item = components.find((entry) => entry.name === component);
  if (!item) {
    fail(`props.data.ts: 组件 ${component} 在 registry 中不存在。`);
    continue;
  }
  const { names, hasHeritage } = memberNames(item);
  for (const row of rows) {
    if (row.name.startsWith("...") || row.name.startsWith("…")) continue;
    if (PASSTHROUGH_ROWS.has(row.name)) continue;
    if (row.name.includes("(")) continue;
    // 单独一行说明某个导出类型（如 ToastOptions、BillingPrice），不是属性行。
    if (/^[A-Z][A-Za-z0-9]*$/.test(row.name)) continue;

    const composite = row.name.includes(" / ") || /[\s.·]/.test(row.name);
    const candidates = row.name
      .split(" / ")
      .flatMap((part) => {
        const trimmed = part.trim();
        const words = trimmed.split(/[\s.·]+/).filter(Boolean);
        return [trimmed, words.at(-1)].filter(Boolean);
      });
    const found = candidates.some((candidate) => names.has(candidate));
    if (found) continue;
    // 继承自 Radix / HTML 属性的行不在源码 own members 里，允许保留。
    if (hasHeritage) continue;
    // 子组件 / 组合行是人工分组，不在主接口签名中，缺失时不阻断发布。
    if (composite) continue;
    fail(`props.data.ts: ${component}.${row.name} 在最新源码签名中不存在（可能是删除了字段）。`);
  }
}

// 示例代码：每个示例引用的 demo 都必须在生成物里有对应代码。
function collectDemoReferences(source, fileName) {
  const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const references = [];
  const visit = (node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText(sourceFile) === "demo" && ts.isStringLiteral(node.initializer)) {
      // 找到所在示例对象，再向上找组件对象键。
      let current = node.parent;
      while (current && !ts.isArrayLiteralExpression(current)) current = current.parent;
      let list = current?.parent;
      while (list && !ts.isPropertyAssignment(list)) list = list.parent;
      const component = list?.name?.getText(sourceFile).replace(/^"|"$/g, "");
      if (component) references.push({ component, demo: node.initializer.text });
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return references;
}

const exampleFiles = (await readdir(examplesDir)).filter((name) => name.endsWith(".tsx"));
for (const file of exampleFiles) {
  const source = await readFile(path.join(examplesDir, file), "utf8");
  for (const reference of collectDemoReferences(source, file)) {
    const codes = generatedExamples.items?.[reference.component];
    if (!codes?.[reference.demo]) {
      fail(
        `${reference.component}: 示例「${reference.demo}」缺少生成代码，请确认 uiaro/preview/demos/${reference.component}.tsx 导出了同名演示并重新运行 npm run generate:docs。`,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 英文覆盖层一致性校验。
// Phase 0 起覆盖层允许为空：解析时逐条回退中文，因此空覆盖不算失败。
// 只在「结构对不上」时报错：未知组件、未知 prop、空字符串、可访问性条目数不匹配。
// ---------------------------------------------------------------------------
const zhPropNames = new Map(
  Object.entries(documentedProps).map(([component, rows]) => [component, new Set(rows.map((row) => row.name))]),
);

let propRowsTotal = 0;
for (const rows of Object.values(documentedProps)) propRowsTotal += rows.length;
let propRowsCovered = 0;

for (const [component, overrides] of Object.entries(propsEn)) {
  const names = zhPropNames.get(component);
  if (!names) {
    fail(`props.en.ts: 组件 ${component} 在 content/props.data.ts 中不存在。`);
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
  `生成数据: Props ${Object.keys(generatedProps.items ?? {}).length} 个组件，示例代码 ${Object.keys(generatedExamples.items ?? {}).length} 个组件。`,
);
console.log(
  `英文覆盖层（缺失回退中文）：Props ${propRowsCovered}/${propRowsTotal} 条，可访问性 ${a11yComponentsCovered}/${components.length} 个组件。`,
);
