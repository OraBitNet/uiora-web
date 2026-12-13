"use client";

import { useSearchParams } from "next/navigation";
import { TeamManager } from "@/components/site/team-manager";

export function TeamPageClient() {
  const params = useSearchParams();
  const invite = params.get("invite") ?? undefined;
  return <TeamManager inviteToken={invite} />;
}
