
// Helper functions extracted from original lifestyle-analysis.ts for refactoring
import { UserProfile } from "@/types";
import {
    NUTRIENT_DEPLETION_DATA,
    INTAKE_PERCENTAGES,
    getSeverityLevel,
    type SeverityLevel,
    type NutrientDepletionInfo
} from "./constants";

export const KEYWORD_NUTRIENT_MAP: Record<string, { nutrient: string; description: string }> = {
    '실내 활동': { nutrient: '비타민D', description: '뼈 건강에 필수적인 비타민D' },
    '비타민D 합성 부족': { nutrient: '비타민D', description: '햇빛 부족으로 인한 비타민D' },
    '비타민D 결핍 경고': { nutrient: '비타민D', description: '햇빛 노출 부족으로 비타민D 결핍 우려' },
    '비타민D 초고함량 필요': { nutrient: '비타민D', description: '심각한 햇빛 부족으로 고함량 비타민D 필요' },

    '카페인 섭취': { nutrient: '미네랄', description: '미네랄' },
    '미네랄 손실 케어': { nutrient: '마그네슘', description: '카페인으로 인해 손실되는 마그네슘' },
    '마그네슘/미네랄 고갈 심각': { nutrient: '마그네슘', description: '과도한 카페인으로 인한 마그네슘/미네랄 고갈' },

    '식단 불균형': { nutrient: '오메가3', description: '혈관 건강과 염증 관리에 중요한 오메가3' },
    '오메가3 직접 보충': { nutrient: '오메가3', description: '오메가3' },
    '오메가3 보충 권장': { nutrient: '오메가3', description: '생선 섭취 부족으로 오메가3 보충 권장' },
    '오메가3 필수 섭취 대상': { nutrient: '오메가3', description: '오메가3 결핍으로 인한 필수 섭취 대상' },

    '비타민 섭취 부족': { nutrient: '비타민', description: '항산화 비타민' },
    '기초 영양 공급': { nutrient: '종합비타민', description: '기초 영양소' },
    '종합비타민 필요': { nutrient: '비타민', description: '야채 섭취 부족' },
    '종합비타민/식이섬유 부족': { nutrient: '종합비타민', description: '심각한 야채 섭취 부족' },
};

export const LIFESTYLE_COMMENTS: Record<string, string> = {
    '실내+카페인': '실내 생활이 많고 커피를 즐기시는 편이라 뼈 건강에 필수적인 비타민D와 미네랄이 남들보다 빠르게 소모되고 있습니다.',
    '실내': '주로 실내에서 생활하시는 편이라 햇빛을 통한 비타민D 합성이 부족할 수 있습니다.',
    '카페인': '커피를 즐기시는 편이라 미네랄과 마그네슘이 체외로 빠르게 배출될 수 있습니다.',
    '생선부족': '등푸른 생선 섭취가 적은 편이라 오메가3 지방산을 충분히 섭취하지 못하고 계십니다.',
    '야채부족': '야채와 과일 섭취가 불규칙해 항산화 비타민이 부족할 수 있습니다.',
    '생선+야채부족': '생선과 야채 섭취가 부족해 오메가3와 항산화 영양소가 모두 필요한 상태입니다.',
    '전체부족': '현재 생활 패턴상 여러 필수 영양소가 동시에 부족해질 수 있습니다.',
};

export function extractLifestyleKeywords(profile: Partial<UserProfile>): string[] {
    const keywords: string[] = [];
    if (profile.sunlightExposure?.keywords) keywords.push(...profile.sunlightExposure.keywords);
    if (profile.caffeineIntake?.keywords) keywords.push(...profile.caffeineIntake.keywords);
    if (profile.seafoodIntake?.keywords) keywords.push(...profile.seafoodIntake.keywords);
    if (profile.vegetableIntake?.keywords) keywords.push(...profile.vegetableIntake.keywords);
    return keywords;
}

// Deprecated logic kept for backward compatibility if needed, though likely unused
function analyzePattern(keywords: string[]): string {
    const hasIndoor = keywords.some(k => k.includes('실내') || k.includes('비타민D'));
    const hasCaffeine = keywords.some(k => k.includes('카페인') || k.includes('미네랄') || k.includes('마그네슘'));
    const hasSeafoodGap = keywords.some(k => k.includes('오메가3') || k.includes('식단') || k.includes('생선'));
    const hasVegetableGap = keywords.some(k => k.includes('비타민') || k.includes('기초 영양') || k.includes('식이섬유'));

    if (hasIndoor && hasCaffeine) return '실내+카페인';
    if (hasSeafoodGap && hasVegetableGap) return '생선+야채부족';
    if (hasIndoor && hasSeafoodGap && hasVegetableGap) return '전체부족';
    if (hasIndoor) return '실내';
    if (hasCaffeine) return '카페인';
    if (hasSeafoodGap) return '생선부족';
    if (hasVegetableGap) return '야채부족';

    return '';
}

export function generateGapFillingComment(symptom: string, profile: Partial<UserProfile>): string {
    const keywords = extractLifestyleKeywords(profile);
    if (keywords.length === 0) return '';

    const pattern = analyzePattern(keywords);
    const lifestyleComment = LIFESTYLE_COMMENTS[pattern] || '';

    const nutrients = new Set<string>();
    keywords.forEach(keyword => {
        const mapping = KEYWORD_NUTRIENT_MAP[keyword];
        if (mapping) nutrients.add(mapping.nutrient);
    });
    const nutrientList = Array.from(nutrients).join(', ');

    let comment = `고객님은 현재 [${symptom}] 관리가 가장 시급해 보입니다.\n\n`;
    if (lifestyleComment) comment += `또한, ${lifestyleComment}\n\n`;
    comment += `따라서 증상 완화는 물론, 생활 습관으로 인해 부족해진 ${nutrientList || '영양소'}까지 한 번에 채워주는 이 제품을 추천합니다.`;

    return comment;
}

export function getMissingNutrients(profile: Partial<UserProfile>): string[] {
    const keywords = extractLifestyleKeywords(profile);
    const nutrients = new Set<string>();
    keywords.forEach(keyword => {
        const mapping = KEYWORD_NUTRIENT_MAP[keyword];
        if (mapping) nutrients.add(mapping.nutrient);
    });
    return Array.from(nutrients);
}

export interface NutrientDepletionResult {
    nutrient: string;
    percentage: number;
    severity: SeverityLevel;
    info: NutrientDepletionInfo;
}

export function calculateNutrientDepletion(profile: Partial<UserProfile>): NutrientDepletionResult[] {
    const keywords = extractLifestyleKeywords(profile);
    const results: NutrientDepletionResult[] = [];
    const processedNutrients = new Set<string>();

    for (const keyword of keywords) {
        const mapping = KEYWORD_NUTRIENT_MAP[keyword];
        if (!mapping) continue;

        const nutrientKey = mapping.nutrient;
        if (processedNutrients.has(nutrientKey)) continue;

        const depletionInfo = NUTRIENT_DEPLETION_DATA[nutrientKey];
        if (!depletionInfo) continue;

        const intakeMap = INTAKE_PERCENTAGES[nutrientKey];
        let percentage = intakeMap?.['default'] || 50;

        for (const kw of keywords) {
            if (intakeMap?.[kw] !== undefined && intakeMap[kw] < percentage) {
                percentage = intakeMap[kw];
            }
        }
        const severity = getSeverityLevel(percentage);
        results.push({ nutrient: depletionInfo.nutrient, percentage, severity, info: depletionInfo });
        processedNutrients.add(nutrientKey);
    }

    const severityOrder: Record<SeverityLevel, number> = { '심각': 0, '부족': 1, '주의': 2, '정상': 3 };
    results.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

    return results;
}
