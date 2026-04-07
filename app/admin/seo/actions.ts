"use server";

import { getSeoSettings, updateSeoSettings } from "@/lib/seo-service";
import { SeoSettings } from "@/lib/seo-config";

export async function fetchSeoSettings() {
    return await getSeoSettings();
}

export async function saveSeoSettings(settings: SeoSettings) {
    return await updateSeoSettings(settings);
}
