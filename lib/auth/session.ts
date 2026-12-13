import { getAuth } from "@/lib/auth";

export async function sessionUser(request: Request) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  return session?.user ?? null;
}
