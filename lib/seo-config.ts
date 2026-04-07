export interface SeoSettings {
    siteTitle: string;
    siteDescription: string;
    keywords: string; // Comma separated
    canonicalUrl: string;
    naverVerification: string;
    googleVerification: string;
    googleAnalyticsId: string;
    ogImage: string;
    faviconUrl: string;
}

export const DEFAULT_SEO: SeoSettings = {
    siteTitle: "헬스 큐레이터 - 나를 위한 영양제 찾기",
    siteDescription: "내 증상에 딱 맞는 영양제를 찾아보세요. 전문가가 큐레이션한 건강기능식품 가이드.",
    keywords: "영양제, 비타민, 유산균, 관절영양제, 눈영양제, 헬스큐레이터",
    canonicalUrl: "https://health-curator.kr",
    naverVerification: "",
    googleVerification: "",
    googleAnalyticsId: "",
    ogImage: "https://health-curator.kr/og-image.png",
    faviconUrl: "/favicon.ico"
};

export const SITE_URL = "https://health-curator.kr";
