# uiora-web

uiora 文档站：组件展示、Props 表、示例与安装指南，同时对外提供 `@uiora/*` 的 shadcn registry 接口（`/r/[name].json`）。

组件源码、CSS Modules 与设计 token 在另一个仓库：[uiora](https://github.com/OraBitNet/uiora)。本仓库不存放任何会被用户安装的库代码，只负责把 registry 产物渲染成站点、并对外分发。

- **站点**：Next.js 16 App Router + React 19，服务端组件优先
- **样式**：复用 `foundation.css` 的语义 token，站点自有样式集中在 `app/site.css`（`s-` 前缀）
- **分发**：`/r/[name]` 动态读取 registry 源码并内联返回，与组件详情页渲染同一份文件

## 前置条件

需要 Node.js 22.18 或更高版本。**不需要在本机检出 uiora 仓库**：站点在 `predev` / `prebuild` / `precheck` 阶段通过 `npm run fetch:registry` 从线上产物（默认 `https://registry.orabit.net`）拉取源码到 `registry/`。

## 常用命令

```bash
npm install
npm run fetch:registry       # 从线上 registry 产物拉取源码到 registry/（生成物，不进版本库）
npm run dev                  # 启动站点，http://localhost:3000（predev 会先拉取）
npm run build                # 生产构建（prebuild 会先拉取）
npm run start                # 运行构建产物
npm run typecheck            # tsc --noEmit
npm run lint                 # Biome lint
npm run check:registry-cache # registry/ 与线上产物是否一致（离线校验）
npm run check:content        # 每个组件都有 Props、可访问性与示例
npm run check                # typecheck + lint + 文档覆盖（precheck 会先拉取）
```

调试 registry 输出：

- 索引：`http://localhost:3000/r/registry.json`
- 单项：`http://localhost:3000/r/button.json`

## 本地联调组件

开发组件时希望站点消费**本地构建**的 registry 产物，而不是线上版本。在 `.env.local` 里把产物地址指向本地静态服务即可（该文件被 `.gitignore` 的 `.env*` 忽略）：

```bash
# .env.local
UIORA_REGISTRY_URL=http://127.0.0.1:8081
```

`fetch:registry` 与 `check:registry-cache` 都通过 `node --env-file-if-exists=.env.local` 读取这个变量，文件缺失时自动回退到线上地址。典型的两个终端：

```bash
# 终端 1：构建产物并静态托管
cd ../uiaro
npm run registry:build
python -m http.server 8081 --directory public
```

```bash
# 终端 2：拉取并启动站点
cd ../uiora-web
npm run fetch:registry
npm run dev
```

改完组件后，重新 `registry:build` 并在终端 2 重跑 `fetch:registry`（或重启 dev）即可，因为站点不监听 uiora 目录。CI 没有 `.env.local`，始终使用线上地址。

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
content/props.ts              各组件 Props 表格
content/a11y.ts               各组件可访问性说明
scripts/
  fetch-registry.mjs          从线上 registry 产物拉取源码与 registry.ts
  check-content.mjs           文档覆盖校验
registry/                     生成物：线上产物的副本，已 gitignore
.registry-cache/              线上拉取的本地缓存，网络失败时回退，已 gitignore
```

## 与 uiora 仓库的边界

| 改动 | 落在哪个仓库 |
| --- | --- |
| 组件源码、CSS Modules、`foundation.css`、`registry.ts` | uiora |
| 组件文档页、示例、Props 表、可访问性说明 | 本仓库 |
| `/r/[name]` 分发接口 | 本仓库 |

`registry/` 是生成物：**不要在本仓库直接修改**，改动会随下一次拉取被覆盖。组件本身的变化在 uiora 提交并发布产物，随后在本仓库 `npm run fetch:registry` 并补文档，两边的 PR 通过提交号关联（`registry/.sync.json` 记录拉取来源与时间）。

## 部署

构建时的 `prebuild` 会从线上 registry 产物拉取 `registry/`，随后执行 Next 构建。因此：

- CI 与托管平台无需检出 uiora，也无需额外环境变量，默认走 `https://registry.orabit.net`；
- 需要固定到某次产物时，在构建环境设置 `UIORA_REGISTRY_URL` 指向对应地址；
- `public/r` 不是必需的，registry JSON 由 `app/r/[name]/route.ts` 动态提供。

## 许可证

[MIT](./LICENSE) © 2026 uiora contributors