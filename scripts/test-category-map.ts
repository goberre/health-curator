import { getStrictCategory } from "../lib/recommendation";

console.log("--- Recommendation Logic Verification (Shell Written) ---");

// Test Cases
const testCases = [
    // 1. Gender Safety: Female + Men's Vitality Keyword
    { 
        input: ["남성 활력", "전립선"], 
        profile: { gender: "female" }, 
        expect: "간 피로/활력", 
        label: "Female + Men's Vitality -> Liver (Safety)" 
    },
    // 2. Gender Safety: Male + Women's Menopause Keyword
    { 
        input: ["여성 갱년기", "폐경"], 
        profile: { gender: "male" }, 
        expect: "간 피로/활력", 
        label: "Male + Women's Menopause -> Liver (Safety)" 
    },
    // 3. Keyword Priority: 'Sleep' keyword in 'Vitality' context
    { 
        input: ["수면", "활력", "피로"], 
        profile: { gender: "female" }, 
        expect: "수면/스트레스", 
        label: "Priority 'Sleep' keyword -> Sleep/Stress" 
    },
    // 4. Normal Case: Liver
    { 
        input: ["피로", "간"], 
        profile: { gender: "male" }, 
        expect: "간 피로/활력", 
        label: "Normal Liver case" 
    },
    // 5. Normal Case: Men + Men's Vitality
    { 
        input: ["전립선"], 
        profile: { gender: "male" }, 
        expect: "남성 활력", 
        label: "Male + Men's Vitality -> Men's Vitality" 
    }
];

testCases.forEach(tc => {
    const result = getStrictCategory(tc.input, tc.profile);
    const status = result === tc.expect ? "✅ PASS" : "❌ FAIL (Got: " + result + ")";
    console.log(status + " | " + tc.label + ": Expected " + tc.expect);
});
