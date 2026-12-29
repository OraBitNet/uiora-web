# uiora-web

uiora 文档站：组件展示、Props 表、示例与安装指南；`@uiora/*` registry 由 Nginx 从 `registry.orabit.net` 分发，站点只保留 Skill 安装包入口。

组件源码、CSS Modules 与设计 token 在另一个仓库：[uiora](https://github.com/OraBitNet/uiora)。本仓库是**消费端**：组件通过 shadcn CLI 安装到 `components/uiora/`，组件清单由发布产物生成，仓库内不保存 `registry/` 源码副本。

- **站点**：Next.js 16 App Router + React 19.2+，服务端组件优先
- **样式**：复用 `foundation.css` 的语义 token，站点自有样式集中在 `app/site.css`（`s-` 前缀）
- **分发**：Nginx 把 `/r/*` 代理到 `registry.orabit.net`；`/r/uiora-skill.json` 与 `/r/migrate-from-shadcn-skill.json` 由站点生成
- **数据**：Drizzle + Postgres，模型在 `lib/db/schema.ts`

## 前置条件

需要 Node.js 24 或更高版本。站点使用随仓库提交的 `content/generated/`。日常修改页面时可直接运行 `npm ci` 和 `npm run dev`。首次启动若进入 `/setup`，按照页面提示完成站点初始化。

## 常用命令

```bash
npm run dev                 # 本地开发，http://localhost:3000
npm run generate:registry   # 生成站点清单和变更记录
npm run generate:docs       # 生成 Props、签名与示例
npm run check               # 类型、lint、文档覆盖、消费端约束与检索评测
npm run typecheck           # TypeScript 类型检查
npm run lint                # Biome lint
npm run check:content       # 文档覆盖及生成物检查
npm run check:consumer      # 消费端边界检查
npm run check:search        # 离线检索评测
npm run build               # 生产构建
npm run check:build-output  # 构建完成后校验产物
npm run db:generate         # 生成 Drizzle 迁移
npm run db:migrate          # 应用迁移
```

## 组件安装

本站使用 shadcn CLI 把组件安装到 `components/uiora/`：

```bash
npx shadcn@latest add @uiora/button
```

`components.json` 的 aliases 指向 `@/components/uiora`，`@uiora` registry 指向 `https://registry.orabit.net/r/{name}.json`。

## 浏览和检索

站点按 `kind` 依次展示组件、区块、屏幕和 AI，每类按英文安装名升序排列。组件与 AI 的详情页使用 `/components/<name>`，区块使用 `/blocks/<name>`，屏幕使用 `/screens/<name>`。AI 暂无条目时保留空入口。

侧栏、命令搜索、MCP 浏览和 `llms*.txt` 共用 `libraryItems`。完整的 `registry` 还收录基础文件与工具库，支持用 `get_component` 和 `get_install_command` 按安装名查询。

MCP 的 `list_components` 接受 `kind`，取值为 `component`、`block`、`screen`、`ai`。原来的 `category` 主题词改传给 `search_components`，例如 `{"query":"文本效果"}`。[MCP 与 Skill 使用说明](https://ui.orabit.net/docs/ai)

## 元数据生成

- `generate:registry` 合并 `registry.json`、`catalog.json` 和 `preview/index.json`，生成 `content/generated/registry.ts`，并同步 `changelog.json`。
- `generate:docs` 从单项 JSON 提取 Props 与签名，从 `../uiora/preview/demos/` 生成示例。同步示例时需要本地演示源码。
- 提交 `content/generated/` 中受影响的文件。

## 本地联调组件

并排检出 `uiora/` 和 `uiora-web/`。在 `uiora/` 中运行 `npm run check`，生成并校验 `public/r/` 与 `public/preview/`。日常只刷新产物时可分别运行 `npm run registry:build` 和 `npm run preview:build`。

回到 `uiora-web/`，运行以下命令。两个生成脚本默认直接读取相邻仓库的产物。

```bash
npm run generate:registry
npm run generate:docs
npm run check
npm run dev
```

本地预览优先使用 `../uiora/public/preview/`，缺少对应文件时从注册表源站加载。复现 CI 时，在 `npm run check` 通过后依次运行 `npm run build` 和 `npm run check:build-output`。

### 使用已发布的产物

`npm run generate:registry` 和 `npm run generate:docs` 由 Node 直接执行，读取进程环境中的 `UIORA_REGISTRY_URL`。要从线上生成清单，可在单独的 PowerShell 终端中运行以下命令，关闭该终端即可结束临时配置。

```powershell
$env:UIORA_REGISTRY_URL = "https://registry.orabit.net"
npm run generate:registry
```

## 目录结构

```text
app/
  layout.tsx                  根布局：字体、主题脚本、页头页脚
  page.tsx                    首页
  globals.css                 全局入口：components/uiora/foundation.css + site.css
  site.css                    站点样式（s- 前缀，不进 registry）
  components/page.tsx         组件总览
  components/[slug]/page.tsx  组件和 AI 详情页
  blocks/                     区块总览与详情页
  screens/                    屏幕总览与详情页
  api/mcp/route.ts            MCP 服务
  docs/                       安装、主题、可访问性、动效、AI 与 MCP
  changelog/page.tsx          更新日志
  r/uiora-skill.json/route.ts uiora Skill 安装包
  r/migrate-from-shadcn-skill.json/route.ts 迁移 Skill 安装包
components/uiora/             通过 shadcn CLI 安装的组件源码
components/site/              站点专用组件
content/generated/            清单、变更记录、Props、签名和示例
content/library.ts            类型标签、检索与详情页路径
lib/db/                       Drizzle 模型
deploy/nginx/                 TLS、缓存与限流
```

## 部署

`Dockerfile` 使用 Next standalone 产物，`docker-compose.yml` 的 web 只绑定 `127.0.0.1:3000`，公网流量由宿主机 Nginx 终止 TLS 并做缓存与限流。Nginx 配置见 `deploy/nginx/`。

## 许可证

[MIT](./LICENSE) © 2026 uiora contributors
