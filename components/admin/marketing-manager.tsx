"use client";

import { useState, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";

export function MarketingManager() {
    const { marketingScripts, updateMarketingScripts } = useAppStore();
    const [localScripts, setLocalScripts] = useState(marketingScripts);
    const [isSaved, setIsSaved] = useState(false);

    // Sync with store on mount
    useEffect(() => {
        setLocalScripts(marketingScripts);
    }, [marketingScripts]);

    const handleSave = () => {
        updateMarketingScripts(localScripts);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    return (
        <div className="space-y-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between border-b pb-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">마케팅 스크립트 관리</h2>
                    <p className="text-slate-500 text-sm">외부 플랫폼(Meta, 당근마켓 등)의 추적 코드를 직접 붙여넣으세요.</p>
                </div>
                <Button onClick={handleSave} className="gap-2 font-bold" disabled={isSaved}>
                    <Save className="h-4 w-4" />
                    {isSaved ? "저장됨" : "변경사항 저장"}
                </Button>
            </div>

            <div className="grid gap-8">
                {/* Meta Pixel */}
                <div className="space-y-2">
                    <Label htmlFor="meta-pixel" className="text-lg font-semibold flex items-center gap-2">
                        🔵 Meta (Facebook/Instagram) Pixel
                        <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded">Head 영역</span>
                    </Label>
                    <p className="text-sm text-slate-500">
                        페이스북 광고 관리자에서 복사한 전체 코드(<code>&lt;script&gt;...&lt;/script&gt;</code>)를 붙여넣으세요.
                    </p>
                    <Textarea
                        id="meta-pixel"
                        placeholder={`<!-- Example -->\n<script>\n!function(f,b,e,v,n,t,s){...}\nfbq('init', 'YOUR_ID');\n</script>`}
                        className="font-mono text-xs min-h-[200px] bg-slate-50"
                        value={localScripts.metaPixel}
                        onChange={(e) => setLocalScripts(prev => ({ ...prev, metaPixel: e.target.value }))}
                    />
                </div>

                {/* Daangn Pixel */}
                <div className="space-y-2">
                    <Label htmlFor="daangn-pixel" className="text-lg font-semibold flex items-center gap-2">
                        🥕 당근마켓 비즈니스 픽셀
                        <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded">Body/Head 영역</span>
                    </Label>
                    <p className="text-sm text-slate-500">
                        당근 비즈니스 센터에서 발급받은 스크립트를 붙여넣으세요.
                    </p>
                    <Textarea
                        id="daangn-pixel"
                        placeholder={`<!-- Example -->\n<script src="https://karrot-pixel.karrot.com/pixel.js"></script>\n<script>\nkarrotPixel('init', 'YOUR_ID');\n</script>`}
                        className="font-mono text-xs min-h-[200px] bg-slate-50"
                        value={localScripts.daangnPixel}
                        onChange={(e) => setLocalScripts(prev => ({ ...prev, daangnPixel: e.target.value }))}
                    />
                </div>

                {/* Global Head Script */}
                <div className="space-y-2">
                    <Label htmlFor="global-head" className="text-lg font-semibold flex items-center gap-2">
                        🌐 공통 Head 스크립트 (기타)
                        <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded">자유 입력</span>
                    </Label>
                    <p className="text-sm text-slate-500">
                        구글 애널리틱스(GA4), 네이버 프리미엄 로그 분석 등 기타 스크립트를 추가할 수 있습니다.
                    </p>
                    <Textarea
                        id="global-head"
                        placeholder={`<!-- Google Analytics, Naver, etc. -->\n<script async src="..."></script>`}
                        className="font-mono text-xs min-h-[200px] bg-slate-50"
                        value={localScripts.globalHead}
                        onChange={(e) => setLocalScripts(prev => ({ ...prev, globalHead: e.target.value }))}
                    />
                </div>
            </div>
        </div>
    );
}
