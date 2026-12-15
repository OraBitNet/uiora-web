import { assertConfigWritable, envDatabaseUrl, storedConfig } from "@/lib/config";
import {
  completeInstallation,
  createOwner,
  generateSecret,
  isPostgresUrl,
  probeDatabase,
} from "@/lib/setup";
import { fail, messageOf, setupGuard } from "@/lib/setup/http";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Body {
  siteUrl?: string;
  databaseUrl?: string;
  email?: string;
  password?: string;
  name?: string;
}

export async function POST(request: Request) {
  const blocked = setupGuard(request);
  if (blocked) return blocked;

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return fail("请求格式不正确。");
  }

  const rawSiteUrl = String(body.siteUrl ?? "").trim().replace(/\/+$/, "");
  const fromEnv = envDatabaseUrl();
  const connectionString = fromEnv || String(body.databaseUrl ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const name = String(body.name ?? "").trim() || "Owner";

  let parsedSite: URL;
  try {
    parsedSite = new URL(rawSiteUrl);
  } catch {
    return fail("站点地址不是合法 URL。");
  }
  if (!/^https?:$/.test(parsedSite.protocol)) {
    return fail("站点地址必须以 http:// 或 https:// 开头。");
  }
  if (!isPostgresUrl(connectionString)) {
    return fail(
      fromEnv
        ? "环境变量 DATABASE_URL 不是合法的 PostgreSQL 连接串。"
        : "数据库连接串必须以 postgres:// 开头。",
    );
  }
  if (!EMAIL.test(email)) {
    return fail("请输入合法的邮箱地址。");
  }
  if (password.length < 8) {
    return fail("密码至少 8 位。");
  }

  try {
    assertConfigWritable();
  } catch {
    return fail("配置目录不可写，请检查 config 卷的挂载与权限。", 500);
  }

  try {
    const probe = await probeDatabase(connectionString);
    if (probe.tables === 0) {
      return fail("数据库还没有建表，请先执行上一步的初始化。", 409);
    }
  } catch (error) {
    return fail(`无法连接数据库：${messageOf(error)}`, 502);
  }

  // 只有显式提供过密钥才复用；否则生成随机值，绝不写入开发用占位串。
  const secret =
    process.env.BETTER_AUTH_SECRET?.trim() || storedConfig()?.authSecret || generateSecret();

  try {
    await createOwner({
      connectionString,
      siteUrl: rawSiteUrl,
      secret,
      email,
      password,
      name,
    });
  } catch (error) {
    return fail(`创建管理员失败：${messageOf(error)}`, 400);
  }

  try {
    completeInstallation({
      siteUrl: rawSiteUrl,
      databaseUrl: connectionString,
      authSecret: secret,
      installedAt: new Date().toISOString(),
    });
  } catch (error) {
    return fail(`写入配置失败：${messageOf(error)}`, 500);
  }

  // 配置写入后，数据库与鉴权实例会按新配置重建，无需重启进程。
  return Response.json({
    ok: true,
    restarting: false,
    loginUrl: `${rawSiteUrl}/login`,
  });
}
