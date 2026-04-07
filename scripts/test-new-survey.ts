
import { generateCausalAnalysis } from "../lib/lifestyle-analysis";
import { UserProfile } from "../types";

// Mock Data
const mockProfileBase: Partial<UserProfile> = {
    gender: 'male',
    ageGroup: '30s',
};

// Case 1: Coffee 3+ cups (High) + Joint
const case1_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    caffeineIntake: { value: 'high', keywords: ['마그네슘/미네랄 고갈 심각', '카페인 섭취'] },
};
const case1_category = "관절/연골/뼈";

console.log("--- Case 1: Coffee 3+ cups + Joint ---");
console.log(generateCausalAnalysis(case1_category, case1_profile));

// Case 2: No Fish (Critical) + Joint
const case2_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    seafoodIntake: { value: 'critical', keywords: ['오메가3 필수 섭취 대상', '생선부족'] },
};
const case2_category = "관절/연골/뼈";

console.log("\n--- Case 2: No Fish + Joint ---");
console.log(generateCausalAnalysis(case2_category, case2_profile));

// Case 3: No Sun (Critical) + Bone
// Note: '실내 활동' keyword is present in the new option 'critical'
const case3_profile: Partial<UserProfile> = {
    ...mockProfileBase,
    sunlightExposure: { value: 'critical', keywords: ['비타민D 초고함량 필요', '실내 활동'] },
};
const case3_category = "관절/연골/뼈";

console.log("\n--- Case 3: No Sun + Bone ---");
console.log(generateCausalAnalysis(case3_category, case3_profile));
