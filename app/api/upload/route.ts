import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const filename = searchParams.get('filename') || 'file';

        // ⚠️ NOTE: This requires BLOB_READ_WRITE_TOKEN in .env
        const blob = await put(filename, request.body as ReadableStream, {
            access: 'public',
        });

        return NextResponse.json(blob);
    } catch (error) {
        console.error("Blob Upload Error:", error);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
