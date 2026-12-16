import type { BlockCodeExample } from "./types.ts";
import { loginCenteredExample } from "./login-centered.ts";
import { loginImmersiveExample } from "./login-immersive.ts";
import { loginSplitExample } from "./login-split.ts";
import { magicLinkExample } from "./magic-link.ts";
import { multiStepFormExample } from "./multi-step-form.ts";
import { onboardingIllustrationExample } from "./onboarding-illustration.ts";
import { otpInputExample } from "./otp-input.ts";
import { signInExample } from "./sign-in.ts";
import { signupFormExample } from "./signup-form.ts";
import { twoFactorSetupExample } from "./two-factor-setup.ts";

export type { BlockCodeExample } from "./types.ts";

/** 区块 slug 到完整接入示例的映射；当前覆盖「认证」分类的全部区块。 */
export const blockCodeExamples: Record<string, BlockCodeExample> = {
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
};

export function blockCodeExampleFor(name: string): BlockCodeExample | undefined {
  return blockCodeExamples[name];
}
