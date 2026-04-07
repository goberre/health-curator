import { list, put } from '@vercel/blob';
import { DEFAULT_SEO, SeoSettings } from './seo-config';
import { revalidatePath } from 'next/cache';

const CONFIG_FILE = 'seo-config.json';

export async function getSeoSettings(): Promise<SeoSettings> {
    try {
        if (!process.env.BLOB_READ_WRITE_TOKEN) {
            return DEFAULT_SEO;
        }
        const { blobs } = await list({ prefix: CONFIG_FILE });
        const blob = blobs.find(b => b.pathname === CONFIG_FILE);

        if (!blob) {
            return DEFAULT_SEO;
        }

        // Fetch the JSON content
        const res = await fetch(blob.url, { next: { tags: ['seo-config'] } });
        if (!res.ok) return DEFAULT_SEO;

        const data = await res.json();
        return { ...DEFAULT_SEO, ...data };
    } catch (e) {
        console.error("Unexpected error fetching SEO settings:", e);
        return DEFAULT_SEO;
    }
}

export async function updateSeoSettings(settings: SeoSettings): Promise<{ success: boolean; error?: string }> {
    try {
        await put(CONFIG_FILE, JSON.stringify(settings), {
            access: 'public',
            addRandomSuffix: false,
            contentType: 'application/json'
        });

        // Revalidate cache
        revalidatePath('/', 'layout');
        return { success: true };
    } catch (e: any) {
        console.error("Error updating SEO settings:", e);
        return { success: false, error: e.message };
    }
}
