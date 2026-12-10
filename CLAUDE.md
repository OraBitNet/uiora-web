# CLAUDE.md

本文件是 uiora-web 仓库的开发约定，面向在该仓库中工作的 AI 与人类贡献者。开始修改前先读完本文；涉及 Next.js API 时，先读 `node_modules/next/dist/docs/` 中对应章节。

## 项目概览

本仓库是 uiora 的文档站与分发入口：

1. **文档站**：基于 Next.js App Router，展示组件、Props、示例、安装、主题与可访问性约定。
2. **分发接口**：`app/r/[name]/route.ts` 读取 registry 源码并内联返回，供 `npx shadcn@latest add @uiora/button` 使用。

组件源码、CSS Modules 与设计 token 不在本仓库，而在 [uiora](https://github.com/OraBitNet/uiora)；本仓库的 `registry/` 是通过 `npm run fetch:registry` 从线上产物（默认 `https://registry.orabit.net/r`）拉回来的**生成副本**，不再依赖本地 uiora 检出。

技术栈：

| 项 | 版本 / 选择 |
| --- | --- |
| 框架 | Next.js 16（App Router） |
| UI | React 19 + TypeScript 7（strict） |
| 图标 | lucide-react |
| 动效 | 由 registry 源码携带（Motion 与 CSS transition） |
| 样式 | 原生 CSS + CSS Modules + CSS 变量，**不使用 Tailwind** |
| Lint | Biome（只启用 lint，不启用格式化） |

## 常用命令

```bash
npm run fetch:registry  # 从线上 registry 产物拉取源码到 registry/（默认 registry.orabit.net）
npm run dev             # 启动站点，http://localhost:3000（predev 会先拉取）
npm run build           # 生产构建（prebuild 会先拉取）
npm run start           # 运行构建产物
npm run typecheck       # tsc --noEmit
npm run lint            # Biome lint
npm run check:registry-cache  # registry/ 与本地缓存产物是否一致（离线）
npm run check:content   # 每个组件都有 Props、可访问性与示例
npm run check           # 以上三项串联（precheck 会先拉取），提交前必须通过
```

调试 registry 输出：`http://localhost:3000/r/registry.json`（索引）、`http://localhost:3000/r/button.json`（单项）。开发组件时在 `.env.local` 写 `UIORA_REGISTRY_URL=http://127.0.0.1:8081`，指向 `uiaro/public` 的静态服务，`predev`/`prebuild`/`precheck` 会自动读取；CI 没有这个文件，仍用线上地址。

## 目录结构

```text
app/
  layout.tsx                  根布局：字体、主题脚本、页头页脚
  page.tsx                    首页
  globals.css                 全局入口：registry/uiora/foundation.css + site.css
  site.css                    站点样式（s- 前缀，不进 registry）
  components/page.tsx         组件总览
  components/[slug]/page.tsx  组件详情页
  docs/page.tsx               安装指南（Next.js + Vite）
  docs/theming/page.tsx       主题与 token
  docs/accessibility/page.tsx 可访问性约定
  design/page.tsx             设计 token 展示
  r/[name]/route.ts           registry JSON 动态接口
components/site/              站点专用组件，不对外分发
content/props.ts              各组件 Props 表格数据
content/a11y.ts               各组件可访问性说明
scripts/fetch-registry.mjs     从线上 registry 产物拉取源码与 registry.ts
scripts/check-content.mjs     文档覆盖校验
registry/                     生成物，已 gitignore，勿手工修改
```

## 心智模型

写任何代码前先接受这四条：

1. **registry 源码只读。** `registry/` 由 `npm run fetch:registry` 从线上产物生成，改动会被下一次拉取覆盖。组件行为、样式、API 的修改一律在 uiora 提交，本仓库只消费。
2. **`registry/registry.ts` 是唯一事实来源。** 侧边栏、组件总览、详情页、`/r/[name]` 都从它派生。不要在本仓库另建组件清单或手写分类。
3. **站点与库严格分离。** `components/site/**` 与 `app/site.css` 只服务站点；它们永远不会被用户安装，因此可以自由使用 `@/` 别名与站点类名。反过来，不要假设库源码能引用站点代码。
4. **文档五处同步的最后一环在本仓库。** 组件 API 变化时，`content/props.ts`、`content/a11y.ts`、`components/site/examples.tsx` 必须与 uiora 的 registry 条目同时更新，否则详情页会缺内容或展示过时代码。

## Next.js 16 与 React 19 注意事项

- **`params` 与 `searchParams` 是 Promise**，必须 `await`。参考 `app/components/[slug]/page.tsx`。
- Route Handler 使用标准 `Response.json()`，不要套旧版 `NextResponse` 习惯。
- App Router 默认服务端组件；服务端代码不要 import 进客户端组件。
- `app/r/[name]/route.ts` 读取磁盘上的 registry 源码，必须保持 `dynamic = "force-dynamic"`，否则构建期读不到内容。
- 使用不熟悉的 API 前，先查 `node_modules/next/dist/docs/`，不要凭记忆写旧版本写法。
- `next dev` 会自动向 `AGENTS.md` 写入/重写 Next 提示块。这些块是工具产物，不要删除或与工具对抗。

## 站点规范

- 默认使用服务端组件；只有需要 hooks、事件或浏览器 API 时加 `"use client"`（`theme-toggle`、`code-block`、`accent-picker`、`examples`）。
- 每个页面导出 `metadata`（title + description），详情页用 `generateMetadata`。
- 详情页通过 `generateStaticParams` 覆盖全部 `componentItems`；未知 slug 调用 `notFound()`。
- 文档分四类：安装（`/docs`）、主题（`/docs/theming`）、可访问性（`/docs/accessibility`）、组件详情；新增能力时补对应页面，并在页脚加入口。
- 导航与分类从 `registry.ts` 派生，不要在 `side-nav.tsx` 里手写组件列表。
- 文案统一中文、语气克制、句子完整；不使用 emoji，不使用营销式夸张表达。
- 代码示例优先用 `CodeBlock` / `InstallCommand` 渲染，保证可复制；`examples.tsx` 中 `code` 字符串必须与 `node` 实际渲染的代码一致。
- 站点标题与正文使用 `app/site.css` 内的 `--site-text-*` 展示阶；组件预览仍使用 `foundation.css` 的 `--text-*` 紧凑尺度。不要把展示阶写进 registry 副本。

## 样式规范

- 站点样式集中在 `app/site.css`，类名统一 `s-` 前缀；页面里尽量复用 `s-*` 类，内联 style 只用于一次性布局微调。
- 颜色、间距、字号、圆角、动效一律引用 `foundation.css` 的 token，不写十六进制颜色、任意字号与 `0.3s ease`。
- 深色模式与强调色只通过 token 生效：`html[data-theme="dark"]`、`html[data-accent="violet"]`，站点里不要写主题分支。
- 不使用 Tailwind 工具类。`components.json` 里的 tailwind 字段只是 shadcn CLI 的兼容元数据。
- 站点组件用 kebab-case 文件名：`hero-preview.tsx`、`code-block.tsx`。

## 同步与一致性

- `registry/.sync.json` 记录本次拉取的源地址、时间与 item 清单；排查"站点与组件不一致"时先看它。
- 构建与开发前一律走 `npm run fetch:registry`（`predev` / `prebuild` / `precheck` 已自动执行）；下载失败会回退到 `.registry-cache/`。
- `npm run check:registry-cache` 做离线比对；CI 中若出现"内容不同"，说明本地 `registry/` 已过期，重新拉取即可。
- 组件新增或删除后，先拉取，再补 `content/` 与 `examples.tsx`，最后跑 `npm run check`。

## 代码风格

- TypeScript strict，禁止 `any`、`@ts-ignore`、非空断言滥用；类型不确定时先收窄。
- 双引号、分号、2 空格缩进、尾随逗号；排版靠人工统一（Biome 只做 lint）。
- import 顺序：`react` → 第三方 → 内部导入；类型导入用 `import type`。
- 站点文案与代码注释用中文，解释"为什么"而不是"做了什么"。
- 不新增依赖；确需新增时说明用途，并确认它不会随 registry 分发给用户。
- 不提交 `.next`、`registry/`、`tsconfig.tsbuildinfo`、`next-env.d.ts` 等生成物。

## 常见陷阱

- 直接把修复写进 `registry/`：下次同步即丢失。改 uiora。
- 改了 registry 条目却忘了补 `content/props.ts`、`content/a11y.ts`、`examples.tsx`：详情页缺内容或代码示例对不上。
- 删除 `app/r/[name]/route.ts` 的 `force-dynamic`：构建期读不到源码，分发接口 404。
- 在站点样式里硬编码颜色或字号：深浅色与主题切换失效。
- 把站点类名或 `s-*` 样式依赖进库源码：安装到用户项目后样式断裂。
- 提交 `registry/`：两份源码并行，正是拆分仓库要消除的问题。

## 与 uiora 仓库的关系

| 维度 | uiora | 本仓库 |
| --- | --- | --- |
| 职责 | 组件源码、token、registry 声明、分发内容校验 | 文档站、示例、Props、分发接口 |
| 质量门禁 | `npm run check`（registry + install smoke） | `npm run check` + `next build` |
| registry 源码 | 唯一事实来源 | 生成副本（gitignore） |
| 文档站代码 | 不含 | 全部在此 |

`README.md` 面向使用者，本文件面向贡献者；两者冲突时以本文件为准。
