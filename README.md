# uiora-web

uiora 文档站：组件展示、Props 表、示例与安装指南，同时对外提供 `@uiora/*` 的 shadcn registry 接口（`/r/[name].json`）。

组件源码与注册表在另一个仓库：[uiora](https://github.com/OraBitNet/uiora)。本仓库不存放任何会被用户安装的库代码，只负责把它渲染成站点、并按时同步。

- **站点**：Next.js 16 App Router + React 19，服务端组件优先
- **样式**：复用 `foundation.css` 的语义 token，站点自有样式集中在 `app/site.css`（`s-` 前缀）
- **分发**：`/r/[name]` 动态读取 registry 源码并内联返回，与组件详情页渲染同一份文件

## 前置条件

需要 Node.js 22.18 或更高版本，以及一份 uiora 仓库的本地检出（默认位置为同级目录 `../uiaro`）：

```text
Desktop/
  uiaro/       # registry 源仓库
  uiora-web/   # 本仓库
```

源仓库不在默认位置时，用环境变量或参数指定：

```bash
export UIORA_REGISTRY_PATH=/path/to/uiaro
npm run sync:registry -- --from ../work/uiaro
```

## 常用命令

```bash
npm install
npm run sync:registry   # 把 uiora/registry 复制到本仓库 registry/（生成物，不进版本库）
npm run dev             # 启动站点，http://localhost:3000（会自动先同步）
npm run build           # 生产构建（会自动先同步）
npm run check           # typecheck + lint + 文档覆盖校验（会自动先同步）
npm run check:sync      # 只比对 registry/ 与源仓库是否一致
npm run check:content   # 校验每个组件都有 Props、可访问性与示例
```

调试 registry 输出：

- 索引：`http://localhost:3000/r/registry.json`
- 单项：`http://localhost:3000/r/button.json`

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
  sync-registry.mjs           从 uiora 仓库同步 registry 源码
  check-content.mjs           文档覆盖校验
registry/                     生成物：uiora/registry 的副本，已 gitignore
```

## 与 uiora 仓库的边界

| 改动 | 落在哪个仓库 |
| --- | --- |
| 组件源码、CSS Modules、`foundation.css`、`registry.ts` | uiora |
| 组件文档页、示例、Props 表、可访问性说明 | 本仓库 |
| `/r/[name]` 分发接口 | 本仓库 |

`registry/` 是生成物：**不要在本仓库直接修改**，改动会随下一次同步被覆盖。组件本身的变化在 uiora 提交，随后在本仓库 `npm run sync:registry` 并补文档，两边的 PR 通过源仓库的提交号关联（`registry/.sync.json` 记录同步来源与 commit）。

## 部署

站点需要与某次具体提交的 registry 对齐，因此构建时必须能拿到源仓库：

- 平台支持多仓库检出时，检出 uiora 并设置 `UIORA_REGISTRY_PATH`；
- 或在本仓库 CI/构建镜像中先 clone uiora，再执行 `npm run build`。

`next build` 会执行 `prebuild`（同步）与 Next 构建；`public/r` 不是必需的，registry JSON 由动态路由提供。

## 许可证

[MIT](./LICENSE) © 2026 uiora contributors
