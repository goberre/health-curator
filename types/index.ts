export interface AnalysisContent {
    symptom: string;
    analysis: string;
    recommendation: {
        nutrient: string;
        reason: string;
        product_ids: string[];
        category: TargetCategory;
    };
}

export type TargetCategory =
    | 'Blood Sugar'       // 혈당/식후 관리
    | 'Blood Pressure'    // 혈압/혈행 개선
    | 'Bone & Joint'      // 관절/연골/뼈
    | 'Eye Health'        // 눈 건강/루테인
    | 'Gut Health'        // 장 건강/유산균
    | 'Liver & Energy'    // 간 피로/활력
    | 'Brain & Memory'    // 기억력/두뇌
    | 'Sleep & Stress'    // 수면/스트레스
    | 'Hair & Scalp'      // 모발/두피
    | 'Mens Vitality'     // 남성 활력
    | 'Womens Health'     // 여성 갱년기
    | 'Skin Health'       // 피부 건강
    | 'Immune Support';   // 면역/호흡기

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    rating: number;
    tags: string[];
    affiliateUrl?: string; // Coupang Partners URL
    targetCategory?: string; // Essential for mapping (Strings from Sheet)
    priority?: number; // Sorting Priority (Lower number = Higher matching priority)
    deliveryType?: 'rocket' | 'rocket_global'; // 로켓배송 / 로켓직구

    // Legacy/Optional fields
    currency?: string;
    reviewCount?: number;
    link?: string;
    category?: string;
    nutrients?: string[];
}

// 라이프스타일 답변 타입
export type LifestyleAnswer = {
    value: string;
    keywords: string[];
};

export interface UserProfile {
    gender: 'male' | 'female';
    ageGroup: '10s' | '20s' | '30s' | '40s' | '50s' | '60s+';
    activityLevel?: 'low' | 'moderate' | 'high'; // Optional (deprecated, keeping for backward compat)
    // 라이프스타일 Gap Filling 필드
    sunlightExposure?: LifestyleAnswer;   // ☀️ 햇빛 노출
    caffeineIntake?: LifestyleAnswer;     // ☕ 커피/카페인
    seafoodIntake?: LifestyleAnswer;      // 🐟 생선 섭취
    vegetableIntake?: LifestyleAnswer;    // 🥦 야채/과일
}

export interface DiagnosisResult {
    status: "SAFE" | "CAUTION" | "DANGER";
    summary: string;
    nutrients_needed: string[];
    recommended_products: Product[];
    analysis_content?: AnalysisContent; // Professional Medical Reasoning
    userProfile?: UserProfile;
    // New: User's actual selection path for breadcrumbs
    userSelection?: {
        bodyPart: string;
        detail: string;
        nuances: string[];
    };
    matchedCategory?: string;
    startTime?: number;
}
