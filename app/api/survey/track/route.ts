import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { id } = await request.json();
        console.log("[Tracking] Received Click Track Request for ID:", id);

        if (!id) {
            return NextResponse.json({ error: "Missing ID" }, { status: 400 });
        }

        if (!process.env.GOOGLE_SURVEY_SHEET_ID || !process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
            console.error("Missing Google Sheets Environment Variables");
            return NextResponse.json({ error: "Server Configuration Error" }, { status: 500 });
        }

        // Initialize Auth
        const serviceAccountAuth = new JWT({
            email: process.env.GOOGLE_CLIENT_EMAIL,
            key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const doc = new GoogleSpreadsheet(process.env.GOOGLE_SURVEY_SHEET_ID, serviceAccountAuth);

        await doc.loadInfo();
        const sheet = doc.sheetsByIndex[0];

        // Fetch rows
        const rows = await sheet.getRows();
        // Case-insensitive check for ID column if possible, but map directly for now
        const targetRow = rows.find(row => row.get('ID') === id);

        if (targetRow) {
            targetRow.set('구매클릭', 'O');
            await targetRow.save();
            console.log("[Tracking] Updated row for ID:", id);
            return NextResponse.json({ success: true, updated: true });
        } else {
            console.warn("[Tracking] ID not found in sheet:", id);
            return NextResponse.json({ success: false, message: "ID not found" });
        }

    } catch (error) {
        console.error("Click Tracking Error:", error);
        return NextResponse.json({ error: "Failed to track click" }, { status: 500 });
    }
}
