// ===============================================
// PRODUCT CATEGORIES - Korean-first Architecture
// ===============================================

// 1. Master Category List (Korean Labels as Source of Truth)
export const PRODUCT_CATEGORIES = [
    "기억력/두뇌",
    "수면/스트레스",
    "혈압/혈행 개선",
    "간 피로/활력",
    "모발/두피",
    "눈 건강/루테인",
    "면역/호흡기",
    "장 건강/유산균",
    "관절/연골/뼈",
    "피부 건조/염증",
    "혈당/식후 관리",
    "남성 활력",
    "여성 갱년기"
] as const;

export type ProductCategory = typeof PRODUCT_CATEGORIES[number];

// 2. Symptom Keyword -> Category Mapping (CRITICAL for Recommendation Accuracy)
// Each category has an array of keywords that, if found in the symptom/nuance, will match to that category.
export const SYMPTOM_CATEGORY_MAP: Record<ProductCategory, string[]> = {
    "관절/연골/뼈": ["관절", "무릎", "허리", "뼈", "디스크", "시큰", "뻣뻣", "연골", "골다공", "담", "뚝뚝", "손목", "어깨"],
    "눈 건강/루테인": ["침침", "건조", "충혈", "떨림", "시력", "노안", "황반", "루테인", "안구", "눈 피로", "눈 건강"],
    "수면/스트레스": ["잠", "불면", "수면", "스트레스", "불안", "초조", "긴장", "우울", "멘탈", "이완"],
    "기억력/두뇌": ["기억력", "집중력", "두통", "지끈", "욱신", "멍함", "두뇌", "뇌", "머리"],
    "장 건강/유산균": ["장", "변비", "설사", "가스", "더부룩", "소화", "속쓰림", "역류", "유산균", "프로바이오틱스"],
    "간 피로/활력": ["피로", "무기력", "활력", "간", "숙취", "에너지", "지침", "아침"],
    "면역/호흡기": ["면역", "감기", "코", "비염", "기침", "목", "호흡", "콧물", "재채기", "프로폴리스"],
    "피부 건조/염증": ["피부", "가려움", "건선", "아토피", "두드러기", "염증", "트러블", "속당김", "주름", "탄력", "여드름", "기미", "미백", "모공", "색소", "건조"],
    "혈압/혈행 개선": ["혈압", "혈행", "순환", "저림", "부종", "찬손발", "혈관"],
    "혈당/식후 관리": ["혈당", "당뇨", "식곤증", "식후", "인슐린"],
    "모발/두피": ["탈모", "모발", "두피", "머리카락", "비듬", "뾰루지"],
    "남성 활력": ["남성", "정력", "전립선", "활력"],
    "여성 갱년기": ["여성", "갱년기", "생리", "폐경", "호르몬"]
};

// 3. Score Calculator
export function calculateCategoryScore(
    symptomKeywords: string[],
    category: ProductCategory
): number {
    const mappingKeywords = SYMPTOM_CATEGORY_MAP[category];
    let score = 0;

    for (const symptom of symptomKeywords) {
        for (const keyword of mappingKeywords) {
            if (symptom.includes(keyword)) {
                score += 100; // Strong match
            }
        }
    }

    return score;
}

// [전체 강제 매핑 테이블]
// 사용자가 선택한 '세부 증상 키워드'가 포함되면 -> '지정된 카테고리'로 즉시 연결
export const FORCE_MAPPING: Record<string, ProductCategory> = {
    // [PRIORITY 1] 피부/미용 (부위명과 결합될 때 피부 고민이 우선이어야 함 예: 눈가 주름, 목 주름)
    "피부": "피부 건조/염증", "미용": "피부 건조/염증", "주름": "피부 건조/염증",
    "탄력": "피부 건조/염증", "속당김": "피부 건조/염증", "여드름": "피부 건조/염증",
    "기미": "피부 건조/염증", "미백": "피부 건조/염증", "잡티": "피부 건조/염증",

    // 1. 관절/연골/뼈 (목, 허리 포함)
    "관절": "관절/연골/뼈", "무릎": "관절/연골/뼈", "허리": "관절/연골/뼈",
    "목": "관절/연골/뼈", "어깨": "관절/연골/뼈", "손목": "관절/연골/뼈",
    "뼈": "관절/연골/뼈", "통증": "관절/연골/뼈", "디스크": "관절/연골/뼈",

    // 2. 눈 건강
    "눈": "눈 건강/루테인", "침침": "눈 건강/루테인", "시력": "눈 건강/루테인",
    "건조": "눈 건강/루테인", "초점": "눈 건강/루테인", "루테인": "눈 건강/루테인",

    // 4. 장 건강
    "장": "장 건강/유산균", "배변": "장 건강/유산균", "가스": "장 건강/유산균",
    "변비": "장 건강/유산균", "설사": "장 건강/유산균", "더부룩": "장 건강/유산균",

    // 5. 간/피로
    "간": "간 피로/활력", "피로": "간 피로/활력", "술": "간 피로/활력",
    "숙취": "간 피로/활력", "만성": "간 피로/활력", "활력": "간 피로/활력",

    // 6. 혈압/혈행
    "혈압": "혈압/혈행 개선", "혈행": "혈압/혈행 개선", "순환": "혈압/혈행 개선",
    "손발": "혈압/혈행 개선", "저림": "혈압/혈행 개선", "붓기": "혈압/혈행 개선",

    // 7. 수면/스트레스
    "수면": "수면/스트레스", "잠": "수면/스트레스", "불면": "수면/스트레스",
    "스트레스": "수면/스트레스", "예민": "수면/스트레스", "긴장": "수면/스트레스",

    // 8. 면역/호흡기
    "면역": "면역/호흡기", "감기": "면역/호흡기", "비염": "면역/호흡기",
    "기관지": "면역/호흡기", "기침": "면역/호흡기", "알레르기": "면역/호흡기",

    // 9. 혈당
    "혈당": "혈당/식후 관리", "당뇨": "혈당/식후 관리", "식후": "혈당/식후 관리",
    "단거": "혈당/식후 관리",

    // 10. 기억력/두뇌
    "기억": "기억력/두뇌", "깜빡": "기억력/두뇌", "집중": "기억력/두뇌", "두뇌": "기억력/두뇌",

    // 11. 모발/두피
    "모발": "모발/두피", "탈모": "모발/두피", "두피": "모발/두피", "머리숱": "모발/두피",

    // 12. 남성 활력
    "전립선": "남성 활력", "지구력": "남성 활력", "쏘팔메토": "남성 활력", "잔뇨": "남성 활력",

    // 13. 여성 갱년기
    "갱년기": "여성 갱년기", "홍조": "여성 갱년기", "폐경": "여성 갱년기", "열감": "여성 갱년기"
};

// 4. Get Best Matching Category from Symptoms
export function getBestCategory(symptoms: string[]): ProductCategory {
    // 1. Force Mapping Check (Priority)
    for (const symptom of symptoms) {
        for (const [key, category] of Object.entries(FORCE_MAPPING)) {
            // If the symptom contains the key (e.g. "눈가 주름" contains "주름")
            if (symptom.includes(key)) {
                return category;
            }
        }
    }

    // 2. Score Calculation (Fallback)
    let bestCategory: ProductCategory = "장 건강/유산균"; // Fallback
    let bestScore = 0;

    for (const category of PRODUCT_CATEGORIES) {
        const score = calculateCategoryScore(symptoms, category);
        if (score > bestScore) {
            bestScore = score;
            bestCategory = category;
        }
    }

    return bestCategory;
}

export const LEGACY_CATEGORY_MAP: Record<string, ProductCategory> = {
    'Blood Sugar': '혈당/식후 관리',
    'Blood Pressure': '혈압/혈행 개선',
    'Bone & Joint': '관절/연골/뼈',
    'Eye Health': '눈 건강/루테인',
    'Gut Health': '장 건강/유산균',
    'Liver & Energy': '간 피로/활력',
    'Brain & Memory': '기억력/두뇌',
    'Sleep & Stress': '수면/스트레스',
    'Hair & Scalp': '모발/두피',
    'Mens Vitality': '남성 활력',
    'Womens Health': '여성 갱년기',
    'Skin Health': '피부 건조/염증',
    'Immune Support': '면역/호흡기'
};

// Backward compat: CATEGORY_LABELS (alias for LEGACY_CATEGORY_MAP with reversed key-value)
export const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
    Object.entries(LEGACY_CATEGORY_MAP).map(([eng, kor]) => [eng, kor])
);

// Helper: Normalize category to Korean
export function normalizeCategory(cat: string | undefined): ProductCategory | undefined {
    if (!cat) return undefined;
    // If already Korean category
    if (PRODUCT_CATEGORIES.includes(cat as ProductCategory)) {
        return cat as ProductCategory;
    }
    // Try legacy map
    return LEGACY_CATEGORY_MAP[cat] || undefined;
}

// ===============================================
// HEALTH TIPS (Legal-safe general wellness advice)
// ===============================================
export const CATEGORY_HEALTH_TIPS: Record<ProductCategory, string> = {
    "관절/연골/뼈": "관절 건강을 위해서는 무리한 운동보다 가벼운 평지 걷기가 좋습니다. 온찜질은 혈액순환을 돕고 일상적인 불편함 완화에 도움이 됩니다.",
    "눈 건강/루테인": "장시간 화면 사용 시 50분마다 10분씩 눈을 쉬게 하고, 먼 곳을 바라보는 습관이 눈 건강에 도움이 됩니다.",
    "수면/스트레스": "취침 2시간 전 스마트폰 사용을 줄이고, 따뜻한 물로 샤워하는 것이 숙면에 도움이 됩니다. 규칙적인 수면 시간을 유지해보세요.",
    "기억력/두뇌": "규칙적인 유산소 운동과 충분한 수면은 두뇌 건강 유지에 도움이 됩니다. 새로운 취미를 배우는 것도 좋은 방법입니다.",
    "장 건강/유산균": "식이섬유가 풍부한 채소와 과일을 꾸준히 섭취하고, 물을 충분히 마시는 것이 장 건강 관리에 도움이 됩니다.",
    "간 피로/활력": "충분한 수면과 규칙적인 생활 리듬이 활력 유지에 중요합니다. 과도한 음주는 피하고 균형 잡힌 식사를 권장합니다.",
    "면역/호흡기": "손 씻기를 생활화하고, 적절한 실내 습도(40~60%)를 유지하는 것이 호흡기 건강 관리에 도움이 됩니다.",
    "피부 건조/염증": "충분한 수분 섭취와 적절한 보습이 피부 건강 관리의 기본입니다. 자극적인 화학 성분의 제품은 피하는 것이 좋습니다.",
    "혈압/혈행 개선": "싱겁게 먹는 식습관과 규칙적인 걷기 운동이 혈행 건강 관리에 도움이 됩니다. 스트레스 관리도 중요합니다.",
    "혈당/식후 관리": "식후 가벼운 산책은 혈당 관리에 도움이 될 수 있습니다. 정제 탄수화물보다 통곡물을 선택해보세요.",
    "모발/두피": "두피를 청결하게 유지하고, 과도한 열기구 사용은 피하는 것이 좋습니다. 단백질이 풍부한 균형 잡힌 식사를 권장합니다.",
    "남성 활력": "규칙적인 운동과 충분한 수면이 활력 유지에 중요합니다. 아연이 풍부한 음식(굴, 견과류 등)도 도움이 될 수 있습니다.",
    "여성 갱년기": "규칙적인 유산소 운동과 칼슘, 비타민D가 풍부한 식단이 도움이 됩니다. 스트레스 관리와 충분한 휴식을 권장합니다."
};

// ===============================================
// NUTRIENT DEPLETION DATA (영양소 고갈 분석)
// ===============================================

export type SeverityLevel = '정상' | '주의' | '부족' | '심각';

export interface NutrientDepletionInfo {
    nutrient: string;
    depletionFactors: string[];  // 이 키워드가 있으면 고갈 상태로 판정
    description: string;         // 고갈 원인 설명
    foodEquivalent: {
        emoji: string;
        food: string;
        amount: string;
        unit: string;
    };
    supplementSolution: string;
}

export const NUTRIENT_DEPLETION_DATA: Record<string, NutrientDepletionInfo> = {
    '비타민D': {
        nutrient: '비타민D',
        depletionFactors: ['실내 활동', '비타민D 합성 부족'],
        description: '햇빛 노출 부족으로 인해 정상인보다 2배 빠른 속도로 비타민D가 소모됩니다.',
        foodEquivalent: {
            emoji: '🥚',
            food: '달걀',
            amount: '15개',
            unit: '매일'
        },
        supplementSolution: '하루 1알로 해결'
    },
    '오메가3': {
        nutrient: '오메가3',
        depletionFactors: ['식단 불균형', '오메가3 직접 보충'],
        description: '등푸른 생선 섭취 부족으로 필수 지방산 공급이 원활하지 않습니다.',
        foodEquivalent: {
            emoji: '🐟',
            food: '고등어',
            amount: '2토막',
            unit: '매일'
        },
        supplementSolution: '하루 1캡슐로 해결'
    },
    '미네랄': {
        nutrient: '미네랄',
        depletionFactors: ['카페인 섭취', '미네랄 손실 케어'],
        description: '카페인의 이뇨 작용으로 인해 미네랄이 빠르게 체외로 배출됩니다.',
        foodEquivalent: {
            emoji: '🥜',
            food: '아몬드',
            amount: '50알',
            unit: '매일'
        },
        supplementSolution: '하루 1정으로 해결'
    },
    '마그네슘': {
        nutrient: '마그네슘',
        depletionFactors: ['카페인 섭취', '미네랄 손실 케어'],
        description: '커피 과다 섭취로 인해 마그네슘이 정상인보다 2배 빠르게 소모됩니다.',
        foodEquivalent: {
            emoji: '🍌',
            food: '바나나',
            amount: '8개',
            unit: '매일'
        },
        supplementSolution: '하루 1정으로 해결'
    },
    '비타민': {
        nutrient: '비타민C/항산화',
        depletionFactors: ['비타민 섭취 부족', '기초 영양 공급'],
        description: '신선한 채소/과일 섭취 부족으로 항산화 영양소가 부족합니다.',
        foodEquivalent: {
            emoji: '🍋',
            food: '레몬',
            amount: '7개',
            unit: '매일'
        },
        supplementSolution: '하루 1정으로 해결'
    },
    '종합비타민': {
        nutrient: '종합비타민',
        depletionFactors: ['비타민 섭취 부족', '기초 영양 공급'],
        description: '불규칙한 식습관으로 인해 여러 필수 영양소가 동시에 부족합니다.',
        foodEquivalent: {
            emoji: '🥗',
            food: '채소 샐러드',
            amount: '3접시',
            unit: '매일'
        },
        supplementSolution: '하루 1알로 해결'
    }
};

// 섭취량 퍼센트 계산 (키워드 기반)
export const INTAKE_PERCENTAGES: Record<string, Record<string, number>> = {
    '비타민D': { '실내 활동': 10, '비타민D 합성 부족': 15, 'default': 50 },
    '오메가3': { '식단 불균형': 20, '오메가3 직접 보충': 15, 'default': 60 },
    '미네랄': { '카페인 섭취': 25, '미네랄 손실 케어': 20, 'default': 55 },
    '마그네슘': { '카페인 섭취': 20, '미네랄 손실 케어': 25, 'default': 55 },
    '비타민': { '비타민 섭취 부족': 25, '기초 영양 공급': 30, 'default': 70 },
    '종합비타민': { '비타민 섭취 부족': 20, '기초 영양 공급': 25, 'default': 65 }
};

// 고갈 심각도 계산
export function getSeverityLevel(percentage: number): SeverityLevel {
    if (percentage >= 70) return '정상';
    if (percentage >= 50) return '주의';
    if (percentage >= 30) return '부족';
    return '심각';
}

// 심각도별 색상 클래스
export function getSeverityColor(severity: SeverityLevel): string {
    switch (severity) {
        case '정상': return 'text-green-600 bg-green-50';
        case '주의': return 'text-yellow-600 bg-yellow-50';
        case '부족': return 'text-orange-600 bg-orange-50';
        case '심각': return 'text-red-600 bg-red-50';
    }
}

// 막대 그래프 색상
export function getBarColor(percentage: number): string {
    if (percentage >= 70) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    if (percentage >= 30) return 'bg-orange-500';
    return 'bg-red-500';
}

// ===============================================
// 카테고리별 식이요법 가이드 데이터 (검증 완료)
// ===============================================
export const DIETARY_GUIDE: Record<ProductCategory, { good: string[]; bad: string[] }> = {
    "기억력/두뇌": {
        good: ["호두/견과류 (뇌세포 보호)", "블루베리 (항산화)", "등푸른 생선 (DHA)"],
        bad: ["튀김류 (혈관 염증)", "과도한 설탕 (집중력 저하)", "가공육 (첨가물)"]
    },
    "수면/스트레스": {
        good: ["따뜻한 우유 (트립토판)", "바나나 (마그네슘)", "상추/체리 (멜라토닌)"],
        bad: ["카페인 (각성 효과)", "매운 야식 (소화 불량)", "술 (수면 질 저하)"]
    },
    "혈압/혈행 개선": {
        good: ["해조류/미역 (피 맑게)", "양파/마늘 (혈전 예방)", "비트 (혈관 확장)"],
        bad: ["짠 국물 (나트륨 과다)", "곱창/내장류 (콜레스테롤)", "인스턴트 (트랜스지방)"]
    },
    "간 피로/활력": {
        good: ["브로콜리 (해독 작용)", "부추 (활력 증진)", "자몽 (간 효소 활성)"],
        bad: ["오래된 기름 (산패 독소)", "술/알코올 (간 손상)", "단 음료 (지방간 유발)"]
    },
    "모발/두피": {
        good: ["검은콩 (단백질/시스테인)", "계란 노른자 (비오틴)", "물 (수분 공급)"],
        bad: ["기름진 음식 (피지 과다)", "급격한 다이어트 (영양 결핍)", "흡연 (혈관 수축)"]
    },
    "눈 건강/루테인": {
        good: ["당근/시금치 (비타민A)", "결명자차 (눈 피로)", "굴 (아연)"],
        bad: ["단 디저트 (신경 손상)", "밀가루 (염증 유발)", "지나친 나트륨 (안압 상승)"]
    },
    "면역/호흡기": {
        good: ["도라지/배 (기관지 보호)", "마늘/생강 (체온 상승)", "버섯 (베타글루칸)"],
        bad: ["찬 음료 (체온 저하)", "과자/설탕 (면역 저하)", "기름진 야식 (염증)"]
    },
    "장 건강/유산균": {
        good: ["요거트/발효식품 (유익균)", "식이섬유 (유익균 먹이)", "따뜻한 물"],
        bad: ["밀가루 (소화 불량)", "항생제 남용 (유익균 사멸)", "붉은 육류 과다"]
    },
    "관절/연골/뼈": {
        good: ["멸치/우유 (칼슘)", "등푸른 생선 (염증 억제)", "두부 (단백질)"],
        bad: ["짠 음식 (칼슘 배출)", "커피 과다 (미네랄 손실)", "탄산음료 (인산)"]
    },
    "피부 건조/염증": {
        good: ["토마토 (라이코펜)", "아보카도 (비타민E)", "물 2L (수분)"],
        bad: ["초콜릿/당분 (여드름)", "튀김 (피지 과다)", "술 (수분 뺏김)"]
    },
    "혈당/식후 관리": {
        good: ["현미/잡곡 (식이섬유)", "여주/돼지감자 (천연 인슐린)", "식초 (혈당 스파이크 방지)"],
        bad: ["흰 쌀밥/빵 (단순 당)", "액상과당 음료 (흡수 빠름)", "달콤한 과일 과다"]
    },
    "남성 활력": {
        good: ["굴/해산물 (아연)", "부추/마늘 (스태미나)", "토마토 (전립선)"],
        bad: ["포화지방 (혈류 방해)", "과음 (호르몬 불균형)", "콩기름 과다"]
    },
    "여성 갱년기": {
        good: ["석류 (식물성 에스트로겐)", "콩/두부 (이소플라본)", "자두 (뼈 건강)"],
        bad: ["카페인 (안면 홍조 악화)", "매운 음식 (열감)", "설탕 (감정 기복)"]
    }
};

