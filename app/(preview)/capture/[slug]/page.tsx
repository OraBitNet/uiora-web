import type { Metadata } from "next";
import { ExampleBody, getExamples } from "@/components/site/examples";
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

  const example = getExamples(slug)?.[0];
  return (
    <CaptureStage wide={wide === "1"}>
      {example ? <ExampleBody slug={slug} example={example} /> : <p>missing: {slug}</p>}
    </CaptureStage>
  );
}