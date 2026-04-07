"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DiagnosisResult } from "@/types";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, RotateCw, ShieldCheck, ChevronRight, User, Lightbulb, ListChecks, Utensils, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CATEGORY_HEALTH_TIPS, DIETARY_GUIDE, type ProductCategory } from "@/lib/constants";
import { getSymptomTip } from "@/lib/tips-data";
import { AdsSettings, DEFAULT_ADS } from "@/lib/ads-config";
import { ShareButtons } from "@/components/ui/share-buttons";
import { calculateNutrientDepletion } from "@/lib/lifestyle-analysis";
import { getSeverityColor, getBarColor } from "@/lib/constants";

function AdBanner({ type }: { type: 'middle' | 'footer' }) {
    const [adContent, setAdContent] = useState<string>("");

    useEffect(() => {
        const fetchAds = async () => {
            try {
                const res = await fetch('/api/ads', { cache: 'no-store' }); // Ensure fresh config
                if (res.ok) {
                    const settings: AdsSettings = await res.json();
                    if (settings.isActive) {
                        setAdContent(type === 'middle' ? settings.middleAd : settings.footerAd);
                    }
                }
            } catch (e) {
                console.error("Ad Fetch Error", e);
            }
        };
        fetchAds();
    }, [type]);

    if (!adContent) return null;

    return (
        <div className="w-full my-8 flex justify-center items-center overflow-hidden">
            <div className="w-full text-center" dangerouslySetInnerHTML={{ __html: adContent }} />
        </div>
    );
}

export default function ReportPage() {
    const router = useRouter();
    const [result, setResult] = useState<DiagnosisResult | null>(null);

    // Loading State
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [loadingText, setLoadingText] = useState("📝 고객님의 라이프스타일 패턴을 확인하고 있습니다...");

    // State for recommendation logic
    const [finalRecommend, setFinalRecommend] = useState<string>("");
    const [sessionId, setSessionId] = useState<string>("");

    // Effect: Calculate recommendation and Save to Google Sheets
    useEffect(() => {
        if (!process.env.NEXT_PUBLIC_IS_CLIENT_SIDE_MOCK && result) {
            const gender = result.userProfile?.gender;
            const age = result.userProfile?.ageGroup;
            const symptoms = result.userSelection?.nuances || [];
            const recommendedProduct = result.recommended_products?.map(p => p.name).join(', ');

            setFinalRecommend(recommendedProduct || "");

            // UUID Fallback Generator for wider compatibility
            const generateUUID = () => {
                if (typeof crypto !== 'undefined' && crypto.randomUUID) {
                    return crypto.randomUUID();
                }
                return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                    var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
                    return v.toString(16);
                });
            };

            // Generate Session ID
            const newSessionId = generateUUID();
            setSessionId(newSessionId);
            console.log("[Survey] Session ID Generated:", newSessionId);

            // Fire-and-Forget Save Data (Non-blocking)
            if (gender && age) {
                console.log("[Survey] Initiating background save...");
                fetch('/api/survey/save', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        gender,
                        age,
                        symptoms,
                        recommendedProduct,
                        id: newSessionId // Send ID
                    }),
                    keepalive: true // Ensure request survives page navigation
                })
                    .then(res => {
                        if (res.ok) console.log("[Survey] Data saved successfully (Background)");
                        else console.warn("[Survey] Background save failed", res.status);
                    })
                    .catch(err => {
                        console.error("[Survey] Silent Save Error (Ignored):", err);
                    });
            }
        }
    }, [result]);

    // Click Tracking Handler
    const handlePurchaseClick = async (url: string) => {
        console.log("[Survey] Purchase Clicked for URL:", url);
        // 1. Silent Tracking
        try {
            if (sessionId) {
                console.log("[Survey] Tracking click for ID:", sessionId);
                // Use '/api/survey/track' instead of 'click' to avoid ad-blockers
                fetch('/api/survey/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: sessionId }),
                    keepalive: true
                });
            } else {
                console.warn("[Survey] No Session ID found");
            }
        } catch (e) {
            console.error(e);
        }

        // 2. Navigation
        window.open(url, '_blank');
    };

    useEffect(() => {
        const stored = localStorage.getItem("diagnosisResult");
        if (stored) {
            setResult(JSON.parse(stored));
        } else {
            router.replace("/chat");
        }

        // Progress Animation Loop
        const totalDuration = 3500; // 3.5 seconds total
        const intervalTime = 50;
        const steps = totalDuration / intervalTime;
        let currentStep = 0;

        const timer = setInterval(() => {
            currentStep++;
            const newProgress = Math.min(100, Math.floor((currentStep / steps) * 100));
            setProgress(newProgress);

            // Dynamic Text Logic
            if (newProgress < 30) {
                setLoadingText("📝 고객님의 라이프스타일 패턴을 확인하고 있습니다...");
            } else if (newProgress < 60) {
                setLoadingText("🧬 선택하신 증상과 영양 소모량을 계산 중입니다...");
            } else if (newProgress < 90) {
                setLoadingText("💊 부족한 영양소를 채워줄 최적의 성분을 매칭합니다...");
            } else {
                setLoadingText("✅ 분석 완료! 리포트를 생성합니다.");
            }

            if (currentStep >= steps) {
                clearInterval(timer);
                setTimeout(() => setIsLoading(false), 500);
            }
        }, intervalTime);

        return () => clearInterval(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Loading Overlay (AI Medical Scan Style)
    if (isLoading || !result) return (
        <AnimatePresence>
            <motion.div
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="fixed inset-0 z-50 bg-slate-50 flex flex-col items-center justify-center overflow-hidden"
            >
                {/* Central Scanner Object */}
                <div className="relative w-72 h-72 flex items-center justify-center mb-12">
                    {/* Pulse Waves (Background) */}
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="absolute inset-0 rounded-full border border-blue-200"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{
                                scale: [0.8, 1.4],
                                opacity: [0.6, 0]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.6,
                                ease: "easeOut"
                            }}
                        />
                    ))}

                    {/* Rotating Dashed Ring */}
                    <motion.div
                        className="absolute inset-0 rounded-full border-4 border-dashed border-blue-400/30"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Rotating Inner Ring (Fast) */}
                    <motion.div
                        className="absolute inset-4 rounded-full border-t-2 border-b-2 border-primary/40"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Circular Progress SVG */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                        <circle
                            cx="144" cy="144" r="120"
                            className="stroke-slate-200"
                            strokeWidth="8"
                            fill="none"
                        />
                        <motion.circle
                            cx="144" cy="144" r="120"
                            className="stroke-primary"
                            strokeWidth="8"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: progress / 100 }}
                            transition={{ duration: 0.1, ease: "linear" }}
                        />
                    </svg>

                    {/* Center Text (Counter) */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                        <motion.span
                            key={progress}
                            className="text-5xl font-bold text-slate-900 tabular-nums"
                        >
                            {progress}%
                        </motion.span>
                        <span className="text-sm font-medium text-blue-500 mt-1 uppercase tracking-widest">
                            Scanning
                        </span>
                    </div>
                </div>

                {/* Dynamic Log Text */}
                <div className="h-12 relative flex justify-center w-full px-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={loadingText}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col items-center"
                        >
                            <p className="text-lg font-bold text-slate-800 text-center">
                                {loadingText}
                            </p>
                            {/* Blinking Cursor Effect Line */}
                            <motion.div
                                className="w-12 h-1 bg-blue-400 mt-2 rounded-full"
                                animate={{ opacity: [1, 0.3, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Bottom Status */}
                <div className="absolute bottom-12 text-xs text-slate-400 font-mono">
                    AI DIAGNOSTIC SYSTEM V2.0
                </div>
            </motion.div>
        </AnimatePresence>
    );

    const analysis = result.analysis_content;

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 flex items-center h-14 px-4 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <Link href="/" className="mr-2">
                    <ArrowLeft className="h-6 w-6 text-slate-700" />
                </Link>
                <span className="font-bold text-lg text-slate-900">분석 리포트</span>
            </header>

            <main className="container max-w-md mx-auto px-4 py-6 space-y-6">
                <div id="report-content" className="space-y-6 bg-slate-50 p-1">

                    {/* Section 0: User Profile Summary */}
                    {result.userProfile && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-full text-slate-500">
                                    <User className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-slate-900">
                                        {result.userProfile.ageGroup === '60s+' ? '60대 이상' : result.userProfile.ageGroup.replace('s', '대')} {' '}
                                        {result.userProfile.gender === 'male' ? '남성' : '여성'}
                                    </h2>
                                </div>
                            </div>
                            <div className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                                맞춤 리포트
                            </div>
                        </motion.div>
                    )}

                    {/* Section 0.2: Causal Analysis (Scientific Link) */}
                    {analysis?.analysis && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 }}
                            className="bg-indigo-50/50 p-6 rounded-2xl shadow-sm border border-indigo-100"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                                    <ShieldCheck className="h-5 w-5" />
                                </div>
                                <h2 className="font-bold text-lg text-slate-900">
                                    정밀 원인 분석
                                </h2>
                            </div>
                            <p className="text-base text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {analysis.analysis}
                            </p>
                        </motion.div>
                    )}

                    {/* Middle Banner Ad Slot */}
                    <AdBanner type="middle" />

                    {/* Footer Banner Ad Slot (Hidden on Mobile) */}
                    <div className="hidden md:block">
                        <AdBanner type="footer" />
                    </div>

                    {/* Section 0.5: Dietary Guide (식이요법 가이드) */}
                    {(() => {
                        const symptoms = analysis?.symptom ? [analysis.symptom] : [];
                        const category = result.matchedCategory as ProductCategory;
                        const guide = DIETARY_GUIDE[category];
                        if (!guide) return null;

                        return (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.05 }}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                                        <Utensils className="h-5 w-5" />
                                    </div>
                                    <h2 className="font-bold text-lg text-slate-900">
                                        🍽️ {category} 관리를 위한 식단 가이드
                                    </h2>
                                </div>

                                {/* 2-Column Card Layout */}
                                <div className="grid grid-cols-2 gap-3">
                                    {/* Good Foods */}
                                    <div className="bg-green-50 p-4 rounded-xl">
                                        <h3 className="font-bold text-green-700 mb-3">챙겨 드세요 👍</h3>
                                        <ul className="space-y-2">
                                            {guide.good.map((item, idx) => (
                                                <li key={idx} className="text-sm text-green-700 flex items-start gap-1.5">
                                                    <span className="text-green-500 mt-0.5">•</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Bad Foods */}
                                    <div className="bg-red-50 p-4 rounded-xl">
                                        <h3 className="font-bold text-red-700 mb-3">주의 하세요 ⚠️</h3>
                                        <ul className="space-y-2">
                                            {guide.bad.map((item, idx) => (
                                                <li key={idx} className="text-sm text-red-700 flex items-start gap-1.5">
                                                    <span className="text-red-500 mt-0.5">•</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Disclaimer */}
                                <p className="text-xs text-gray-400 text-center mt-4">
                                    * 위 내용은 일반적인 건강 정보이며, 치료 목적의 의학적 소견이 아닙니다.
                                </p>
                            </motion.div>
                        );
                    })()}

                    {/* Section 0.8: Nutrient Depletion Analysis (Restored) */}
                    {result.userProfile && (() => {
                        const depletionResults = calculateNutrientDepletion(result.userProfile);
                        if (depletionResults.length === 0) return null;

                        return (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
                                        <ShieldCheck className="h-5 w-5" />
                                    </div>
                                    <h2 className="font-bold text-lg text-slate-900">
                                        라이프스타일 기반 영양 소모 분석
                                    </h2>
                                </div>

                                <p className="text-sm text-slate-500 mb-6">
                                    고객님의 생활 습관으로 인해 특별히 더 빠르게 고갈되는 영양소를 분석했습니다.
                                </p>

                                <div className="space-y-6">
                                    {depletionResults.map((item, idx) => (
                                        <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                                            {/* Header: Nutrient Name & Severity */}
                                            <div className="flex justify-between items-center mb-3">
                                                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                                    {item.nutrient}
                                                    <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor(item.severity)}`}>
                                                        {item.severity}
                                                    </span>
                                                </h3>
                                                <span className="text-xs text-slate-400">
                                                    충족률 {item.percentage}%
                                                </span>
                                            </div>

                                            {/* Bar Graph */}
                                            <div className="w-full h-2 bg-slate-200 rounded-full mb-4 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.percentage}%` }}
                                                    transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                                                    className={`h-full rounded-full ${getBarColor(item.percentage)}`}
                                                />
                                            </div>

                                            {/* Description */}
                                            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                                                <span className="font-semibold text-rose-500">원인: </span>
                                                {item.info.description}
                                            </p>

                                            {/* Solution Box */}
                                            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                                                <div className="text-2xl">{item.info.foodEquivalent.emoji}</div>
                                                <div className="flex-1">
                                                    <div className="text-xs text-slate-400 mb-0.5">음식으로 채우려면?</div>
                                                    <div className="text-sm font-bold text-slate-800">
                                                        {item.info.foodEquivalent.food} {item.info.foodEquivalent.amount}
                                                    </div>
                                                </div>
                                                <div className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                                                    {item.info.supplementSolution}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })()}

                    {/* Section 1: User Journey Summary (Breadcrumb) */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                <ListChecks className="h-5 w-5" />
                            </div>
                            <h2 className="font-bold text-lg text-slate-900">설문 요약</h2>
                        </div>

                        <p className="text-sm text-slate-500 mb-4">고객님이 선택하신 고민에 맞춰 분석했습니다.</p>

                        {/* Breadcrumb Tags */}
                        <div className="flex flex-wrap items-center gap-2">
                            {/* User Profile Tag */}
                            {result.userProfile && (
                                <>
                                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
                                        {result.userProfile.ageGroup === '60s+' ? '60대 이상' : result.userProfile.ageGroup.replace('s', '대')} {result.userProfile.gender === 'male' ? '남성' : '여성'}
                                    </span>
                                    <ChevronRight className="h-4 w-4 text-slate-300" />
                                </>
                            )}

                            {/* User Selection Path (Body Part > Detail) */}
                            {result.userSelection && (
                                <>
                                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
                                        {result.userSelection.bodyPart}
                                    </span>
                                    <ChevronRight className="h-4 w-4 text-slate-300" />
                                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
                                        {result.userSelection.detail}
                                    </span>
                                    {/* Removed matchedCategory from here to prevent confusion */}
                                </>
                            )}
                        </div>
                    </motion.div>

                    {/* Section 2: Health Management Tips (Updated for 1:1 Mapping) */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl shadow-sm border border-amber-100"
                    >
                        {(() => {
                            // 1. Try to get specific symptom tip (Exact Match Logic)
                            const symptomTip = result.userSelection
                                ? getSymptomTip(result.userSelection.detail)
                                : null;

                            if (symptomTip) {
                                return (
                                    <>
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                                                <Lightbulb className="h-5 w-5" />
                                            </div>
                                            <h2 className="font-bold text-lg text-slate-900">
                                                💡 증상 맞춤 솔루션: {symptomTip.key}
                                            </h2>
                                        </div>

                                        <div className="space-y-4">
                                            {/* Nutrient Highlight */}
                                            <div className="bg-white p-4 rounded-xl border border-amber-200/50 shadow-sm flex items-start gap-3">
                                                <div className="text-2xl mt-0.5">💊</div>
                                                <div>
                                                    <div className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-1">
                                                        핵심 필요 영양소
                                                    </div>
                                                    <div className="text-xl font-bold text-slate-800 break-keep">
                                                        {symptomTip.tip.nutrient}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Comment */}
                                            <div className="bg-white/60 p-4 rounded-xl border border-amber-100/50">
                                                <div className="text-sm font-semibold text-slate-500 mb-2 flex items-center gap-1.5">
                                                    <span>📝</span> 전문가 코멘트
                                                </div>
                                                <p className="text-base text-slate-700 leading-relaxed font-medium break-keep">
                                                    {symptomTip.tip.comment}
                                                </p>
                                            </div>
                                        </div>
                                    </>
                                );
                            }

                            // Fallback (Only if no specific match found, generally shouldn't happen with full data)
                            return (
                                <div className="text-center py-4 text-slate-500 text-sm">
                                    증상에 대한 상세 조언을 준비 중입니다.
                                </div>
                            );
                        })()}
                    </motion.div>

                    {/* Section 3: Proven Products */}
                    <div className="pt-4">
                        <div className="flex items-center justify-between mb-3 px-1">
                            <h3 className="font-bold text-slate-900 text-lg">
                                이 성분이 들어간 검증된 제품
                            </h3>
                            <span className="text-xs text-slate-400">Health Curator Pick</span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            {result.recommended_products.map((p, index) => (
                                <motion.div
                                    key={p.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + (index * 0.1) }}
                                    className="h-full"
                                >
                                    <ProductCard
                                        product={p}
                                        onPurchase={handlePurchaseClick}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="mt-8 p-4 rounded-xl bg-slate-100 text-xs text-slate-500 space-y-2 border border-slate-200 mb-8">
                        <p className="leading-relaxed text-center">
                            본 결과는 의학적 분석이 아니며, 질병의 관리를 목적으로 하지 않습니다. 정확한 분석은 전문의와 상담하세요.
                        </p>
                    </div>
                </div>

                {/* Share Actions */}
                <div className="pt-2 pb-4">
                    <ShareButtons />
                </div>
            </main>


            {/* Sticky Bottom Button */}
            <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 block z-50">
                <div className="max-w-md mx-auto flex gap-3">
                    <Button variant="outline" className="flex-1 h-12 text-base font-medium rounded-xl border-slate-300 text-slate-700 hover:bg-slate-50" onClick={() => router.push("/chat")}>
                        <RotateCw className="mr-2 h-4 w-4" /> 다시하기
                    </Button>
                    <Button className="flex-1 h-12 text-base font-bold rounded-xl bg-slate-900 text-white hover:bg-black" onClick={() => router.push("/")}>
                        친구에게 추천하기 <Share2 className="ml-1 h-4 w-4" />
                    </Button>
                </div>
            </footer>
        </div>
    );
}
