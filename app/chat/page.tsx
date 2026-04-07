"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowLeft, ChevronRight, Check, Info, User, Heart
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { BODY_PARTS_DATA } from "@/data/symptoms";
import { ANALYSIS_DATABASE } from "@/data/analysis";
import { UserProfile, LifestyleAnswer } from "@/types";
import { normalizeCategory } from "@/lib/constants";
import { getRecommendation } from "@/lib/recommendation";
import { generateCausalAnalysis } from "@/lib/lifestyle-analysis";
import { LIFESTYLE_QUESTIONS } from "@/data/lifestyle";
import { CUSTOM_ANALYSIS_DATA } from "@/data/custom-analysis";

export default function AnalysisPage() {
    const router = useRouter();

    // Step 1: Basic Info (Gender, Age)
    // Step 2: Lifestyle 4 Questions (Sunlight, Caffeine, Seafood, Vegetable)
    // Step 3: Body Part (Level 1)
    // Step 4: Detailed Area (Level 2)
    // Step 5: Symptom Nuance (Level 3)
    const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

    // Profile State
    const [profile, setProfile] = useState<Partial<UserProfile>>({});

    // Lifestyle answers tracking (for Step 2)
    const [lifestyleAnswers, setLifestyleAnswers] = useState<Record<string, LifestyleAnswer>>({});

    // Analysis State
    const [selectedBodyPartId, setSelectedBodyPartId] = useState<string | null>(null);
    const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null);
    const [selectedNuances, setSelectedNuances] = useState<string[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const { products } = useAppStore();

    const currentBodyPart = BODY_PARTS_DATA.find(b => b.id === selectedBodyPartId);
    const currentDetail = currentBodyPart?.details.find(d => d.id === selectedDetailId);

    // -- Handlers --

    const handleProfileUpdate = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
        setProfile(prev => ({ ...prev, [key]: value }));
    };

    const handleLifestyleSelect = (questionId: string, optionId: string, label: string, keywords: string[]) => {
        setLifestyleAnswers(prev => ({
            ...prev,
            [questionId]: { value: optionId, keywords }
        }));
    };

    const handleBodyPartSelect = (id: string) => {
        setSelectedBodyPartId(id);
        setStep(4);
    };

    const handleDetailSelect = (id: string) => {
        setSelectedDetailId(id);
        setStep(5);
    };

    const toggleNuance = (nuance: string) => {
        setSelectedNuances(prev =>
            prev.includes(nuance)
                ? prev.filter(n => n !== nuance)
                : [...prev, nuance]
        );
    };

    const submitAnalysis = async () => {
        setIsAnalyzing(true);
        await new Promise(resolve => setTimeout(resolve, 100)); // Optimized to 0.1s for instant result

        // 1. Get Analysis Data from database (for nutrient/reason text)
        let analysisData = ANALYSIS_DATABASE["default"];
        for (const nuance of selectedNuances) {
            if (ANALYSIS_DATABASE[nuance]) {
                analysisData = ANALYSIS_DATABASE[nuance];
                break;
            }
        }

        // 2. Calculate Best Category using Explicit ID Linking
        // We now rely on 'targetCategory' from the selected detail in data/symptoms.ts
        if (!currentDetail) {
            console.error("No detail selected");
            return;
        }

        const targetCategory = currentDetail.targetCategory;

        // 2. Calculate Best Category
        // User Request: Direct 1:1 mapping between selected Nuance and Product Category (G1 in Sheet)
        // If "지끈거림" is selected, look for products with targetCategory === "지끈거림"

        let bestCategory = "";

        if (selectedNuances && selectedNuances.length > 0) {
            // Use the first selected nuance as the primary key
            bestCategory = selectedNuances[0];
        } else {
            // Fallback to Step 4 category if no nuance selected (unlikely in current flow)
            bestCategory = currentDetail && currentDetail.targetCategory ? currentDetail.targetCategory : "General";
        }

        console.log(`[Analysis] Final Category (Direct Match): '${bestCategory}'`);

        // 3. Filter products by matching category
        console.log("[Debug] Filtering products...");
        const matchingProducts = products.filter(p => {
            if (!p.targetCategory) return false;

            // Priority: Direct String Match (Robust)
            // We trim and normalize both sides to ensure matching works even with accidental spaces
            const productCat = p.targetCategory.trim().toLowerCase();
            const searchCat = bestCategory.trim().toLowerCase();

            if (productCat === searchCat) return true;

            // Fallback: Check if the product's category matches the Step 4 category (Legacy support)
            // This is useful if the sheet hasn't been fully updated yet
            const normalizedProdCat = normalizeCategory(p.targetCategory);
            const normalizedBestCat = normalizeCategory(bestCategory);
            if (normalizedProdCat && normalizedProdCat === normalizedBestCat) return true;

            return false;
        });
        console.log(`[Debug] Products matched: ${matchingProducts.length} (Search: '${bestCategory}')`);

        // 4. Fallback: If no products match, use any available product
        const finalRecommendedProducts = matchingProducts.length > 0
            ? matchingProducts
                .sort((a, b) => (a.priority || 999) - (b.priority || 999))
                .slice(0, 50)  // User request: Show all matching products (Limit 50)
            : products.slice(0, 20);

        console.log("[Debug] Final products selected");

        // Start Time Tracking (Plain variable, NOT useState - hooks cannot be called inside handlers!)
        const startTime = Date.now();

        // 5. Build profile with lifestyle data
        const fullProfile: UserProfile = {
            gender: profile.gender!,
            ageGroup: profile.ageGroup!,
            sunlightExposure: lifestyleAnswers['sunlight'],
            caffeineIntake: lifestyleAnswers['caffeine'],
            seafoodIntake: lifestyleAnswers['seafood'],
            vegetableIntake: lifestyleAnswers['vegetable'],
        };
        console.log("[Debug] Profile built", fullProfile);



        // 6. Generate Causal Analysis Text (Prioritize Custom Data)
        const userSymptom = currentDetail?.label || currentBodyPart?.label || "건강";
        console.log("[Debug] Generating Causal Analysis for:", bestCategory);

        let causalAnalysisText = "";
        let customNutrient = "";

        // Check for Custom Data Match
        const matchingNuance = selectedNuances.find(n => CUSTOM_ANALYSIS_DATA[n]);

        if (matchingNuance) {
            const customData = CUSTOM_ANALYSIS_DATA[matchingNuance];
            causalAnalysisText = customData.comment;
            customNutrient = customData.nutrient;
            console.log(`[Analysis] Custom Data Applied for '${matchingNuance}'`);
        } else {
            // Fallback to Auto-Generation
            try {
                causalAnalysisText = generateCausalAnalysis(bestCategory, fullProfile, userSymptom);
                console.log("[Debug] Causal Analysis Generated (Auto)");
            } catch (err) {
                console.error("[Debug] Causal Analysis Failed:", err);
                causalAnalysisText = "분석 중 오류가 발생했습니다.";
            }
        }

        // Update analysisData with new text (Create new object to avoid mutation)
        const finalAnalysisData = {
            ...analysisData,
            analysis: causalAnalysisText,
            recommendation: {
                ...analysisData.recommendation,
                nutrient: customNutrient || analysisData.recommendation.nutrient
            }
        };

        const diagnosis = {
            status: selectedNuances.length > 2 ? "CAUTION" : "SAFE",
            summary: `${currentBodyPart?.label} > ${currentDetail?.label} 부위에서 '${selectedNuances.join(", ")}' 불편함이 보고되었습니다.`,
            nutrients_needed: [finalAnalysisData.recommendation.nutrient],
            recommended_products: finalRecommendedProducts,
            analysis_content: finalAnalysisData,
            userProfile: fullProfile,
            matchedCategory: bestCategory,
            startTime, // Save start time
            // Save User Selection for Report Breadcrumb
            userSelection: {
                bodyPart: currentBodyPart?.label || "",
                detail: currentDetail?.label || "",
                // removed nuances for concise report as per user preference
                nuances: selectedNuances
            }
        };

        console.log("[Debug] Saving to localStorage...");
        try {
            // 1. Save Current Result (for Report Page)
            localStorage.setItem("diagnosisResult", JSON.stringify(diagnosis));

            // 2. Append to History (for "My Records")
            const historyStr = localStorage.getItem("diagnosisHistory");
            let history = historyStr ? JSON.parse(historyStr) : [];

            // Add new result to the BEGINNING of the array
            history.unshift(diagnosis);

            // Limit to 10 items
            if (history.length > 10) {
                history = history.slice(0, 10);
            }

            localStorage.setItem("diagnosisHistory", JSON.stringify(history));
            console.log("[Debug] Saved to localStorage (History updated)");
        } catch (e) {
            console.error("[Debug] LocalStorage Save Failed:", e);
        }

        // Force navigation to ensure loading screen clears
        console.log("[Debug] Navigating to /report...");
        window.location.href = "/report";
    };

    const handleBack = () => {
        if (step > 1) {
            setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4 | 5);
        } else {
            router.push("/");
        }
    };

    const canProceedStep1 = profile.gender && profile.ageGroup;
    // Step 2: All 4 lifestyle questions must be answered
    const canProceedStep2 = Object.keys(lifestyleAnswers).length === LIFESTYLE_QUESTIONS.length;

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 shadow-2xl max-w-md mx-auto min-w-[320px]">
            {/* Header */}
            <header className="sticky top-0 z-50 flex items-center h-14 px-4 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <Button variant="ghost" size="icon" className="mr-2" onClick={handleBack}>
                    <ArrowLeft className="h-6 w-6 text-slate-700" />
                </Button>
                <span className="font-bold text-lg text-slate-900">
                    {step === 1 ? "기본 정보" : step === 2 ? "라이프스타일" : "건강 설문"}
                </span>
                <div className="ml-auto text-xs font-medium text-slate-400">
                    {step}/5
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-4 pb-24">
                <AnimatePresence mode="wait">

                    {/* Step 1: Basic Info */}
                    {step === 1 && (
                        <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8 py-4">
                            <div className="text-center space-y-2">
                                <div className="mx-auto w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-primary mb-4">
                                    <User className="h-6 w-6" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900">기본적인 정보를<br />알려주세요</h1>
                                <p className="text-lg text-slate-500">맞춤형 분석을 위해 필요합니다.</p>
                            </div>

                            <div className="space-y-4">
                                <label className="text-lg font-bold text-slate-700">성별</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {(['male', 'female'] as const).map((g) => (
                                        <button key={g} onClick={() => handleProfileUpdate('gender', g)}
                                            className={cn("p-4 rounded-xl border-2 font-bold text-lg transition-all", profile.gender === g ? "border-primary bg-blue-50 text-primary" : "border-slate-100 bg-white text-slate-400")}
                                        >
                                            {g === 'male' ? "남성" : "여성"}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-lg font-bold text-slate-700">연령대</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {(['10s', '20s', '30s', '40s', '50s', '60s+'] as const).map((age) => (
                                        <button key={age} onClick={() => handleProfileUpdate('ageGroup', age)}
                                            className={cn("py-4 rounded-xl border-2 font-bold text-lg transition-all", profile.ageGroup === age ? "border-primary bg-blue-50 text-primary" : "border-slate-100 bg-white text-slate-400")}
                                        >
                                            {age === '60s+' ? '60대 이상' : `${age.replace('s', '대')}`}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 2: Lifestyle 4 Questions (Gap Filling) */}
                    {step === 2 && (
                        <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6 py-4">
                            <div className="text-center space-y-2">
                                <div className="mx-auto w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                                    <Heart className="h-6 w-6" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900">평소 생활 습관을<br />알려주세요</h1>
                                <p className="text-base text-slate-500">현재 라이프스타일에 맞는 영양소를 추천해 드립니다.</p>
                            </div>

                            <div className="space-y-4">
                                {LIFESTYLE_QUESTIONS.map((q) => {
                                    const selectedOption = lifestyleAnswers[q.id];
                                    return (
                                        <div key={q.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="text-2xl">{q.icon}</span>
                                                <h3 className="font-bold text-slate-800">{q.question}</h3>
                                            </div>
                                            <div className="grid grid-cols-1 gap-2">
                                                {q.options.map((opt) => (
                                                    <button
                                                        key={opt.id}
                                                        onClick={() => handleLifestyleSelect(q.id, opt.id, opt.label, opt.keywords)}
                                                        className={cn(
                                                            "p-3 text-left rounded-xl border-2 transition-all text-sm font-medium",
                                                            selectedOption?.value === opt.id
                                                                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                                                : "border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200"
                                                        )}
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <span>{opt.label}</span>
                                                            {selectedOption?.value === opt.id && (
                                                                <Check className="h-4 w-4 text-emerald-600" />
                                                            )}
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}

                    {/* Step 3: Body Part Selector */}
                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="space-y-2 text-center py-4">
                                <h1 className="text-2xl font-bold text-slate-900">가장 고민되는 건강 분야를 선택해주세요</h1>
                                <p className="text-slate-500">가장 고민되는 부위를 선택해주세요.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {BODY_PARTS_DATA.map((part) => (
                                    <button
                                        key={part.id}
                                        onClick={() => handleBodyPartSelect(part.id)}
                                        className="flex flex-col items-center justify-center p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-primary hover:bg-blue-50/50 transition-all active:scale-95 touch-manipulation min-h-[160px]"
                                    >
                                        <div className="p-3 sm:p-4 bg-slate-100 rounded-full mb-3 text-slate-600 group-hover:text-primary group-hover:bg-white">
                                            <part.icon className="h-7 w-7 sm:h-8 sm:w-8" />
                                        </div>
                                        <span className="font-bold text-slate-800 text-sm sm:text-base break-keep text-center">{part.label}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Step 4: Detailed Area Selector */}
                    {step === 4 && currentBodyPart && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="space-y-2 text-center py-4">
                                <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-full mb-2">
                                    <currentBodyPart.icon className="h-8 w-8 text-primary" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900">{currentBodyPart.label}</h1>
                                <p className="text-slate-500">구체적으로 어느 부위인가요?</p>
                            </div>

                            <div className="flex flex-col gap-3">
                                {currentBodyPart.details.map((detail) => (
                                    <button
                                        key={detail.id}
                                        onClick={() => handleDetailSelect(detail.id)}
                                        className="flex items-center justify-between p-4 sm:p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-primary hover:bg-blue-50/30 transition-all active:scale-95 w-full text-left min-h-[72px]"
                                    >
                                        <span className="font-bold text-base sm:text-lg text-slate-800">{detail.label}</span>
                                        <ChevronRight className="h-5 w-5 text-slate-400" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Step 5: Symptom Nuance Selector */}
                    {step === 5 && currentDetail && (
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-6"
                        >
                            <div className="space-y-2 text-center py-4">
                                <h1 className="text-2xl font-bold text-slate-900">어떤 느낌인가요?</h1>
                                <p className="text-lg text-slate-500">{currentDetail.label} 관련 불편한 점을 모두 선택해주세요.</p>
                            </div>

                            <div className="flex flex-wrap gap-3 justify-center">
                                {currentDetail.nuances.map((nuance) => {
                                    const isSelected = selectedNuances.includes(nuance);
                                    return (
                                        <button
                                            key={nuance}
                                            onClick={() => toggleNuance(nuance)}
                                            className={cn(
                                                "px-4 py-3 sm:px-5 sm:py-4 rounded-xl text-sm sm:text-base font-medium transition-all border-2 touch-manipulation shadow-sm flex-grow sm:flex-grow-0 justify-center",
                                                isSelected
                                                    ? "border-primary bg-primary text-white shadow-blue-200"
                                                    : "border-slate-100 bg-white text-slate-600 hover:border-slate-300"
                                            )}
                                        >
                                            <div className="flex items-center gap-2">
                                                {nuance}
                                                {isSelected && <Check className="h-4 w-4" />}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Disclaimer inside flow */}
                            <div className="bg-slate-100 p-4 rounded-xl flex items-start gap-3 text-base text-slate-500 mt-8">
                                <Info className="h-5 w-5 shrink-0 text-slate-400" />
                                <p>느낌은 주관적일 수 있으므로 가장 비슷한 내용을 선택해주세요.</p>
                            </div>
                        </motion.div>
                    )}

                    {/* Loading State */}
                    {isAnalyzing && (
                        <motion.div
                            key="analyzing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center space-y-6"
                        >
                            <div className="relative w-20 h-20">
                                <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                            </div>
                            <div className="text-center space-y-2">
                                <h3 className="text-2xl font-bold text-slate-900">정밀 분석 중...</h3>
                                <p className="text-lg text-slate-500">선택하신 내용을 토대로 분석하고 있습니다.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {/* Footer Action Button */}
            {
                !isAnalyzing && (
                    <footer className="fixed bottom-0 left-0 right-0 p-4 pb-8 safe-area-bottom z-40 pointer-events-none">
                        <div className="max-w-md mx-auto pointer-events-auto">
                            <div className="bg-white p-4 rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-slate-100">
                                {step === 1 && (
                                    <Button size="lg" className="w-full h-14 text-lg font-bold rounded-xl" disabled={!canProceedStep1} onClick={() => setStep(2)}>
                                        다음 <ChevronRight className="ml-2 h-5 w-5" />
                                    </Button>
                                )}
                                {step === 2 && (
                                    <Button size="lg" className="w-full h-14 text-lg font-bold rounded-xl" disabled={!canProceedStep2} onClick={() => setStep(3)}>
                                        다음 <ChevronRight className="ml-2 h-5 w-5" />
                                    </Button>
                                )}
                                {step === 3 && (
                                    <Button variant="ghost" className="w-full h-14 text-slate-400" disabled>
                                        부위를 선택해주세요
                                    </Button>
                                )}
                                {step === 4 && (
                                    <Button variant="ghost" className="w-full h-14 text-slate-400" disabled>
                                        상세 부위를 선택해주세요
                                    </Button>
                                )}
                                {step === 5 && (
                                    <Button
                                        size="lg"
                                        className="w-full h-14 text-lg font-bold rounded-xl shadow-lg shadow-blue-200"
                                        disabled={selectedNuances.length === 0}
                                        onClick={submitAnalysis}
                                    >
                                        결과 보기 <ChevronRight className="ml-2 h-5 w-5" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    </footer>
                )
            }
        </div >
    );
}
