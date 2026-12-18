import type { BlockCodeExample } from "./types.ts";
import { billingOverviewExample } from "./billing-overview.ts";
import { cancelFlowExample } from "./cancel-flow.ts";
import { fileUploadExample } from "./file-upload.ts";
import { loginCenteredExample } from "./login-centered.ts";
import { loginImmersiveExample } from "./login-immersive.ts";
import { loginSplitExample } from "./login-split.ts";
import { magicLinkExample } from "./magic-link.ts";
import { mediaPlayerExample } from "./media-player.ts";
import { multiStepFormExample } from "./multi-step-form.ts";
import { notificationPreferencesExample } from "./notification-preferences.ts";
import { onboardingSurveyExample } from "./onboarding-survey.ts";
import { onboardingIllustrationExample } from "./onboarding-illustration.ts";
import { otpInputExample } from "./otp-input.ts";
import { securitySettingsExample } from "./security-settings.ts";
import { signInExample } from "./sign-in.ts";
import { settingsCommandExample } from "./settings-command.ts";
import { settingsPageExample } from "./settings-page.ts";
import { signupFormExample } from "./signup-form.ts";
import { spendAlertExample } from "./spend-alert.ts";
import { twoFactorSetupExample } from "./two-factor-setup.ts";
import { usageBillingExample } from "./usage-billing.ts";

export type { BlockCodeExample } from "./types.ts";

/** 区块 slug 到完整接入示例的映射；覆盖「认证」与「设置」分类的全部区块。 */
export const blockCodeExamples: Record<string, BlockCodeExample> = {
  "file-upload": fileUploadExample,
  "media-player": mediaPlayerExample,
  "otp-input": otpInputExample,
  "sign-in": signInExample,
  "login-centered": loginCenteredExample,
  "signup-form": signupFormExample,
  "login-split": loginSplitExample,
  "login-immersive": loginImmersiveExample,
  "onboarding-illustration": onboardingIllustrationExample,
  "multi-step-form": multiStepFormExample,
  "two-factor-setup": twoFactorSetupExample,
  "magic-link": magicLinkExample,
  "settings-page": settingsPageExample,
  "settings-command": settingsCommandExample,
  "security-settings": securitySettingsExample,
  "billing-overview": billingOverviewExample,
  "cancel-flow": cancelFlowExample,
  "spend-alert": spendAlertExample,
  "usage-billing": usageBillingExample,
  "onboarding-survey": onboardingSurveyExample,
  "notification-preferences": notificationPreferencesExample,
};

export function blockCodeExampleFor(name: string): BlockCodeExample | undefined {
  return blockCodeExamples[name];
}
