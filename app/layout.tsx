import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { getSeoSettings } from "@/lib/seo-service";
import { AdBanner } from "@/components/ad-banner";
import { PixelManager } from "@/components/analytics/PixelManager";
import { DataSyncer } from "@/components/analytics/DataSyncer";
import { Suspense } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export async function generateMetadata() {
  const seo = await getSeoSettings();

  return {
    title: seo.siteTitle,
    description: seo.siteDescription,
    keywords: seo.keywords.split(',').map(k => k.trim()),
    alternates: {
      canonical: seo.canonicalUrl,
    },
    icons: {
      icon: seo.faviconUrl,
    },
    openGraph: {
      title: seo.siteTitle,
      description: seo.siteDescription,
      images: [seo.ogImage],
      type: "website",
      url: seo.canonicalUrl,
    },
    verification: {
      other: {
        ...(seo.naverVerification ? { 'naver-site-verification': seo.naverVerification } : {}),
        ...(seo.googleVerification ? { 'google-site-verification': seo.googleVerification } : {}),
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const seo = await getSeoSettings();

  // Organization Schema (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": seo.siteTitle,
    "url": seo.canonicalUrl,
    "logo": seo.ogImage,
    "sameAs": []
  };

  return (
    <html lang="ko">
      <body
        className={`${notoSansKr.variable} antialiased pb-[120px]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {seo.googleAnalyticsId && <GoogleAnalytics gaId={seo.googleAnalyticsId} />}

        {children}
        <div className="hidden md:block">
          <AdBanner />
        </div>
        <Suspense fallback={null}>
          <PixelManager />
          <DataSyncer />
        </Suspense>
      </body>
    </html>
  );
}
