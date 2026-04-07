
import { generateCausalAnalysis } from "../lib/lifestyle-analysis";
import { UserProfile } from "../types";

// Mock Data
const mockProfileBase: Partial<UserProfile> = {
    gender: 'male',
    ageGroup: '30s',
};

// Case 1: Joint + Coffee + "허리 디스크"
const case1_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    caffeineIntake: { value: 'high', keywords: ['마그네슘/미네랄 고갈 심각', '카페인 섭취'] },
};
const case1_category = "관절/연골/뼈";
const case1_symptom = "허리 디스크";

console.log(`\n--- Case 1: ${case1_category} / ${case1_symptom} ---`);
console.log(generateCausalAnalysis(case1_category, case1_profile, case1_symptom));

// Case 2: Eye + Sun Lack + "눈 밑 떨림"
const case2_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    sunlightExposure: { value: 'critical', keywords: ['비타민D 초고함량 필요', '실내 활동'] },
};
const case2_category = "눈 건강/루테인";
const case2_symptom = "눈 밑 떨림";

console.log(`\n--- Case 2: ${case2_category} / ${case2_symptom} ---`);
console.log(generateCausalAnalysis(case2_category, case2_profile, case2_symptom));

// Case 3: Gut + Coffee + "소화 불량"
// Note: Category "장 건강/유산균"
const case3_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    caffeineIntake: { value: 'high', keywords: ['마그네슘/미네랄 고갈 심각', '카페인 섭취'] },
};
const case3_category = "장 건강/유산균";
const case3_symptom = "소화 불량";

console.log(`\n--- Case 3: ${case3_category} / ${case3_symptom} ---`);
console.log(generateCausalAnalysis(case3_category, case3_profile, case3_symptom));
