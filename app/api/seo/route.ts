import { list, put, del } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { DEFAULT_SEO, SeoSettings } from '@/lib/seo-config';

const CONFIG_FILE = 'seo-config.json';

export async function GET() {
    try {
        const { blobs } = await list({ prefix: CONFIG_FILE });
        const blob = blobs.find(b => b.pathname === CONFIG_FILE);

        if (!blob) {
            return NextResponse.json(DEFAULT_SEO);
        }

        const res = await fetch(blob.url);
        if (!res.ok) throw new Error('Failed to fetch blob');

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("SEO Config Load Error:", error);
        return NextResponse.json(DEFAULT_SEO); // Fallback
    }
}

export async function POST(request: Request) {
    try {
        const data: SeoSettings = await request.json();

        // Check for existing blob
        const { blobs } = await list({ prefix: CONFIG_FILE });
        const existingBlob = blobs.find(b => b.pathname === CONFIG_FILE);

        // Delete if exists to allow "overwrite"
        if (existingBlob) {
            await del(existingBlob.url);
        }

        // Save as JSON to Vercel Blob
        const blob = await put(CONFIG_FILE, JSON.stringify(data), {
            access: 'public',
            addRandomSuffix: false,
            contentType: 'application/json'
        });

        return NextResponse.json({ success: true, url: blob.url });
    } catch (error) {
        console.error("SEO Config Save Error:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
    }
}
