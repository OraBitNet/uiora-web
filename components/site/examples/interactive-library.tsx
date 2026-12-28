import demos from "@/content/generated/examples.json";
import type { Example } from "./types";

export const interactiveLibraryExamples: Record<string, Example[]> = {
  "lightbox-gallery": [
    {
      title: "海岸照片图库",
      demo: "CoastalGallery",
      canvas: true,
      code: demos.items["lightbox-gallery"].CoastalGallery,
    },
  ],
  "link-unfurl": [
    {
      title: "带链接预览的消息",
      demo: "LisbonMessage",
      canvas: true,
      code: demos.items["link-unfurl"].LisbonMessage,
    },
  ],
  "liquid-tab-bar": [
    {
      title: "可拖动标签栏",
      demo: "IslandTabs",
      canvas: true,
      code: demos.items["liquid-tab-bar"].IslandTabs,
    },
  ],
  "live-visitors": [
    {
      title: "实时访客",
      demo: "LiveVisitorsDemo",
      canvas: true,
      code: demos.items["live-visitors"].LiveVisitorsDemo,
    },
  ],
  "morph-loader": [
    {
      title: "形态与结果",
      demo: "MorphLoaderDemo",
      canvas: true,
      code: demos.items["morph-loader"].MorphLoaderDemo,
    },
  ],
  "now-playing": [
    {
      title: "完整播放器",
      demo: "NowPlayingDemo",
      canvas: true,
      code: demos.items["now-playing"].NowPlayingDemo,
    },
  ],
  "observability-trace": [
    {
      title: "结账请求追踪",
      demo: "CheckoutTrace",
      canvas: true,
      code: demos.items["observability-trace"].CheckoutTrace,
    },
  ],
  "orbit-logos": [
    {
      title: "集成轨道",
      demo: "IntegrationsOrbit",
      canvas: true,
      code: demos.items["orbit-logos"].IntegrationsOrbit,
    },
  ],
  "orbit-menu": [
    {
      title: "照片径向操作",
      demo: "PhotoActions",
      canvas: true,
      code: demos.items["orbit-menu"].PhotoActions,
    },
  ],
};
