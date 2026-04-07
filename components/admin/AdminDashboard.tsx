"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, LayoutDashboard, ArrowLeft, Globe } from "lucide-react";
import { ProductManager } from "@/components/admin/product-manager";
import { AdManager } from "@/components/admin/ad-manager";
import { MarketingManager } from "@/components/admin/marketing-manager";
import { SeoManager } from "@/components/admin/seo-manager";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AdminDashboardProps {
    ip: string;
    country: string;
}

export function AdminDashboard({ ip, country }: AdminDashboardProps) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pin, setPin] = useState("");
    const [activeTab, setActiveTab] = useState<"products" | "ads" | "marketing" | "seo">("products");
    const router = useRouter();

    // Simple PIN Auth
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === "qwaszxqW12#") {
            setIsAuthenticated(true);
        } else {
            alert("비밀번호가 틀렸습니다.");
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
                <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 w-full max-w-sm space-y-4">
                    <div className="flex justify-center mb-4 text-primary">
                        <Lock className="h-8 w-8" />
                    </div>
                    <h1 className="text-2xl font-bold text-center text-slate-900">관리자 로그인</h1>
                    <Input
                        type="password"
                        placeholder="PIN 번호를 입력하세요"
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        className="text-center text-lg tracking-widest"
                    />
                    <Button type="submit" size="lg" className="w-full font-bold">로그인</Button>
                    <div className="text-center text-xs text-slate-400 mt-4">
                        접속 IP: {ip} ({country})
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-4">
                    {/* Back Button */}
                    <Button variant="ghost" size="icon" onClick={() => router.push('/')} title="서비스로 돌아가기">
                        <ArrowLeft className="h-5 w-5 text-slate-500" />
                    </Button>

                    {/* Logo (Reset to Initial Screen) */}
                    <div
                        className="flex items-center gap-2 font-bold text-xl text-slate-900 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => window.location.reload()}
                        title="관리자 홈으로(새로고침)"
                    >
                        <LayoutDashboard className="h-6 w-6 text-primary" />
                        <span>Dr. Curator Admin</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {/* IP & Country Display */}
                    <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                        <Globe className="h-3 w-3" />
                        <span>{country}</span>
                        <span className="text-slate-300">|</span>
                        <span>{ip}</span>
                    </div>

                    <Button variant="ghost" onClick={() => setIsAuthenticated(false)} className="text-slate-500 hover:text-red-500">
                        로그아웃
                    </Button>
                </div>
            </header>

            <main className="container max-w-5xl mx-auto p-6">
                <div className="flex gap-2 mb-6 border-b border-slate-200 overflow-x-auto">
                    <button
                        onClick={() => setActiveTab("products")}
                        className={`px-6 py-3 text-base font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'products' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                    >
                        상품 관리
                    </button>
                    <button
                        onClick={() => setActiveTab("ads")}
                        className={`px-6 py-3 text-base font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'ads' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                    >
                        광고 관리
                    </button>
                    <button
                        onClick={() => setActiveTab("marketing")}
                        className={`px-6 py-3 text-base font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'marketing' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                    >
                        마케팅 설정
                    </button>
                    <button
                        onClick={() => setActiveTab("seo")}
                        className={`px-6 py-3 text-base font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'seo' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                    >
                        SEO 설정
                    </button>
                </div>

                <div className="animate-in fade-in-50 duration-300">
                    {activeTab === "products" && <ProductManager />}
                    {activeTab === "ads" && <AdManager />}
                    {activeTab === "marketing" && <MarketingManager />}
                    {activeTab === "seo" && <SeoManager />}
                </div>
            </main>
        </div>
    );
}
