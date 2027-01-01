import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";
import { PreviewPrefetch } from "@/components/site/preview-prefetch";
import { SiteIntlProvider } from "@/components/site/site-intl-provider";
import { SiteHeader } from "@/components/site/site-header";
import { siteUrl } from "@/lib/config";
import {
  LOCALES,
  LOCALE_CONFIG,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";
import { messagesFor } from "@/lib/i18n/messages";
import { translatorFor } from "@/lib/i18n/server";
import { THEME_SCRIPT } from "@/lib/theme-script";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE = siteUrl();

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const t = translatorFor(locale);
  const title = t("pages.homeTitle");
  const description = t("pages.homeDescription");
  return {
    metadataBase: new URL(SITE),
    title: {
      default: title,
      template: "%s · uiora",
    },
    description,
    applicationName: "uiora",
    openGraph: {
      type: "website",
      siteName: "uiora",
      locale: LOCALE_CONFIG[locale].openGraphLocale,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  return <LocaleLayout params={params}>{children}</LocaleLayout>;
}

async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale = value;
  return (
    <html
      lang={LOCALE_CONFIG[locale].htmlLang}
      dir={LOCALE_CONFIG[locale].direction}
      data-accent="blue"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <SiteIntlProvider
          locale={locale}
          messages={messagesFor(locale)}
        >
          <PreviewPrefetch />
          <SiteHeader />
          {children}
        </SiteIntlProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
