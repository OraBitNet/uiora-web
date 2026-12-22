import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  vector,
} from "drizzle-orm/pg-core";
import type { RegistryContract } from "../contract";

/**
 * 数据模型分六组：认证与组织、商业、产品与版本、内容、AI、事件。
 * 约定：
 * - 所有主键使用 uuid，默认由数据库生成。
 * - 时间统一带时区。
 * - 金额用整数分存储，避免浮点误差。
 */

export const roleEnum = pgEnum("role", ["owner", "admin", "support"]);
export const tierEnum = pgEnum("tier", ["free", "pro"]);
export const registryStatusEnum = pgEnum("registry_status", [
  "stable",
  "beta",
  "experimental",
]);
export const kindEnum = pgEnum("kind", ["component", "special", "block", "screen"]);
export const changeTypeEnum = pgEnum("change_type", [
  "added",
  "fixed",
  "changed",
  "deps",
  "breaking",
  "docs",
]);
export const changeActionEnum = pgEnum("change_action", [
  "none",
  "reinstall",
  "manual",
  "breaking",
]);
export const publishStatusEnum = pgEnum("publish_status", [
  "draft",
  "validating",
  "ready",
  "published",
  "failed",
  "rolled_back",
]);

// 认证与组织 ---------------------------------------------------------------

export const user = pgTable(
  "user",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: text("email").notNull(),
    emailVerified: boolean("email_verified").notNull().default(false),
    name: text("name"),
    image: text("image"),
    // 旧版预留字段，TOTP 密钥实际存于 two_factor 表。
    totpSecret: text("totp_secret"),
    // Better Auth two-factor 插件的开关；开启后登录需要 TOTP。
    twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
    // 内部员工角色；普通用户为空。与组织成员角色分开，避免权限混用。
    staffRole: roleEnum("staff_role"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("user_email_unique").on(table.email)],
);

export const session = pgTable(
  "session",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    token: text("token").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("session_token_unique").on(table.token),
    index("session_user_idx").on(table.userId),
  ],
);

export const account = pgTable(
  "account",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    providerId: text("provider_id").notNull(),
    accountId: text("account_id").notNull(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("account_user_idx").on(table.userId)],
);

// Better Auth two-factor 插件的 TOTP 记录；密钥加密后只存这里，不写回 user。
export const twoFactor = pgTable(
  "two_factor",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    secret: text("secret").notNull(),
    backupCodes: text("backup_codes").notNull(),
    verified: boolean("verified").notNull().default(true),
    failedVerificationCount: integer("failed_verification_count").notNull().default(0),
    lockedUntil: timestamp("locked_until", { withTimezone: true }),
  },
  (table) => [index("two_factor_user_idx").on(table.userId)],
);

export const verification = pgTable("verification", {
  id: uuid("id").primaryKey().defaultRandom(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const organization = pgTable(
  "organization",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    seatLimit: integer("seat_limit").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("organization_slug_unique").on(table.slug)],
);

export const member = pgTable(
  "member",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    role: roleEnum("role").notNull().default("support"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("member_org_user_unique").on(table.organizationId, table.userId),
  ],
);

export const invitation = pgTable(
  "invitation",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    role: roleEnum("role").notNull().default("support"),
    token: text("token").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    acceptedAt: timestamp("accepted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("invitation_token_unique").on(table.token)],
);

// 商业 ---------------------------------------------------------------------

export const order = pgTable(
  "order",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "restrict" }),
    organizationId: uuid("organization_id").references(() => organization.id, {
      onDelete: "set null",
    }),
    provider: text("provider").notNull(),
    providerOrderId: text("provider_order_id").notNull(),
    amountCents: integer("amount_cents").notNull(),
    currency: text("currency").notNull().default("usd"),
    seatLimit: integer("seat_limit").notNull().default(1),
    status: text("status").notNull().default("pending"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("order_provider_id_unique").on(table.provider, table.providerOrderId)],
);

export const payment = pgTable(
  "payment",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => order.id, { onDelete: "cascade" }),
    providerPaymentId: text("provider_payment_id").notNull(),
    amountCents: integer("amount_cents").notNull(),
    status: text("status").notNull(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("payment_provider_id_unique").on(table.providerPaymentId)],
);

export const refund = pgTable("refund", {
  id: uuid("id").primaryKey().defaultRandom(),
  paymentId: uuid("payment_id")
    .notNull()
    .references(() => payment.id, { onDelete: "cascade" }),
  providerRefundId: text("provider_refund_id").notNull(),
  amountCents: integer("amount_cents").notNull(),
  reason: text("reason"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const entitlement = pgTable(
  "entitlement",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => user.id, { onDelete: "cascade" }),
    organizationId: uuid("organization_id").references(() => organization.id, {
      onDelete: "cascade",
    }),
    scope: text("scope").notNull().default("pro"),
    source: text("source").notNull(),
    orderId: uuid("order_id").references(() => order.id, { onDelete: "set null" }),
    // 一次性买断为空；年订阅写到期时间。
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("entitlement_user_idx").on(table.userId),
    index("entitlement_org_idx").on(table.organizationId),
  ],
);

// 产品与版本 ---------------------------------------------------------------

export const item = pgTable(
  "item",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    kind: kindEnum("kind").notNull().default("component"),
    tier: tierEnum("tier").notNull().default("free"),
    status: registryStatusEnum("status").notNull().default("beta"),
    contract: jsonb("contract").$type<RegistryContract | null>(),
    category: text("category").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    descriptionZh: text("description_zh"),
    whenToUse: text("when_to_use"),
    whenToUseZh: text("when_to_use_zh"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("item_name_unique").on(table.name)],
);

export const itemVersion = pgTable(
  "item_version",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemId: uuid("item_id")
      .notNull()
      .references(() => item.id, { onDelete: "cascade" }),
    version: text("version").notNull(),
    gitSha: text("git_sha"),
    publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
    breaking: boolean("breaking").notNull().default(false),
  },
  (table) => [uniqueIndex("item_version_unique").on(table.itemId, table.version)],
);

export const itemFile = pgTable(
  "item_file",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemVersionId: uuid("item_version_id")
      .notNull()
      .references(() => itemVersion.id, { onDelete: "cascade" }),
    path: text("path").notNull(),
    target: text("target").notNull(),
    content: text("content").notNull(),
    sha256: text("sha256").notNull(),
  },
  (table) => [uniqueIndex("item_file_unique").on(table.itemVersionId, table.path)],
);

export const release = pgTable(
  "release",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    version: text("version").notNull(),
    summary: text("summary"),
    releasedAt: timestamp("released_at", { withTimezone: true }).notNull().defaultNow(),
    manifest: jsonb("manifest").notNull(),
  },
  (table) => [uniqueIndex("release_version_unique").on(table.version)],
);

export const publishJob = pgTable(
  "publish_job",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    version: text("version").notNull(),
    status: publishStatusEnum("status").notNull().default("draft"),
    gitSha: text("git_sha"),
    log: text("log"),
    createdBy: uuid("created_by").references(() => user.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
  },
  (table) => [uniqueIndex("publish_job_version_unique").on(table.version)],
);

// 内容 ---------------------------------------------------------------------

export const itemDoc = pgTable(
  "item_doc",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemId: uuid("item_id")
      .notNull()
      .references(() => item.id, { onDelete: "cascade" }),
    locale: text("locale").notNull().default("zh"),
    props: jsonb("props").notNull().default([]),
    a11y: jsonb("a11y").notNull().default([]),
    keyboard: jsonb("keyboard").notNull().default([]),
    motion: text("motion"),
    responsive: text("responsive"),
    performance: text("performance"),
    notesForAi: text("notes_for_ai"),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("item_doc_unique").on(table.itemId, table.locale)],
);

export const docDraft = pgTable("doc_draft", {
  id: uuid("id").primaryKey().defaultRandom(),
  itemId: uuid("item_id")
    .notNull()
    .references(() => item.id, { onDelete: "cascade" }),
  locale: text("locale").notNull().default("zh"),
  payload: jsonb("payload").notNull(),
  status: text("status").notNull().default("draft"),
  createdBy: uuid("created_by").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const docRevision = pgTable("doc_revision", {
  id: uuid("id").primaryKey().defaultRandom(),
  itemId: uuid("item_id")
    .notNull()
    .references(() => item.id, { onDelete: "cascade" }),
  version: text("version").notNull(),
  payload: jsonb("payload").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// AI 与令牌 ---------------------------------------------------------------

export const mcpClient = pgTable("mcp_client", {
  id: uuid("id").primaryKey().defaultRandom(),
  clientId: text("client_id").notNull(),
  clientName: text("client_name"),
  redirectUris: jsonb("redirect_uris").notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const mcpGrant = pgTable("mcp_grant", {
  id: uuid("id").primaryKey().defaultRandom(),
  clientId: text("client_id").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  scope: text("scope").notNull().default("read"),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const oauthCode = pgTable(
  "oauth_code",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    clientId: text("client_id").notNull(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    redirectUri: text("redirect_uri").notNull(),
    codeHash: text("code_hash").notNull(),
    codeChallenge: text("code_challenge").notNull(),
    scope: text("scope").notNull().default("mcp:read"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    usedAt: timestamp("used_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("oauth_code_hash_unique").on(table.codeHash)],
);

export const mcpToken = pgTable(
  "mcp_token",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    clientId: text("client_id").notNull(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull(),
    scope: text("scope").notNull().default("mcp:read"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("mcp_token_hash_unique").on(table.tokenHash)],
);

export const apiToken = pgTable(
  "api_token",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    prefix: text("prefix").notNull(),
    tokenHash: text("token_hash").notNull(),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("api_token_hash_unique").on(table.tokenHash),
    index("api_token_user_idx").on(table.userId),
  ],
);

export const tokenUsage = pgTable("token_usage", {
  id: uuid("id").primaryKey().defaultRandom(),
  tokenId: uuid("token_id")
    .notNull()
    .references(() => apiToken.id, { onDelete: "cascade" }),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
  count: integer("count").notNull().default(0),
});

export const skillFile = pgTable(
  "skill_file",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    tier: tierEnum("tier").notNull().default("free"),
    content: text("content").notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("skill_file_name_unique").on(table.name)],
);

export const itemEmbedding = pgTable(
  "item_embedding",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemId: uuid("item_id")
      .notNull()
      .references(() => item.id, { onDelete: "cascade" }),
    model: text("model").notNull(),
    embedding: vector("embedding", { dimensions: 1536 }).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("item_embedding_unique").on(table.itemId, table.model)],
);

// 事件与审计 ---------------------------------------------------------------

export const event = pgTable(
  "event",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: text("type").notNull(),
    itemName: text("item_name"),
    userId: uuid("user_id").references(() => user.id, { onDelete: "set null" }),
    metadata: jsonb("metadata"),
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("event_type_idx").on(table.type),
    index("event_created_idx").on(table.createdAt),
  ],
);

export const searchQuery = pgTable("search_query", {
  id: uuid("id").primaryKey().defaultRandom(),
  query: text("query").notNull(),
  source: text("source").notNull(),
  hitCount: integer("hit_count").notNull().default(0),
  topItem: text("top_item"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const deliveryLog = pgTable(
  "delivery_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => user.id, { onDelete: "set null" }),
    tokenId: uuid("token_id").references(() => apiToken.id, { onDelete: "set null" }),
    itemName: text("item_name").notNull(),
    version: text("version").notNull(),
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("delivery_log_item_idx").on(table.itemName)],
);

export const adminAudit = pgTable("admin_audit", {
  id: uuid("id").primaryKey().defaultRandom(),
  actorId: uuid("actor_id").references(() => user.id, { onDelete: "set null" }),
  action: text("action").notNull(),
  target: text("target").notNull(),
  diff: jsonb("diff"),
  ipHash: text("ip_hash"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const webhookEvent = pgTable(
  "webhook_event",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    provider: text("provider").notNull(),
    eventId: text("event_id").notNull(),
    payload: jsonb("payload").notNull(),
    processedAt: timestamp("processed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("webhook_event_unique").on(table.provider, table.eventId)],
);

export type Role = (typeof roleEnum.enumValues)[number];
export type Tier = (typeof tierEnum.enumValues)[number];
export type Kind = (typeof kindEnum.enumValues)[number];
