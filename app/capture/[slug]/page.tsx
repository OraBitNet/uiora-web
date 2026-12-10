import type { Metadata } from "next";
import { CaptureStage } from "./stage";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function CapturePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ wide?: string }>;
}) {
  const { slug } = await params;
  const { wide } = await searchParams;

  return <CaptureStage slug={slug} wide={wide === "1"} />;
}