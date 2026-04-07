import { list, put } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { AdsSettings, DEFAULT_ADS } from '@/lib/ads-config';

const CONFIG_FILE = 'ads-config.json';

export async function GET() {
    try {
        const { blobs } = await list({ prefix: CONFIG_FILE });
        const blob = blobs.find(b => b.pathname === CONFIG_FILE);

        if (!blob) {
            return NextResponse.json(DEFAULT_ADS);
        }

        const res = await fetch(blob.url);
        if (!res.ok) throw new Error('Failed to fetch blob');

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Ads Config Load Error:", error);
        return NextResponse.json(DEFAULT_ADS);
    }
}

export async function POST(request: Request) {
    try {
        const data: AdsSettings = await request.json();

        // Save as JSON to Vercel Blob
        const blob = await put(CONFIG_FILE, JSON.stringify(data), {
            access: 'public',
            addRandomSuffix: false,
            contentType: 'application/json',
            // @ts-ignore
            allowOverwrite: true
        });

        return NextResponse.json({ success: true, url: blob.url });
    } catch (error) {
        console.error("Ads Config Save Error:", error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : String(error)
        }, { status: 500 });
    }
}
