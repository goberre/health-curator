"use client";

import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";

export function DataSyncer() {
    const { setProducts } = useAppStore();
    const [synced, setSynced] = useState(false);

    useEffect(() => {
        // Only sync once per session or reload
        if (synced) return;

        const syncData = async () => {
            console.log("[DataSyncer] Syncing products from Google Sheet...");
            try {
                const res = await fetch('/api/admin/products/sync-google-sheet');
                const data = await res.json();

                if (data.success && data.products.length > 0) {
                    console.log(`[DataSyncer] Sync success! Loaded ${data.products.length} products.`);
                    setProducts(data.products);
                    setSynced(true);
                } else {
                    console.warn("[DataSyncer] Sync failed or empty:", data.message);
                }
            } catch (e) {
                console.error("[DataSyncer] Sync Error:", e);
            }
        };

        syncData();
    }, [synced, setProducts]);

    return null; // Invisible component
}
