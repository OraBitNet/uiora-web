import { isInstalled } from "@/lib/config";

export const dynamic = "force-dynamic";

/** 安装向导用于在容器重启后确认状态。 */
export function GET() {
  return Response.json({ installed: isInstalled() });
}
