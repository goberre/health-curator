"use client";

import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import html2canvas from "html2canvas";

export function ShareButtons() {
    const handleShare = async () => {
        const url = window.location.origin; // Share home or current URL
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Dr. Curator 분석 결과',
                    text: '나에게 꼭 필요한 영양 성분을 확인해보세요!',
                    url: url,
                });
            } catch (err) {
                console.log('Share canceled', err);
            }
        } else {
            // Fallback: Copy to clipboard
            try {
                await navigator.clipboard.writeText(url);
                alert("링크가 복사되었습니다!");
            } catch (err) {
                console.error("Clipboard failed", err);
            }
        }
    };

    const handleSaveImage = async () => {
        const element = document.getElementById("report-content"); // Target ID
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2, // High resolution
                useCORS: true, // Handle images if possible
                backgroundColor: "#F8FAFC", // match bg-slate-50
                onclone: (clonedDoc) => {
                    // Proxy all images to bypass CORS
                    const images = clonedDoc.getElementsByTagName('img');
                    for (let i = 0; i < images.length; i++) {
                        const img = images[i];
                        if (img.src && img.src.startsWith('http') && !img.src.includes(window.location.origin)) {
                            // Use our internal proxy for external images
                            img.src = `/api/proxy-image?url=${encodeURIComponent(img.src)}`;
                            img.crossOrigin = "anonymous";
                        }
                    }
                }
            });

            const image = canvas.toDataURL("image/png");
            const link = document.createElement("a");
            link.href = image;
            link.download = `dr-curator-report-${Date.now()}.png`;
            link.click();
        } catch (error) {
            console.error("Capture failed:", error);
            const msg = error instanceof Error ? error.message : "Unknown error";
            alert(`이미지 저장 중 오류가 발생했습니다: ${msg}`);
        }
    };

    return (
        <div className="flex gap-2">
            <Button variant="secondary" className="flex-1 rounded-xl bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-slate-50" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                공유하기
            </Button>
            <Button variant="secondary" className="flex-1 rounded-xl bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-slate-50" onClick={handleSaveImage}>
                <Download className="w-4 h-4 mr-2" />
                이미지 저장
            </Button>
        </div>
    );
}
