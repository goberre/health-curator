"use client";

import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { AdsSettings, DEFAULT_ADS } from "@/lib/ads-config";

export function AdManager() {
    const [settings, setSettings] = useState<AdsSettings>(DEFAULT_ADS);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/ads');
            if (res.ok) {
                const data = await res.json();
                setSettings(data);
            }
        } catch (error) {
            console.error("Failed to load ad settings", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const res = await fetch('/api/ads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            });

            const result = await res.json();

            if (res.ok && result.success) {
                alert("광고 설정이 저장되었습니다.");
            } else {
                alert("저장 실패: " + (result.error || "Unknown Error"));
            }
        } catch (error) {
            console.error(error);
            alert("저장 중 오류가 발생했습니다.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleChange = (key: keyof AdsSettings, value: string | boolean) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    if (isLoading) {
        return <div className="flex justify-center p-10"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Global Toggle */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h3 className="font-bold text-lg text-slate-900">광고 슬롯 활성화</h3>
                        <p className="text-sm text-slate-500">웹사이트 하단에 광고 영역을 표시합니다.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={settings.isActive}
                            onChange={(e) => handleChange('isActive', e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>
            </div>

            {/* Footer Ad Section */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="space-y-1">
                    <h3 className="font-bold text-lg text-slate-900">광고 슬롯 활성화(하단)</h3>
                    <p className="text-sm text-slate-500">페이지 최하단에 표시될 광고 영역입니다.</p>
                </div>
                <textarea
                    className="w-full min-h-[150px] p-4 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                    placeholder="<iframe src=...></iframe>"
                    value={settings.footerAd}
                    onChange={(e) => handleChange('footerAd', e.target.value)}
                    disabled={!settings.isActive}
                />
            </div>

            {/* Middle Banner Section */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="space-y-1">
                    <h3 className="font-bold text-lg text-slate-900">결과 페이지 중간 배너 (Middle Banner)</h3>
                    <p className="text-sm text-slate-500">분석 결과와 추천 제품 사이에 표시될 배너입니다.</p>
                    <p className="text-xs text-slate-400">HTML, Script, Iframe 코드를 입력할 수 있습니다. (쿠팡 파트너스 등)</p>
                </div>
                <textarea
                    className="w-full min-h-[150px] p-4 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                    placeholder="<iframe src=...></iframe>"
                    value={settings.middleAd}
                    onChange={(e) => handleChange('middleAd', e.target.value)}
                    disabled={!settings.isActive}
                />
            </div>

            <Button
                size="lg"
                className="w-full font-bold"
                onClick={handleSave}
                disabled={isSaving}
            >
                <Save className="mr-2 h-4 w-4" />
                {isSaving ? "저장 중..." : "설정 저장"}
            </Button>
        </div>
    );
}
