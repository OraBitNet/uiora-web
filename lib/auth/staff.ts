import { eq } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { user } from "@/lib/db/schema";
import type { Role } from "@/lib/auth/roles";

export interface StaffSession {
  user: { id: string; email: string; name?: string | null };
  role: Role;
}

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
  const role = await staffRoleFor(session.user.id);
  if (!role) return null;
  return { user: session.user, role };
}
