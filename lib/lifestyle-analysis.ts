
// 라이프스타일 갭 필링 분석 유틸리티 (Advanced Version)
// 공식: [개인화 서두] + [복합 원인 분석] + [의학적 Fact] + [솔루션]

import { UserProfile } from "@/types";
import { LIFESTYLE_LOGIC, MEDICAL_FACTS, getLogic } from "./logic-matrix";
import { ProductCategory } from "./constants";
import {
    NUTRIENT_DEPLETION_DATA,
    INTAKE_PERCENTAGES,
    getSeverityLevel,
    type SeverityLevel,
    type NutrientDepletionInfo
} from "./constants";
import {
    KEYWORD_NUTRIENT_MAP,
    LIFESTYLE_COMMENTS,
    extractLifestyleKeywords,
    getMissingNutrients
} from "./analysis-helpers"; // Helper functions moved or kept if not exported, re-implementing helpers here for clarity if small.

// Re-using helper logic or defining here if not exported
function _extractLifestyleKeywords(profile: Partial<UserProfile>): string[] {
    const keywords: string[] = [];
    if (profile.sunlightExposure?.keywords) keywords.push(...profile.sunlightExposure.keywords);
    if (profile.caffeineIntake?.keywords) keywords.push(...profile.caffeineIntake.keywords);
    if (profile.seafoodIntake?.keywords) keywords.push(...profile.seafoodIntake.keywords);
    if (profile.vegetableIntake?.keywords) keywords.push(...profile.vegetableIntake.keywords);
    return keywords;
}

/**
 * 라이프스타일 패턴 분석 (복합 요인 우선 감지)
 */
function analyzePattern(keywords: string[]): string {
    const hasIndoor = keywords.some(k => k.includes('실내') || k.includes('비타민D'));
    const hasCaffeine = keywords.some(k => k.includes('카페인') || k.includes('미네랄') || k.includes('마그네슘'));
    const hasSeafoodGap = keywords.some(k => k.includes('오메가3') || k.includes('식단') || k.includes('생선'));
    const hasVegetableGap = keywords.some(k => k.includes('비타민') || k.includes('기초 영양') || k.includes('식이섬유'));

    // Priority Combinations (Worst cases first)
    if (hasIndoor && hasCaffeine) return 'indoor_caffeine';
    if (hasSeafoodGap && hasVegetableGap) return 'diet_imbalance';

    // Single Factors
    if (hasIndoor) return 'sun_lack';
    if (hasCaffeine) return 'coffee_heavy';
    if (hasSeafoodGap) return 'fish_lack';
    if (hasVegetableGap) return 'veggie_lack';

    return 'normal';
}

/**
 * 정밀 원인 분석 텍스트 생성 (Scientific & Personalized)
 */
export function generateCausalAnalysis(
    category: string,
    profile: Partial<UserProfile>,
    userSymptom: string = "건강"
): string {
    const safeCategory = category as ProductCategory;
    const keywords = _extractLifestyleKeywords(profile);
    const pattern = analyzePattern(keywords);

    // 1. Personalized Intro (Targeting User Persona)
    const age = profile.ageGroup?.replace('s', '대') || '';
    const gender = profile.gender === 'male' ? '남성' : '여성';

    let text = `고객님의 **${age} ${gender}** 라이프스타일과 선택하신 **${userSymptom}** 고민을 종합적으로 분석했습니다.\n\n`;

    // 2. Risk Analysis (Using Logic Matrix)
    const logic = getLogic(safeCategory);
    let analysisContent = "";

    // Type-safe property access
    if (pattern === 'indoor_caffeine' && logic.indoor_caffeine) {
        analysisContent = logic.indoor_caffeine;
    } else if (pattern === 'diet_imbalance' && logic.diet_imbalance) {
        analysisContent = logic.diet_imbalance;
    } else if (pattern === 'sun_lack' && logic.sun_lack) {
        analysisContent = logic.sun_lack;
    } else if (pattern === 'coffee_heavy' && logic.coffee_heavy) {
        analysisContent = logic.coffee_heavy;
    } else if (pattern === 'fish_lack' && logic.fish_lack) {
        analysisContent = logic.fish_lack;
    } else if (pattern === 'veggie_lack' && logic.veggie_lack) {
        analysisContent = logic.veggie_lack;
    } else {
        // Fallback for normal or undefined pattern
        analysisContent = `현재 생활 패턴은 전반적으로 양호하나, **${userSymptom}** 관리를 위해서는 보다 적극적인 영양 공급이 필요합니다.`;
    }

    // Replace Placeholder
    text += analysisContent.replace(/{symptom}/g, userSymptom) + "\n\n";

    // 3. Medical Fact (Doctor's Note) for Credibility
    const fact = MEDICAL_FACTS[safeCategory];
    if (fact) {
        text += `💡 **전문가 Tip**: ${fact}\n\n`;
    }

    // 4. Solution Bridge
    text += `따라서 단순한 증상 완화를 넘어, 분석된 부족 영양소를 채워주는 맞춤형 솔루션이 필요합니다.`;

    return text;
}

// Re-export deprecated or used functions to maintain compatibility
export { extractLifestyleKeywords, generateGapFillingComment, getMissingNutrients, calculateNutrientDepletion } from "./analysis-helpers"; 
