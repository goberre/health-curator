import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { gender, age, symptoms, recommendedProduct, id, utm_source, device, duration } = body;

        if (!process.env.GOOGLE_SURVEY_SHEET_ID || !process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
            console.warn("Missing Google Sheets Environment Variables - Skipping Save");
            return NextResponse.json({ success: true, message: "Skipped saving due to missing credentials" });
        }

        // Initialize Auth
        const serviceAccountAuth = new JWT({
            email: process.env.GOOGLE_CLIENT_EMAIL,
            key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const doc = new GoogleSpreadsheet(process.env.GOOGLE_SURVEY_SHEET_ID, serviceAccountAuth);

        await doc.loadInfo(); // loads document properties and worksheets

        // Assume the first sheet is the target
        const sheet = doc.sheetsByIndex[0];

        // Data Mapping
        // '설문일시', '성별', '나이', '증상(선택)', '추천결과', '구매클릭', 'ID', '유입경로', '기기환경', '소요시간'
        const rowData = {
            '설문일시': new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }),
            '성별': gender || '',
            '나이': age || '',
            '증상(선택)': Array.isArray(symptoms) ? symptoms.join(', ') : (symptoms || ''),
            '추천결과': recommendedProduct || '',
            '구매클릭': '', // Initial empty state
            'ID': id || '',
            '유입경로': utm_source || 'direct',
            '기기환경': device || 'Unknown',
            '소요시간': duration ? `${duration}초` : '0초'
        };

        await sheet.addRow(rowData);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Survey Save Error:", error);
        return NextResponse.json({ error: "Failed to save survey" }, { status: 500 });
    }
}
