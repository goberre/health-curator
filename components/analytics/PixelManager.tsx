"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store";

export function PixelManager() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { marketingScripts } = useAppStore();

    // 1. Script Injection Helper
    const injectScripts = (htmlString: string, idPrefix: string) => {
        // Cleanup previous elements for this prefix
        document.querySelectorAll(`[data-pm-id^="${idPrefix}"]`).forEach(el => el.remove());

        if (!htmlString?.trim()) return;

        const div = document.createElement('div');
        div.innerHTML = htmlString;

        Array.from(div.children).forEach((child, index) => {
            const uniqueId = `${idPrefix}-${index}`;
            let newEl: HTMLElement;

            if (child.tagName === 'SCRIPT') {
                newEl = document.createElement('script');
                // Copy standard attributes (src, async, defer, type)
                Array.from(child.attributes).forEach(attr => newEl.setAttribute(attr.name, attr.value));
                // Copy script content
                newEl.textContent = child.textContent;
            } else {
                newEl = child.cloneNode(true) as HTMLElement;
            }

            newEl.setAttribute('data-pm-id', uniqueId);
            document.head.appendChild(newEl);
        });
    };

    // 2. Inject on mount or when scripts change
    useEffect(() => {
        injectScripts(marketingScripts.metaPixel, 'pm-meta');
        injectScripts(marketingScripts.daangnPixel, 'pm-daangn');
        injectScripts(marketingScripts.globalHead, 'pm-global');

        // Cleanup on unmount (optional, but good for SPA if this component unmounts)
        return () => {
            document.querySelectorAll('[data-pm-id]').forEach(el => el.remove());
        };
    }, [marketingScripts]);

    // 3. PageView Tracking Trigger
    // Since we rely on the injected scripts to define window.fbq / window.karrotPixel,
    // we need to wait or check for them. Most pixels handle standard pageview in their init code.
    // But SPA transitions need manual triggers.
    useEffect(() => {
        if (!pathname) return;

        // Meta Pixel PageView
        if (typeof window.fbq === 'function') {
            window.fbq('track', 'PageView');
        }

        // Daangn PageView (if function usage matches standard)
        // Note: Karrot pixel might auto-track on history change if configured, 
        // but explicit call is safer if API allows.
        if (typeof window.karrotPixel === 'object' && window.karrotPixel?.track) {
            // Check specific Karrot documentation for SPA, assuming 'ViewPage' or similar
            // window.karrotPixel.track('ViewPage'); 
            // *Correction*: Karrot pixel standard snippet usually handles init.
            // We'll leave specific SPA triggers to the injected code if possible, 
            // or basic check here.
        }

    }, [pathname, searchParams]);

    return null; // This component renders nothing visual
}


