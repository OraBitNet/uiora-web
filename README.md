# uiora-web

uiora 文档站：组件展示、Props 表、示例与安装指南；`@uiora/*` 的 free registry 由 Nginx 从 `registry.orabit.net` 分发，站点只保留 Skill 安装包入口。

组件源码、CSS Modules 与设计 token 在另一个仓库：[uiora](https://github.com/OraBitNet/uiora)。本仓库是**消费端**：组件通过 shadcn CLI 安装到 `components/uiora/`，组件清单由发布产物生成，仓库内不保存 `registry/` 源码副本。

- **站点**：Next.js 16 App Router + React 19.2+，服务端组件优先
- **样式**：复用 `foundation.css` 的语义 token，站点自有样式集中在 `app/site.css`（`s-` 前缀）
- **分发**：Nginx 把 `/r/*`（free）代理到 `registry.orabit.net`；`/r/uiora-skill.json` 与 `/r/migrate-from-shadcn-skill.json` 由站点按 tier 生成
- **数据**：Drizzle + Postgres，模型在 `lib/db/schema.ts`

## 前置条件

需要 Node.js 22.18 或更高版本。构建期不联网：`content/generated/registry.ts` 与 `changelog.json` 随仓库提交。

## 常用命令

```bash
npm install
npm run generate:registry    # 从发布产物重新生成元数据（组件发布后运行）
npm run dev                  # 启动站点，http://localhost:3000
npm run build                # 生产构建
npm run start                # 运行构建产物
npm run typecheck            # tsc --noEmit
npm run lint                 # Biome lint
npm run check:content        # 每个组件都有 Props、可访问性与示例
npm run check:consumer       # 断言仓库内没有 registry/ 源码副本
npm run check                # typecheck + lint + 文档覆盖 + 消费端约束
npm run db:generate          # 生成 Drizzle 迁移
npm run db:migrate           # 应用迁移
```

## 组件安装

本站使用 shadcn CLI 把组件安装到 `components/uiora/`：

```bash
npx shadcn@latest add @uiora/button
```

`components.json` 的 aliases 指向 `@/components/uiora`，`@uiora` registry 指向 `https://registry.orabit.net/r/{name}.json`。

## 元数据生成

组件发布后，用已发布的 `registry.json` 与 `catalog.json` 重新生成站点消费的元数据：

```bash
# 默认读取 ../uiaro/public/r
npm run generate:registry

# 或从线上产物生成
UIORA_REGISTRY_URL=https://registry.orabit.net npm run generate:registry
```

生成物为 `content/generated/registry.ts` 与 `content/generated/changelog.json`，需要随仓库提交。

## 本地联调组件

希望站点消费本地构建的 registry 产物时，在 `.env.local` 中把上游指向本地静态服务：

```bash
# .env.local
UIORA_REGISTRY_URL=http://127.0.0.1:8081
```

```bash
# 终端 1：构建产物并静态托管
cd ../uiaro
npm run registry:build
npm run preview:build
python -m http.server 8081 --directory public
```

```bash
# 终端 2：生成本地元数据并启动站点
cd ../uiora-web
UIORA_REGISTRY_URL=http://127.0.0.1:8081 npm run generate:registry
npm run dev
```

## 目录结构

```text
app/
  layout.tsx                  根布局：字体、主题脚本、页头页脚
  page.tsx                    首页
  globals.css                 全局入口：components/uiora/foundation.css + site.css
  site.css                    站点样式（s- 前缀，不进 registry）
  components/page.tsx         组件总览
  components/[slug]/page.tsx  组件详情页
  docs/                       安装、主题、可访问性、动效、AI 与 MCP
  changelog/page.tsx          更新日志
  r/uiora-skill.json/route.ts uiora Skill 安装包
  r/migrate-from-shadcn-skill.json/route.ts 迁移 Skill 安装包
  r/pro/[name]/route.ts       Pro 发放接口
components/uiora/             通过 shadcn CLI 安装的组件源码
components/site/              站点专用组件
content/generated/            由发布产物生成的元数据与 changelog
lib/db/                       Drizzle 模型
deploy/nginx/                 TLS、缓存与限流
```

## 部署

`Dockerfile` 使用 Next standalone 产物，`docker-compose.yml` 的 web 只绑定 `127.0.0.1:3000`，公网流量由宿主机 Nginx 终止 TLS 并做缓存与限流。Nginx 配置见 `deploy/nginx/`。

## 支付

账户页的购买按钮由支付服务商配置驱动，未配置时不显示：

```bash
# Stripe Checkout
PAYMENT_PROVIDER=stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
# 可选；不填时用 PAYMENT_PRICE_CENTS 动态创建价格
STRIPE_PRICE_ID=price_...

# 或 Merchant of Record 托管结账
PAYMENT_PROVIDER=merchant_of_record
PAYMENT_CHECKOUT_URL=https://checkout.example.com/uiora
PAYMENT_WEBHOOK_SECRET=...
```

Stripe webhook 地址配置为 `https://<站点域名>/api/webhooks/payment`；MoR 或自建转发服务需要用 `x-webhook-signature: HMAC-SHA256(rawBody, PAYMENT_WEBHOOK_SECRET)` 发送归一化事件。

## 许可证

[MIT](./LICENSE) © 2026 uiora contributors
