
import { generateCausalAnalysis } from "../lib/lifestyle-analysis";
import { UserProfile } from "../types";

// Mock Data
const mockProfileBase: Partial<UserProfile> = {
    gender: 'male',
    ageGroup: '30s',
};

// Case 1: Coffee + Joint
const case1_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    caffeineIntake: { value: 'high', keywords: ['카페인 섭취'] }, // Assuming '카페인 섭취' is the keyword
};
const case1_category = "관절/연골/뼈";

console.log("--- Case 1: Coffee + Joint ---");
console.log(generateCausalAnalysis(case1_category, case1_profile));

// Case 2: Coffee + Sleep
const case2_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    caffeineIntake: { value: 'high', keywords: ['카페인 섭취'] },
};
const case2_category = "수면/스트레스";

console.log("\n--- Case 2: Coffee + Sleep ---");
console.log(generateCausalAnalysis(case2_category, case2_profile));

// Case 3: No Fish + Joint
const case3_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    seafoodIntake: { value: 'low', keywords: ['식단 불균형', '오메가3 직접 보충'] }, // Assuming '식단 불균형' -> '생선부족' mapping logic check
};
// Note: In lib/lifestyle-analysis.ts:
// extractLifestyleKeywords returns profile.seafoodIntake.keywords
// analyzePattern checks: keywords.some(k => k.includes('오메가3') || k.includes('식단')) -> '생선부족' or '생선+야채부족'
const case3_category = "관절/연골/뼈";

console.log("\n--- Case 3: No Fish + Joint ---");
console.log(generateCausalAnalysis(case3_category, case3_profile));

// Case 4: No Sun + Bone
const case4_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    sunlightExposure: { value: 'low', keywords: ['실내 활동'] },
};
const case4_category = "관절/연골/뼈";

console.log("\n--- Case 4: No Sun + Bone ---");
console.log(generateCausalAnalysis(case4_category, case4_profile));
