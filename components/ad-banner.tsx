"use client";

import { useAppStore } from "@/lib/store";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";

export function AdBanner() {
    const { adConfig } = useAppStore();
    const [mounted, setMounted] = useState(false);
    const bannerRef = useRef<HTMLDivElement>(null);

    // Hydration fix
    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    // Script Execution Fix
    useEffect(() => {
        if (mounted && adConfig.enabled && adConfig.script && bannerRef.current) {
            const container = bannerRef.current;

            // Clear content safely
            while (container.firstChild) {
                container.removeChild(container.firstChild);
            }

            // Create a temporary container to parse the HTML string
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = adConfig.script;

            // Move non-script elements to the real container first (e.g. <ins>)
            Array.from(tempDiv.childNodes).forEach(node => {
                if (node.nodeName !== 'SCRIPT') {
                    container.appendChild(node.cloneNode(true));
                }
            });

            // Then execute scripts in order
            Array.from(tempDiv.getElementsByTagName('script')).forEach(oldScript => {
                const newScript = document.createElement('script');
                Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));

                // Important: Force synchronous execution order for dynamic scripts
                // This ensures external libraries (like g.js) load before inline scripts use them
                newScript.async = false;

                newScript.appendChild(document.createTextNode(oldScript.innerHTML));
                container.appendChild(newScript);
            });
        }
    }, [mounted, adConfig.enabled, adConfig.script]);

    const pathname = usePathname();

    if (!mounted || !adConfig.enabled) return null;
    if (pathname === '/chat') return null; // Don't show ads in the focused chat flow

    return (
        <div className="fixed bottom-0 left-0 z-50 w-full bg-slate-100 border-t border-slate-200 py-4 flex items-center justify-center min-h-[100px] shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            {adConfig.script ? (
                <div ref={bannerRef} className="w-full h-full flex justify-center" />
            ) : (
                <div className="text-center space-y-2">
                    <p className="text-sm font-bold text-slate-400">광고 영역 (Ad Slot)</p>
                    <p className="text-xs text-slate-300">관리자 페이지에서 설정을 변경하세요.</p>
                </div>
            )}
        </div>
    );
}
