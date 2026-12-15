import { LoginForm } from "@/components/site/login-form";
import { isAdminPath, safeRedirectPath } from "@/lib/auth/redirect";
import { siteUrl } from "@/lib/config";

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const redirectTo = safeRedirectPath(first(params.redirect), siteUrl());
  const expired = first(params.expired) === "1";

  return <LoginForm redirect={redirectTo} adminMode={isAdminPath(redirectTo)} expired={expired} />;
}
