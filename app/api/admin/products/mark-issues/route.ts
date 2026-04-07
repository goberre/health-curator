import { NextRequest, NextResponse } from 'next/server';
import { markRowsAsProblematic } from '@/lib/google-sheets';

export async function POST(request: NextRequest) {
    try {
        const { rowIndices } = await request.json();

        if (!rowIndices || !Array.isArray(rowIndices) || rowIndices.length === 0) {
            return NextResponse.json({ success: false, message: "No row indices provided." }, { status: 400 });
        }

        await markRowsAsProblematic(rowIndices);

        return NextResponse.json({
            success: true,
            message: `Successfully marked ${rowIndices.length} rows.`
        });

    } catch (error: any) {
        console.error("Mark Issues Error:", error);
        return NextResponse.json({
            success: false,
            message: "Failed to update sheet: " + error.message
        }, { status: 500 });
    }
}
