"use client";

import { DiagnosisResult } from "@/types";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import { ChevronRight, Clock, Activity } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface HistoryCardProps {
    result: DiagnosisResult;
    index: number;
}

export function HistoryCard({ result, index }: HistoryCardProps) {
    const router = useRouter();

    const handleClick = () => {
        // Set this result as the "active" result
        localStorage.setItem("diagnosisResult", JSON.stringify(result));
        router.push("/report");
    };

    // Calculate relative time (e.g. "2 hours ago")
    const date = result.startTime ? new Date(result.startTime) : new Date();
    const timeAgo = formatDistanceToNow(date, { addSuffix: true, locale: ko });

    return (
        <button
            onClick={handleClick}
            className="flex flex-col text-left p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-primary hover:shadow-md transition-all active:scale-95 group min-w-[200px] flex-shrink-0 snap-start"
        >
            <div className="flex items-center justify-between w-full mb-3">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-md">
                    <Clock className="w-3 h-3" /> {timeAgo}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
            </div>

            <div className="mb-1">
                <span className="text-xs font-medium text-primary mb-1 block">
                    {result.userSelection?.bodyPart} &gt; {result.userSelection?.detail}
                </span>
                <h3 className="font-bold text-slate-900 text-base line-clamp-1 leading-snug">
                    {result.userSelection?.nuances?.join(", ") || result.matchedCategory}
                </h3>
            </div>

            <div className="mt-auto pt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <Activity className="w-3 h-3 text-slate-400" />
                <span>추천 영양제 {result.recommended_products?.length || 0}개</span>
            </div>
        </button>
    );
}
