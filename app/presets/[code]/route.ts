import { buildPresetRegistryItem, decodePreset } from "@/lib/preset";

/**
 * Preset 短码的 shadcn registry item。
 * ---------------------------------------------------------------------------
 * 短码是唯一输入，服务端只接受固定选项的合法组合；响应可以直接交给
 * `npx shadcn@latest add <url>`，由 CLI 把 token 写入项目的全局样式。
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code: raw } = await params;
  const code = raw.endsWith(".json") ? raw.slice(0, -5) : raw;
  const preset = decodePreset(code);

  if (!preset) {
    return Response.json(
      { error: "Unknown preset code." },
      { status: 404, headers: { "cache-control": "no-store" } },
    );
  }

  return Response.json(buildPresetRegistryItem(preset, code), {
    // 同一短码永远对应同一份 token；短码版本升级时会改用新的前缀。
    headers: { "cache-control": "public, max-age=31536000, immutable" },
  });
}
