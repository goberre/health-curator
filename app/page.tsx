"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Stethoscope, AlertTriangle, Pill, History } from "lucide-react";
import { DNAFlowBackground } from "@/components/background/DNAFlowBackground";
import { useEffect, useState } from "react";
import { DiagnosisResult } from "@/types";
import { HistoryCard } from "@/components/history/history-card";

export default function Home() {
  const [history, setHistory] = useState<DiagnosisResult[]>([]);

  useEffect(() => {
    const historyStr = localStorage.getItem("diagnosisHistory");
    if (historyStr) {
      try {
        setHistory(JSON.parse(historyStr));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container max-w-md mx-auto px-5 flex h-14 items-center justify-between">
          <Link className="flex items-center gap-2 font-bold text-xl text-primary cursor-pointer" href="/">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white">
              <Activity className="h-5 w-5" />
            </div>
            <span>Health Curator</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 pb-20">
        {/* Hero Section */}
        <section className="w-full pt-12 pb-8 bg-gradient-to-b from-blue-50/50 to-slate-50 relative overflow-hidden">
          {/* DNA Background */}
          <DNAFlowBackground />

          <div className="container max-w-md mx-auto px-5 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <span className="inline-block px-3 py-1 bg-blue-100/80 backdrop-blur-sm text-primary text-xs font-bold rounded-full border border-blue-200">
                AI 기반 건강 관리 도우미
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight drop-shadow-sm break-keep">
                내 몸의 작은 신호,<br />
                <span className="text-primary">놓치지 말고 확인하세요.</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-500 leading-relaxed max-w-[340px] mx-auto break-keep">
                복잡한 검색은 그만. 터치 몇 번으로<br className="hidden sm:block" />
                나에게 필요한 건강 가이드를 받아보세요.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 relative"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1], boxShadow: ["0 10px 15px -3px rgba(59, 130, 246, 0.3)", "0 20px 25px -5px rgba(59, 130, 246, 0.5)", "0 10px 15px -3px rgba(59, 130, 246, 0.3)"] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="inline-block w-full rounded-2xl"
              >
                <Button asChild size="lg" className="w-full h-16 text-xl font-bold rounded-2xl bg-blue-700 hover:bg-blue-800 transition-none shadow-lg shadow-blue-200">
                  <Link href="/chat" className="flex items-center justify-center gap-2">
                    나에게 필요한 영양제 찾기 <Pill className="w-5 h-5 ml-1" />
                  </Link>
                </Button>
              </motion.div>

              <p className="mt-3 text-xs text-slate-400">
                *별도의 회원가입 없이 바로 가능합니다.
              </p>
            </motion.div>
          </div>
        </section>

        {/* History Section (Visible if history exists) */}
        {history.length > 0 && (
          <section className="py-4 container max-w-md mx-auto">
            <div className="bg-gradient-to-r from-slate-100 to-slate-50 py-5 pl-5 rounded-3xl border border-slate-200/50 shadow-inner">
              <div className="flex items-center gap-2 mb-3 pr-5">
                <History className="w-5 h-5 text-slate-500" />
                <h3 className="font-bold text-slate-800 text-lg">최근 분석 기록</h3>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-4 pr-5 snap-x scrollbar-hide">
                {history.map((result, idx) => (
                  <HistoryCard key={idx} result={result} index={idx} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Features Grid */}
        <section className="py-8 container max-w-md mx-auto px-5">
          <div className="grid gap-4">
            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="p-3 bg-green-50 rounded-xl text-green-600">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">쉽고 빠른 알아보기</h3>
                <p className="text-sm text-slate-500 leading-snug">
                  어려운 의학 용어 대신, 직관적인 아이콘으로 누구나 쉽게 상태를 선택할 수 있습니다.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">신뢰할 수 있는 가이드</h3>
                <p className="text-sm text-slate-500 leading-snug">
                  객관적인 건강 데이터를 기반으로, 당신에게 꼭 필요한 정보만 큐레이션해 드립니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Banner */}
        <section className="py-6 container max-w-md mx-auto px-5">
          <div className="bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">건강기능식품,<br />무엇을 먹어야 할까요?</h3>
              <p className="text-sm text-slate-300 mb-4">분석 결과를 통해 나에게 부족한 영양소를 확인해보세요.</p>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-primary rounded-full opacity-20 blur-2xl"></div>
          </div>
        </section>

      </main>


      {/* Medical Disclaimer Footer */}
      <footer className="bg-slate-100 py-8 px-4 border-t border-slate-200">
        <div className="container max-w-md mx-auto text-xs text-slate-500 space-y-4">
          <div className="flex items-start gap-2 p-3 bg-white rounded-lg border border-slate-200">
            <AlertTriangle className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>주의사항: </strong>
              본 서비스에서 제공하는 결과는 건강 증진을 위한 참고 자료일 뿐이며,
              <strong>의학적 분석(Analysis)이나 치료(Cure) 목적이 아닙니다.</strong>
              본 서비스의 큐레이션 결과는 의학적 판단이 아니며, 질병의 관리를 위한 의학적 조언을 대체할 수 없습니다. 건강상의 문제는 반드시 멘토나 전문의와 상담하십시오.
            </p>
          </div>
          <div className="text-center text-slate-400">
            © 2026 Health Curator. health curation platform.
          </div>
        </div>
      </footer>
    </div >
  );
}
