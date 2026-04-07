import { ProductCategory } from "./constants";
import { UserProfile } from "@/types";

/**
 * ID-based Recommendation Logic
 * Directly maps user selection (targetCategory) to Product Category.
 * Applies safety overrides for gender/age specific constraints.
 */
export function getRecommendation(targetCategory: string, userProfile?: Partial<UserProfile>): ProductCategory {
    let finalCategory = targetCategory as ProductCategory;

    // Gender Safety Checks to prevent invalid recommendations
    if (userProfile?.gender) {
        const gender = userProfile.gender.toLowerCase();

        // 1. Female Protection
        if (gender === 'female' || gender === 'women' || gender === '여성') {
            if (finalCategory === '남성 활력') {
                console.log(`[Gender Safety] Female cannot have '남성 활력' -> Remapping to '간 피로/활력'`);
                return "간 피로/활력";
            }
        }

        // 2. Male Protection
        if (gender === 'male' || gender === 'men' || gender === '남성') {
            if (finalCategory === '여성 갱년기') {
                console.log(`[Gender Safety] Male cannot have '여성 갱년기' -> Remapping to '간 피로/활력'`);
                return "간 피로/활력";
            }
        }
    }

    return finalCategory;
}

// Deprecated: Old Strict Mapping (kept for reference if needed, but unused in new flow)
export const CATEGORY_MAPPING: Record<string, string[]> = {};
export function getStrictCategory(symptoms: string[], userProfile?: { gender: string }): ProductCategory {
    return "장 건강/유산균"; // Stub
}
