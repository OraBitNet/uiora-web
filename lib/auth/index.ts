import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@/lib/db/schema";

/**
 * 连接池惰性建立，构建期不连接数据库。
 * 生产环境必须提供 DATABASE_URL 与 BETTER_AUTH_SECRET。
 */
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ?? "postgres://uiora:uiora@127.0.0.1:5432/uiora",
  max: 10,
});
const db = drizzle(pool, { schema });

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  secret: process.env.BETTER_AUTH_SECRET ?? "development-only-secret",
  baseURL: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  emailAndPassword: {
    enabled: true,
  },
  // schema 的主键都是 uuid；Better Auth 默认生成 base62 字符串，必须覆盖。
  advanced: {
    database: {
      generateId: () => crypto.randomUUID(),
    },
  },
});
