# CLAUDE.md

本文件是 uiora-web 仓库的开发约定，面向在该仓库中工作的 AI 与人类贡献者。开始修改前先读完本文；涉及 Next.js API 时，先读 `node_modules/next/dist/docs/` 中对应章节。

## 项目概览

本仓库是 uiora 的公开文档站，提供阅读、安装与只读 AI 接口。

1. **文档站**：基于 Next.js App Router，展示组件、Props、示例、安装、主题与可访问性约定。
2. **分发入口**：Next.js fallback rewrite 把未命中的 `/r/*.json` 透明代理到 `registry.orabit.net`；站点保留 `/r/uiora-skill.json` 与 `/r/migrate-from-shadcn-skill.json`，用于拼装 Skill 安装包。Nginx 只作为可选边缘层。

组件源码、CSS Modules、设计 token 及 `registry/items/<kind>/<name>.ts` 中的条目声明由 [uiora](https://github.com/OraBitNet/uiora) 维护。站点通过 shadcn CLI 将需要的组件安装到 `components/uiora/`，通过 `npm run generate:registry` 将索引、目录和预览信息合并到 `content/generated/registry.ts`。消费端代码和生成清单随站点提交。禁止在站点建立 `registry/` 源码镜像。

技术栈：

| 项 | 版本 / 选择 |
| --- | --- |
| 框架 | Next.js 16（App Router） |
| UI | React 19.2+、TypeScript 5.9（strict） |
| 图标 | lucide-react |
| 动效 | 由 registry 源码携带（Motion 与 CSS transition） |
| 样式 | 原生 CSS + CSS Modules + CSS 变量，**不使用 Tailwind** |
| Lint | Biome（只启用 lint，不启用格式化） |

## 常用命令

使用 Node.js 24。站点 CI 依次执行 `npm run check`、Docker 目标的 `npm run build`、`npm run check:build-output`、`npm run check:standalone`，并验证 Docker 单进程运行。Vercel 由平台 Git 集成负责构建、Preview 和 Production 部署。

```bash
npm run generate:registry   # 生成站点清单与变更记录
npm run generate:docs       # 生成 Props、签名和示例代码
npm run dev                 # 启动站点，http://localhost:3000
npm run typecheck           # TypeScript 类型检查
npm run lint                # Biome lint
npm run check:content       # 校验文档覆盖、生成物与排序
npm run check:consumer      # 校验消费端边界
npm run check:i18n          # 校验语言、ICU 消息与内容指纹模型
npm run report:i18n         # 输出文案覆盖与可选的内容健康度告警
npm run check:search        # 检索评测，统计 Hit@3 和 MRR
npm run check               # 类型、lint、文档、消费端与检索检查
npm run build               # Next.js 生产构建
npm run check:build-output  # 校验生产构建产物
npm run check:standalone    # 用临时端口验证独立运行的文档与 AI 服务
```

部署支持 Vercel 与单容器 Docker。Docker 使用 Next.js standalone，Compose 仅运行 web，默认映射 `0.0.0.0:3008` 到容器的 `3000`，不配置容器内健康检查，运行期只保留 `node server.js`。Vercel 使用平台原生 Next 产物。两种方式都由 Next fallback rewrite 代理 `/r/*.json`；Nginx 配置仅作为可选的 TLS、缓存与限流层。应用不内置 MCP 限流，公网部署须由 Vercel Firewall、云负载均衡或其他边缘层提供。

本地联调时先在相邻的 `uiora/` 运行 `npm run check`。站点生成脚本默认读取 `../uiora/public/r/` 和 `../uiora/public/preview/index.json`。要读取远端产物，运行脚本时在进程环境里设置 `UIORA_REGISTRY_URL`。脚本由 Node 直接执行，`.env.local` 由 Next.js 加载。示例代码始终从本地 `../uiora/preview/demos/` 提取。

## 目录结构

```text
app/
  [locale]/                   面向人的页面根布局与语言段
  globals.css                 全局入口：components/uiora/foundation.css + site.css
  site.css                    站点样式（s- 前缀，不进 registry）
  components/page.tsx         组件总览
  components/[slug]/page.tsx  组件与 AI 详情页
  blocks/                     区块总览与详情页
  screens/                    屏幕总览与详情页
  api/mcp/route.ts            MCP 查询与安装命令
  docs/page.tsx               安装指南（Next.js + Vite）
  docs/theming/page.tsx       主题与 token
  docs/accessibility/page.tsx 可访问性约定
  docs/motion/page.tsx        动效约定：弹簧、时长、减弱动效
  docs/ai/page.tsx            AI 与 MCP：MCP 安装、uiora Skill、迁移 Skill
  changelog/page.tsx          更新日志（读取 content/generated/changelog.json）
  design/page.tsx             设计 token 展示
  r/uiora-skill.json/route.ts Skill 安装包
  r/migrate-from-shadcn-skill.json/route.ts 迁移 Skill 安装包（含 CLI）
  skills/[...slug]/route.ts   两个 Skill 的原文和迁移脚本
components/uiora/             通过 shadcn CLI 安装的组件源码（消费端）
components/site/              站点专用组件，不对外分发
content/generated/            站点清单、变更记录、按条目的 Props、签名与示例代码
content/library.ts            四类中文名称、搜索类型匹配与详情路径
content/i18n/                 稳定内容 ID、源文指纹、发布状态与责任清单
content/item-docs/<kind>/<name>.ts  单个条目的中英文 Props、分组与 A11y 人工文案
content/item-docs/index.ts    按 kind/name 延迟加载并合并源码 Props
content/skill.ts              Skill 清单、包级哈希与安装包
lib/config.ts                 站点、registry 公开地址与安装命令
lib/i18n/                     语言注册表、ICU 消息、路径、页面与元数据工具
lib/search/                   进程内的本地检索
deploy/nginx/                 可选的 Nginx TLS、缓存与限流配置
scripts/generate-registry.mjs 从发布产物生成元数据模块
scripts/generate-docs.mjs     用 TS Compiler API 生成 Props/签名，并序列化演示代码
scripts/check-content.mjs     文档覆盖校验（先校验生成物是否最新）
scripts/check-consumer.mjs    消费端约束校验
scripts/check-standalone.mjs  验证公开页面、MCP 协议与 Skill 内容一致性
```

## 心智模型

写任何代码前先接受这四条：

1. **组件源码是已安装的消费端代码。** `components/uiora/` 由 shadcn CLI 从 `@uiora` 安装并随仓库提交；需要改组件行为、样式、API 时，先改 uiora 仓库，再重新安装或同步，不在这里凭空修改。
2. **`content/generated/registry.ts` 是组件清单的唯一来源。** 侧边栏、组件总览、详情页、Skill 与 MCP 都从它派生；它由 `npm run generate:registry` 从发布产物生成，不要手写第二份清单。
3. **站点与库严格分离。** `components/site/**` 与 `app/site.css` 只服务站点；它们永远不会被用户安装，因此可以自由使用 `@/` 别名与站点类名。反过来，不要假设库源码能引用站点代码。
4. **Props 与示例代码使用显式生成命令。** `npm run generate:docs` 从条目源码提取 Props 和签名，从演示生成示例。人工维护 `content/item-docs/<kind>/<name>.ts` 中的中英文 Props 说明与 A11y、`components/site/examples/` 中的展示配置和 `content/block-examples/` 中的区块接入代码。

## Next.js 16 与 React 19 注意事项

- **`params` 与 `searchParams` 是 Promise**，必须 `await`。参考 `app/components/[slug]/page.tsx`。
- Route Handler 使用标准 `Response.json()`，不要套旧版 `NextResponse` 习惯。
- App Router 默认服务端组件；服务端代码不要 import 进客户端组件。
- registry 的普通 `/r/*.json` 由 `next.config.ts` 的 fallback rewrite 代理到 `registry.orabit.net`；不要新增 `/r/[name]` Route Handler。应用只保留两个 Skill 安装包的静态 Route Handler。
- 使用不熟悉的 API 前，先查 `node_modules/next/dist/docs/`，不要凭记忆写旧版本写法。
- `next dev` 会维护 `AGENTS.md` 中的 Next.js 提示块。该文件由本仓库的 `.gitignore` 忽略，团队共用约定写入 `CLAUDE.md`。

## 站点规范

- 默认使用服务端组件；只有需要 hooks、事件或浏览器 API 时加 `"use client"`（`theme-toggle`、`code-block`、`accent-picker`、`examples`）。
- 每个页面导出 `metadata`（title + description），详情页用 `generateMetadata`。
- `/components/[slug]` 通过 `componentPageItems` 和 `getComponentPageItem` 处理组件与 AI。区块和屏幕详情页分别按 `block`、`screen` 筛选 `libraryItems`。未知 slug 调用 `notFound()`。
- 文档入口包括安装（`/docs`）、主题（`/docs/theming`）、可访问性（`/docs/accessibility`）、动效（`/docs/motion`）与 AI/MCP（`/docs/ai`）；从 shadcn 迁移作为 Skill 放在 `/docs/ai#migration-skill`，不再单独占文档页。新增能力时补对应页面，并在页脚加入口。
- 从 `content/generated/registry.ts` 读取 `KIND_ORDER` 和 `libraryItems`，按组件、区块、屏幕、AI 展示，每类按安装名升序排列。`componentItems` 仅含普通组件。AI 暂无条目时保留入口和空状态。数量从对应集合计算。
- 注册元数据只用 `kind`。MCP 的 `list_components` 按 `kind` 精确筛选，旧 `category` 请求应返回迁移提示。主题词通过 `search_components` 的 `query` 检索。`get_component` 和 `get_install_command` 可查询完整 `registry`，包括基础文件与工具库。
- 文案统一中文、语气克制、句子完整；不使用 emoji，不使用营销式夸张表达。
- 面向人的页面统一位于 `app/[locale]/`，只接受 `zh-CN` 与 `en`。路径段稳定、不翻译；根地址与 `x-default` 指向英文，旧中文地址 301 到 `/zh-CN`。不要增加语言代理、Cookie 或自动语言检测。
- 导航、控件、错误和无障碍文案放 `lib/i18n/messages.ts`。目标语言缺键逐键回退 `zh-CN`，覆盖率只报告；非法 ICU 仍是错误。正文允许回退并显示语言提示，不因此自动修改 SEO 发布状态。
- `content/i18n/publication.ts` 决定页面是否可被目标语言索引；内容指纹变化不得自动加入或移除 sitemap、`hreflang` 与 `noindex`。未确认译文保持 noindex，正式发布后的页面不因日常回退撤销索引。
- 正文翻译使用稳定单元 ID 与源文指纹；移动、改标题不换 ID，拆分和合并按 `content/i18n/README.md` 处理。翻译可调整结构与示例，但共享命令、Props 和路径只能引用生成数据。
- 单元 ID 使用小写 `<scope>.<topic>`，全局不得碰撞；退役 ID 永久登记在 `content/i18n/unit-ids.ts`，不得复用。核心页回退比例超过 50% 且超过复核期限后由 `report:i18n` 告警，编辑决定补齐或人工撤下，告警不自动改变 SEO 状态。
- `uiora` 的演示和发布数据不因网页语言强制增加翻译字段。演示作为固定示例夹具，页面说明其可能保留原文；完整区域化示例在网站单独维护。
- 代码示例优先用 `CodeBlock` / `InstallCommand` 渲染，保证可复制；`examples.tsx` 中 `code` 字符串必须与 `node` 实际渲染的代码一致。
- 站点标题与正文使用 `app/site.css` 内的 `--site-text-*` 展示阶；组件预览仍使用 `foundation.css` 的 `--text-*` 紧凑尺度。不要把展示阶写进 registry 副本。

## 公开文档与 AI 接口

- 默认安装依赖后可直接访问首页和文档。保留组件预览中的业务示例，站点自身只提供公开的文档与安装功能。
- `/api/mcp` 是唯一 API。用官方 SDK v2 的 `createMcpHandler` 与 `legacy: "reject"` 提供 MCP 2026-07-28，工具输入通过 Zod 4 校验。这两项依赖仅用于站点服务端。
- AI、MCP、Skill、`llms*.txt` 与 Markdown 接口保持唯一英文规范版本，不接收网站 `locale`。网站语言只影响人的界面、网页检索和页面元数据。
- `search_components`、`list_components`、`get_component`、`get_install_command`、`get_changelog` 均只读。检索使用本地哈希向量和关键词重排。
- `server/discover` 声明 `io.modelcontextprotocol/skills`。`skills/list` 和 `skills/get` 返回清单，`resources/read` 按 URI 返回文件。MCP 与静态安装包共用 `content/skill.ts`，逐文件摘要覆盖实际响应内容。两个迁移脚本须与相邻组件库逐字节一致。
- 安装组件统一使用 `@uiora/<name>`。源码与索引链接使用 `https://registry.orabit.net/r/`，两个 Skill 安装包使用站点的完整 URL。`UIORA_REGISTRY_URL` 用于生成和预览回源。`NEXT_PUBLIC_SITE_URL` 在构建时写入页面与客户端配置，并在运行期参与 MCP host 校验。

## 样式规范

- 站点样式集中在 `app/site.css`，类名统一 `s-` 前缀；页面里尽量复用 `s-*` 类，内联 style 只用于一次性布局微调。
- 颜色、间距、字号、圆角、动效一律引用 `foundation.css` 的 token，不写十六进制颜色、任意字号与 `0.3s ease`。
- 深色模式与强调色只通过 token 生效：`html[data-theme="dark"]`、`html[data-accent="violet"]`，站点里不要写主题分支。
- 不使用 Tailwind 工具类。`components.json` 里的 tailwind 字段只是 shadcn CLI 的兼容元数据。
- 站点组件用 kebab-case 文件名：`hero-preview.tsx`、`code-block.tsx`。

### 预览外壳

- 工具栏 `.s-view-bar` 和舞台 `.s-preview-canvas` 必须占满正文列。不得在预览 section、fit layer 或 iframe 内容层用 `max-width`、`margin-inline: auto` 收窄或居中预览窗口；宽度限制只放在演示内容本身。
- 舞台是单一的 `--surface-muted` 圆角面。`.s-preview-canvas`、`.s-frame-host` 和 iframe 内的 `.s-frame-page` 必须使用同一底色；孤立预览不得再把 frame page 覆盖成 `--surface`，演示外层背景保持透明。
- 不按 `data-component` 或 `data-preview` 覆盖舞台背景、边框、内边距，也不要按组件隐藏工具栏控件。组件级差异只用于 `--canvas-height` 等内容尺寸；需要外观差异时先扩展通用机制。
- 所有 isolated 预览默认随内容自动增高并隐藏 iframe 内部滚动，不为单个组件声明 `autoHeight`。新增步骤、展开内容或切换筛选时只能让舞台在纵向上扩展，不能冒出内部滚动条，也不能因滚动条出现而改变舞台或内容的横向尺寸。

## 同步与一致性

1. 在 `uiora/` 完成声明、演示和源码变更，构建分发与预览产物。站点直接引用的组件有变更时同步 `components/uiora/`。
2. 在站点运行 `npm run generate:registry`。涉及 Props 或示例时再运行 `npm run generate:docs`。将 `content/generated/` 的相关变更随仓库提交。
3. 核对文案、示例及详情路径。运行 `npm run check`，其中 `check:consumer` 校验站点的消费端边界，`check:search` 使用本地模型检验可浏览条目。
4. 完整构建验证依次执行 Docker 目标的 `npm run build`、`npm run check:build-output` 和 `npm run check:standalone`。Vercel 目标由平台 Preview/Production 部署验证；本地排查时也可自行使用 `VERCEL=1` 构建，但不属于 CI 门禁。

## 代码风格

- TypeScript strict，禁止 `any`、`@ts-ignore`、非空断言滥用；类型不确定时先收窄。
- 双引号、分号、2 空格缩进、尾随逗号；排版靠人工统一（Biome 只做 lint）。
- import 顺序：`react` → 第三方 → 内部导入；类型导入用 `import type`。
- 站点文案与代码注释用中文，解释"为什么"而不是"做了什么"。
- 不新增依赖；确需新增时说明用途，并确认它不会随 registry 分发给用户。
- 不提交 `.next`、`tsconfig.tsbuildinfo`、`next-env.d.ts` 等生成物。

## 常见陷阱

- 在 `components/uiora/` 里直接改组件行为：下次安装会覆盖。改 uiora 后重新安装。
- 改了 registry 条目却忘了重新生成 `content/generated/registry.ts`：详情页、侧边栏与 sitemap 会过期。
- 在应用内新增 `/r/[name]` Route Handler：普通 registry 分发应交给 `next.config.ts` 的 fallback rewrite，Skill 包使用现有精确路由；`check:consumer` 会拒绝多余 API 或动态分发路由。
- 在站点样式里硬编码颜色或字号：深浅色与主题切换失效。
- 把站点类名或 `s-*` 样式依赖进库源码：安装到用户项目后样式断裂。
- 重新引入 `registry/` 目录：`check:consumer` 会直接失败。

## 与 uiora 仓库的关系

| 维度 | uiora | 本仓库 |
| --- | --- | --- |
| 职责 | 组件源码、token、registry 声明、分发内容校验 | 文档站、示例、Props、MCP 与 Skill 包 |
| 质量门禁 | `npm run check`（含注册表、逐项依赖和预览校验） | `npm run check`、Docker 构建与冒烟、`npm run check:build-output`、`npm run check:standalone` |
| registry 源码 | 唯一事实来源 | 生成清单（随仓库提交） |
| 文档站代码 | 不含 | 全部在此 |

`README.md` 面向使用者，本文件面向贡献者；两者冲突时以本文件为准。
