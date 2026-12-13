import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let pool: Pool | undefined;

/**
 * 惰性创建连接池：构建期与页面预渲染不连接数据库，只有真正查询时才需要 DATABASE_URL。
 */
export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL 未配置，数据库相关功能不可用。");
  }
  pool ??= new Pool({ connectionString, max: 10 });
  return drizzle(pool, { schema });
}

export { schema };
