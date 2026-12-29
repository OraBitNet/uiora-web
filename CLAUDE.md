# CLAUDE.md

本文件是 uiora-web 仓库的开发约定，面向在该仓库中工作的 AI 与人类贡献者。开始修改前先读完本文；涉及 Next.js API 时，先读 `node_modules/next/dist/docs/` 中对应章节。

## 项目概览

本仓库是 uiora 的文档站与分发入口：

1. **文档站**：基于 Next.js App Router，展示组件、Props、示例、安装、主题与可访问性约定。
2. **分发入口**：`/r/*` 由 Nginx 直接代理到 `registry.orabit.net`；站点保留 `/r/uiora-skill.json` 与 `/r/migrate-from-shadcn-skill.json`，用于拼装 Skill 安装包。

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

使用 Node.js 24 或更高版本。站点 CI 依次执行 `npm run check`、`npm run build` 和 `npm run check:build-output`。

```bash
npm run generate:registry   # 生成站点清单与变更记录
npm run generate:docs       # 生成 Props、签名和示例代码
npm run dev                 # 启动站点，http://localhost:3000
npm run typecheck           # TypeScript 类型检查
npm run lint                # Biome lint
npm run check:content       # 校验文档覆盖、生成物与排序
npm run check:consumer      # 校验消费端边界
npm run check:search        # 检索评测，统计 Hit@3 和 MRR
npm run check               # 类型、lint、文档、消费端与检索检查
npm run build               # Next.js 生产构建
npm run check:build-output  # 校验生产构建产物
npm run db:generate         # 由 lib/db/schema.ts 生成 Drizzle 迁移
npm run db:migrate          # 应用迁移
```

部署：`Dockerfile` 使用 standalone 产物，`docker-compose.yml` 只暴露 web 的回环端口，Nginx 配置在 `deploy/nginx/`。`DATABASE_URL` 与 `BETTER_AUTH_SECRET` 都可以留空。若已配置 `DATABASE_URL`，`/setup` 只检测连通性并完成建表与 owner 创建，不再要求填写连接串；未配置时可在向导中一次性填写。完成安装后配置写入 `uiora-config` 卷（容器内 `/app/config/setup.json`）。默认对接外部 Postgres（需能创建 `vector` 与 `pgcrypto`）；compose 内的 `db` 服务在 `local-db` profile 下，仅用于单机演练，镜像必须是 `pgvector/pgvector:pg17`。环境变量优先级高于向导写入的配置。

本地联调时先在相邻的 `uiora/` 运行 `npm run check`。站点生成脚本默认读取 `../uiora/public/r/` 和 `../uiora/public/preview/index.json`。要读取远端产物，运行脚本时在进程环境里设置 `UIORA_REGISTRY_URL`。脚本由 Node 直接执行，`.env.local` 由 Next.js 加载。示例代码始终从本地 `../uiora/preview/demos/` 提取。

## 目录结构

```text
app/
  layout.tsx                  根布局：字体、主题脚本、页头页脚
  page.tsx                    首页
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
  login/page.tsx              登录与注册
  setup/page.tsx              首次安装向导：数据库、初始化、管理员
  account/                    账户中心：概览、团队与账户安全
  admin/                      管理端：概览、用户、团队、观测、审计（员工角色门槛）
  design/page.tsx             设计 token 展示
  r/uiora-skill.json/route.ts Skill 安装包
  r/migrate-from-shadcn-skill.json/route.ts 迁移 Skill 安装包（含 CLI）
  api/auth/[...all]/route.ts  Better Auth 端点
  api/admin/users/route.ts    管理端用户查询
  api/setup/*/route.ts        安装向导：状态、连接测试、初始化、完成安装
components/uiora/             通过 shadcn CLI 安装的组件源码（消费端）
components/site/              站点专用组件，不对外分发
content/generated/            站点清单、变更记录、Props、签名与示例代码
content/library.ts            四类中文名称、搜索类型匹配与详情路径
content/props.ts              Props 表：生成数据 + props.data.ts 的人工说明
content/props.data.ts         各组件 Props 的中文说明与展示分组
content/a11y.ts               各组件可访问性说明
lib/db/schema.ts              数据库模型（Drizzle）
lib/config.ts                 运行期配置：环境变量优先，其次 config/setup.json
lib/setup/index.ts            安装向导服务端逻辑：连接测试、迁移、创建 owner
lib/auth/roles.ts             静态角色与能力矩阵
lib/auth/staff.ts             管理端员工角色读取（user.staff_role）
lib/admin/audit.ts            管理端审计写入，只追加
deploy/nginx/                 TLS、缓存与限流配置
deploy/postgres/init/         数据库扩展初始化
scripts/generate-registry.mjs 从发布产物生成元数据模块
scripts/generate-docs.mjs     用 TS Compiler API 生成 Props/签名，并序列化演示代码
scripts/check-content.mjs     文档覆盖校验（先校验生成物是否最新）
scripts/check-consumer.mjs    消费端约束校验
proxy.ts                      安装门槛 + /admin、/account 未登录跳转
```

## 心智模型

写任何代码前先接受这四条：

1. **组件源码是已安装的消费端代码。** `components/uiora/` 由 shadcn CLI 从 `@uiora` 安装并随仓库提交；需要改组件行为、样式、API 时，先改 uiora 仓库，再重新安装或同步，不在这里凭空修改。
2. **`content/generated/registry.ts` 是组件清单的唯一来源。** 侧边栏、组件总览、详情页、Skill 与 MCP 都从它派生；它由 `npm run generate:registry` 从发布产物生成，不要手写第二份清单。
3. **站点与库严格分离。** `components/site/**` 与 `app/site.css` 只服务站点；它们永远不会被用户安装，因此可以自由使用 `@/` 别名与站点类名。反过来，不要假设库源码能引用站点代码。
4. **Props 与示例代码使用显式生成命令。** `npm run generate:docs` 从条目源码提取 Props 和签名，从演示生成示例。人工维护 `content/props.data.ts`、`content/a11y.ts`、`components/site/examples/` 中的展示配置和 `content/block-examples/` 中的区块接入代码。

## Next.js 16 与 React 19 注意事项

- **`params` 与 `searchParams` 是 Promise**，必须 `await`。参考 `app/components/[slug]/page.tsx`。
- Route Handler 使用标准 `Response.json()`，不要套旧版 `NextResponse` 习惯。
- App Router 默认服务端组件；服务端代码不要 import 进客户端组件。
- registry 的 `/r/*` 不在 Next 应用内处理：生产由 Nginx 代理到 `registry.orabit.net`；应用只保留两个 Skill 安装包的静态 Route Handler。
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
- 代码示例优先用 `CodeBlock` / `InstallCommand` 渲染，保证可复制；`examples.tsx` 中 `code` 字符串必须与 `node` 实际渲染的代码一致。
- 站点标题与正文使用 `app/site.css` 内的 `--site-text-*` 展示阶；组件预览仍使用 `foundation.css` 的 `--text-*` 紧凑尺度。不要把展示阶写进 registry 副本。

## 管理端规范

- `/setup` 是唯一的一次性安装入口：未安装时可用，写入 `config/setup.json` 后页面 404、接口 409。安装接口按 IP 限流，避免公网探测。
- `proxy.ts` 负责入口门槛：未安装时页面访问 307 到 `/setup`；安装后 `/admin`、`/account` 没有会话 cookie 时 307 到 `/login?redirect=...`。它只做轻量 cookie 判断，真实角色与会话校验仍在 layout / route handler。
- 安装完成后不需要重启：`getDb()` 与 `getAuth()` 按当前配置指纹重建连接池与鉴权实例，因此调用方必须在请求内取用，不要把它们保存成模块级常量。
- `/admin/**` 由 `user.staff_role` 控制：`owner`、`admin`、`support` 三种员工角色，普通用户为空。角色只在数据库中手工设置，不提供页面自助升级；页面与 API 都必须在服务端重新校验，不能只靠布局守卫。
- 管理端页面统一 `dynamic = "force-dynamic"`，不参与静态预渲染。
- 管理端只保留用户、团队、观测与审计能力；所有写操作同样写 `admin_audit`，审计只追加，不提供更新与删除入口。

## 样式规范

- 站点样式集中在 `app/site.css`，类名统一 `s-` 前缀；页面里尽量复用 `s-*` 类，内联 style 只用于一次性布局微调。
- 颜色、间距、字号、圆角、动效一律引用 `foundation.css` 的 token，不写十六进制颜色、任意字号与 `0.3s ease`。
- 深色模式与强调色只通过 token 生效：`html[data-theme="dark"]`、`html[data-accent="violet"]`，站点里不要写主题分支。
- 不使用 Tailwind 工具类。`components.json` 里的 tailwind 字段只是 shadcn CLI 的兼容元数据。
- 站点组件用 kebab-case 文件名：`hero-preview.tsx`、`code-block.tsx`。

## 同步与一致性

1. 在 `uiora/` 完成声明、演示和源码变更，构建分发与预览产物。站点直接引用的组件有变更时同步 `components/uiora/`。
2. 在站点运行 `npm run generate:registry`。涉及 Props 或示例时再运行 `npm run generate:docs`。将 `content/generated/` 的相关变更随仓库提交。
3. 核对文案、示例及详情路径。运行 `npm run check`，其中 `check:consumer` 校验站点的消费端边界，`check:search` 使用本地模型检验可浏览条目。
4. 完整构建验证依次执行 `npm run build` 和 `npm run check:build-output`。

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
- 在应用内重新加回 registry 的 `/r/[name]` 代理：分发应交给 Nginx 与 `registry.orabit.net`，`check:consumer` 会拒绝旧路由。
- 在站点样式里硬编码颜色或字号：深浅色与主题切换失效。
- 把站点类名或 `s-*` 样式依赖进库源码：安装到用户项目后样式断裂。
- 重新引入 `registry/` 目录：`check:consumer` 会直接失败。
- 移除 `lib/auth/index.ts` 的 `advanced.database.generateId`：Better Auth 默认生成 base62 字符串，而 schema 主键是 uuid，注册会报 `invalid input syntax for type uuid`。

## 与 uiora 仓库的关系

| 维度 | uiora | 本仓库 |
| --- | --- | --- |
| 职责 | 组件源码、token、registry 声明、分发内容校验 | 文档站、示例、Props、分发接口 |
| 质量门禁 | `npm run check`（含注册表、逐项依赖和预览校验） | `npm run check`、`npm run build`、`npm run check:build-output` |
| registry 源码 | 唯一事实来源 | 生成清单（随仓库提交） |
| 文档站代码 | 不含 | 全部在此 |

`README.md` 面向使用者，本文件面向贡献者；两者冲突时以本文件为准。
