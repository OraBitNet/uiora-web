import { eq } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { user } from "@/lib/db/schema";
import type { Role } from "@/lib/auth/roles";

export interface StaffSession {
  user: { id: string; email: string; name?: string | null; twoFactorEnabled: boolean };
  role: Role;
}

/** 员工会话的绝对上限，不能靠滑动续期绕过。 */
export const STAFF_SESSION_MAX_MS = 30 * 60 * 1000;

export async function staffRoleFor(userId: string): Promise<Role | null> {
  const db = getDb();
  const rows = await db
    .select({ staffRole: user.staffRole })
    .from(user)
    .where(eq(user.id, userId))
    .limit(1);
  return rows[0]?.staffRole ?? null;
}

export async function sessionStaff(headers: Headers): Promise<StaffSession | null> {
  const session = await getAuth().api.getSession({ headers });
  if (!session?.user) return null;
  const age = Date.now() - new Date(session.session.createdAt).getTime();
  if (age > STAFF_SESSION_MAX_MS) return null;
  const role = await staffRoleFor(session.user.id);
  if (!role) return null;
  return {
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      twoFactorEnabled: Boolean(session.user.twoFactorEnabled),
    },
    role,
  };
}
