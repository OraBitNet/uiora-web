import demos from "@/content/generated/examples.json";
import type { Example } from "./types";

export const interactiveLibraryExamples: Record<string, Example[]> = {
  "spoiler-dust": [{ title: "隐藏内容", demo: "SpoilerDustDemo", canvas: true, shell: true, code: demos.items["spoiler-dust"].SpoilerDustDemo }],
  "stretch-refresh": [{ title: "下拉刷新", demo: "StretchRefreshDemo", canvas: true, shell: true, code: demos.items["stretch-refresh"].StretchRefreshDemo }],
  "team-switcher": [{ title: "工作区切换", demo: "WorkspacePicker", canvas: true, shell: true, code: demos.items["team-switcher"].WorkspacePicker }],
  "ticket-tear": [{ title: "票券撕裂", demo: "TicketTearDemo", canvas: true, shell: true, code: demos.items["ticket-tear"].TicketTearDemo }],
  "time-dial": [{ title: "时间表盘", demo: "TimeDialDemo", canvas: true, shell: true, code: demos.items["time-dial"].TimeDialDemo }],
  "tone-tuner": [{ title: "语气调节", demo: "ResponseTone", canvas: true, shell: true, code: demos.items["tone-tuner"].ResponseTone }],
  "trial-banner": [{ title: "试用状态", demo: "TrialEnding", canvas: true, shell: true, code: demos.items["trial-banner"].TrialEnding }],
  "typewriter-terminal": [{ title: "终端脚本", demo: "TypewriterTerminalDemo", canvas: true, shell: true, code: demos.items["typewriter-terminal"].TypewriterTerminalDemo }],
  "upgrade-prompt": [{ title: "升级提示", demo: "FeatureLimit", canvas: true, shell: true, code: demos.items["upgrade-prompt"].FeatureLimit }],
  "voice-recorder": [{ title: "语音记录", demo: "VoiceRecorderDemo", canvas: true, shell: true, code: demos.items["voice-recorder"].VoiceRecorderDemo }],
  "wallet-stack": [{ title: "卡包堆叠", demo: "WalletStackDemo", canvas: true, shell: true, code: demos.items["wallet-stack"].WalletStackDemo }],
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
  "photo-grid": [
    {
      title: "沙漠旅行相册",
      demo: "DesertWeekend",
      canvas: true,
      shell: true,
      code: demos.items["photo-grid"].DesertWeekend,
    },
  ],
  "prize-wheel": [
    {
      title: "转动抽奖",
      demo: "LaunchRewards",
      canvas: true,
      shell: true,
      code: demos.items["prize-wheel"].LaunchRewards,
    },
  ],
  "product-gallery": [
    {
      title: "亚麻床品选购",
      demo: "LinenSet",
      canvas: true,
      shell: true,
      code: demos.items["product-gallery"].LinenSet,
    },
  ],
  "referral-card": [
    {
      title: "好友邀请与奖励",
      demo: "InviteFriends",
      canvas: true,
      shell: true,
      code: demos.items["referral-card"].InviteFriends,
    },
  ],
  "sand-text": [
    {
      title: "沙粒文字",
      demo: "ShiftingWords",
      canvas: true,
      shell: true,
      code: demos.items["sand-text"].ShiftingWords,
    },
  ],
  "share-sheet": [
    {
      title: "分享发布计划",
      demo: "LaunchPlan",
      canvas: true,
      shell: true,
      code: demos.items["share-sheet"].LaunchPlan,
    },
  ],
  "sheet-stack": [
    {
      title: "分层个人设置",
      demo: "ProfileSettings",
      canvas: true,
      shell: true,
      code: demos.items["sheet-stack"].ProfileSettings,
    },
  ],
  "skeleton-morph": [
    {
      title: "个人资料加载",
      demo: "ProfileCard",
      canvas: true,
      shell: true,
      code: demos.items["skeleton-morph"].ProfileCard,
    },
  ],
  "slide-to-confirm": [
    {
      title: "滑动确认转账",
      demo: "SendTickets",
      canvas: true,
      shell: true,
      code: demos.items["slide-to-confirm"].SendTickets,
    },
  ],
  "social-proof-toast": [
    {
      title: "近期活动通知",
      demo: "RecentActivity",
      canvas: true,
      shell: true,
      code: demos.items["social-proof-toast"].RecentActivity,
    },
  ],
};
