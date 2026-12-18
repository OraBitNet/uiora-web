import { ImageResponse } from "next/og";
import { getRegistryItem } from "@/content/generated/registry";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "uiora component";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  const visible = item?.type === "registry:ui" && item.tier === "free" ? item : undefined;
  const title = visible?.title ?? "uiora";
  const description =
    visible?.description ?? "React components distributed as a shadcn registry.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#171717",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#32f08c",
            }}
          />
          <div style={{ fontSize: 32, letterSpacing: -0.5 }}>uiora</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#a1a1aa", maxWidth: 900 }}>{description}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#a1a1aa" }}>
          <span>React · CSS Modules · shadcn registry</span>
          <span>ui.orabit.net</span>
        </div>
      </div>
    ),
    size,
  );
}
