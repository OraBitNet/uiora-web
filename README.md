# uiora-web

uiora 是一套通过公开 shadcn registry 分发的 MIT 许可 React 组件库。文档站提供组件目录、交互预览、Props、示例、安装指南、更新日志和面向编码助手的只读服务。

[组件源码与发布产物](https://github.com/OraBitNet/uiora) 由组件库维护。本站用 shadcn CLI 将实际使用的组件安装到 `components/uiora/`，从发布产物生成 `content/generated/`。页面使用 Next.js App Router 与 React，样式使用语义 token 和 CSS Modules。

## 本地运行

使用 Node.js 24 或更高版本，在本仓库运行 `npm ci` 和 `npm run dev`，直接访问 [文档站](http://localhost:3000)。默认读取已提交的文档数据，检索完全在进程内完成。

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
npm run check:standalone    # 启动临时服务验证公开页面、MCP 和 Skill 资源
```

## 组件安装

在 `components.json` 的 `registries` 中登记 `"@uiora": "https://registry.orabit.net/r/{name}.json"`。首次使用时先安装 foundation，再按安装名添加组件。

```bash
npx shadcn@latest add @uiora/foundation
npx shadcn@latest add @uiora/button
```

根布局中导入一次 `@/components/uiora/foundation.css`。CLI 会递归安装声明的依赖，源码落在 `components/uiora/`。

## 浏览和检索

站点按 `kind` 依次展示组件、区块、屏幕和 AI，每类按英文安装名升序排列。组件与 AI 的详情页使用 `/components/<name>`，区块使用 `/blocks/<name>`，屏幕使用 `/screens/<name>`。AI 暂无条目时保留空入口。

侧栏、命令搜索、MCP 浏览和 `llms*.txt` 共用 `libraryItems`。完整的 `registry` 还收录基础文件与工具库，支持用 `get_component` 和 `get_install_command` 按安装名查询。

MCP 的 `list_components` 接受 `kind`，取值为 `component`、`block`、`screen`、`ai`。原来的 `category` 主题词改传给 `search_components`，例如 `{"query":"文本效果"}`。[MCP 与 Skill 使用说明](https://ui.orabit.net/docs/ai)

## MCP 与 Skills

`https://ui.orabit.net/api/mcp` 提供 MCP 2026-07-28 Streamable HTTP 服务。客户端逐请求发送协议版本和能力，通过 `server/discover` 发现工具与 `io.modelcontextprotocol/skills` 扩展。`get_changelog` 返回结构化更新记录。使用早期握手协议的客户端需要升级。

用 `skills/list` 枚举目录，或用 `skills/get` 查询 `skill://uiora/SKILL.md` 和 `skill://migrate-from-shadcn/SKILL.md`。`resources/list` 列出入口，`resources/read` 读取文件，`resources/directory/read` 浏览目录。每个文件都有字节数与 SHA-256 摘要。

两个 Skill 也可以独立安装到 `.claude/skills/`。原文位于 `/skills/<name>/<file>`，与 MCP 和安装包共用 `content/skills/`。静态包提供 `contentHash`，原文通过 `x-uiora-skill-hash` 返回同一个值。

```bash
npx shadcn@latest add https://ui.orabit.net/r/uiora-skill.json
npx shadcn@latest add https://ui.orabit.net/r/migrate-from-shadcn-skill.json
```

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

本地预览优先使用 `../uiora/public/preview/`，缺少对应文件时从注册表源站加载。复现 CI 时，在 `npm run check` 通过后依次运行 `npm run build`、`npm run check:build-output` 和 `npm run check:standalone`。与组件库并排检出时还会核对清单和迁移 CLI。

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
content/skill.ts              Skill 文件清单与静态包
lib/search/                   本地检索
deploy/nginx/                 TLS、缓存与限流
```

## 部署

运行 `docker compose up -d --build` 启动单个 Next.js standalone 容器。默认通过 `127.0.0.1:3008` 访问，容器端口为 `3000`，健康检查要求首页直接返回 200。若覆盖 `UIORA_WEB_PORT`，请同步修改 Nginx 上游端口。

公网 Nginx 配置见 `deploy/nginx/ui.orabit.net.conf`，把 `deploy/nginx/proxy.conf` 安装为 `snippets/uiora-proxy.conf`。Nginx 将两个 Skill 安装包交给文档站，将其余 `/r/*` 请求转发到 `https://registry.orabit.net`，对 `/api/mcp` 单独限流并禁用缓存。

`NEXT_PUBLIC_SITE_URL` 在构建时确定公开站点地址，默认 `https://ui.orabit.net`。`UIORA_REGISTRY_URL` 可覆盖生成脚本的数据来源和运行时预览回源地址。公开条目的源码链接统一指向 `https://registry.orabit.net/r/<name>.json`。

## 许可证

[MIT](./LICENSE) © 2026 uiora contributors
