import { skillPackage } from "@/content/skill";

export const dynamic = "force-static";

export function GET() {
  return skillPackage("migrate-from-shadcn");
}
