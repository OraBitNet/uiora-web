# syntax=docker/dockerfile:1
# 多阶段构建：依赖安装与构建分离，最终镜像只带 standalone 产物。

FROM node:22.18-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 迁移工具：只带依赖与 drizzle 目录，不触发 Next 构建。
FROM node:22.18-alpine AS tools
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json tsconfig.json drizzle.config.ts ./
COPY drizzle ./drizzle
COPY lib ./lib

FROM node:22.18-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# 构建期需要 registry 产物；默认走线上地址，可在构建时用 build-arg 覆盖。
ARG UIORA_REGISTRY_URL=https://registry.orabit.net
ENV UIORA_REGISTRY_URL=$UIORA_REGISTRY_URL
RUN npm run build

FROM node:22.18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs \
  && mkdir -p /app/config \
  && chown nextjs:nodejs /app/config

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# 安装向导在运行期执行迁移，需要带上 drizzle 目录。
COPY --from=builder --chown=nextjs:nodejs /app/drizzle ./drizzle

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
