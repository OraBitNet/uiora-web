export interface CoreContentOwner {
  path: string;
  owner: string;
  reviewWindowDays: number;
}

/**
 * 源文变化后按此清单通知和排期。它不进入构建阻断条件，也不参与 SEO 发布状态。
 */
export const CORE_CONTENT_OWNERS: readonly CoreContentOwner[] = [
  { path: "/", owner: "web-maintainers", reviewWindowDays: 7 },
  { path: "/components", owner: "component-docs", reviewWindowDays: 7 },
  { path: "/blocks", owner: "component-docs", reviewWindowDays: 7 },
  { path: "/screens", owner: "component-docs", reviewWindowDays: 7 },
  { path: "/docs", owner: "web-maintainers", reviewWindowDays: 7 },
  { path: "/docs/theming", owner: "design-system", reviewWindowDays: 7 },
  { path: "/docs/accessibility", owner: "component-docs", reviewWindowDays: 7 },
  { path: "/docs/ai", owner: "web-maintainers", reviewWindowDays: 7 },
];
