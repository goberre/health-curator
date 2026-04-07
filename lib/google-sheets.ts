import { google } from 'googleapis';

export async function getGoogleSheetData() {
    try {
        const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
        const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'); // Handle newline chars in env
        const sheetId = process.env.GOOGLE_SHEET_ID;

        if (!clientEmail || !privateKey || !sheetId) {
            throw new Error("Google Sheets Environment Variables are missing.");
        }

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });

        // Fetch all rows from the first sheet
        // We assume the first sheet is the one we want.
        // Or we can fetch spreadsheet details to find the first sheet name, but usually 'Sheet1' or index 0 logic.
        // Range 'A:Z' fetches all columns.

        // First, get the sheet name to be safe or just use 'Sheet1' if standard. 
        // User didn't specify sheet name, said "First Sheet".
        // Let's list sheets first.
        const meta = await sheets.spreadsheets.get({ spreadsheetId: sheetId });
        const sheetName = meta.data.sheets?.[0].properties?.title;

        if (!sheetName) throw new Error("Could not find any sheets.");

        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: sheetId,
            range: `${sheetName}!A:Z`, // Fetch whole sheet
        });

        const rows = response.data.values;
        if (!rows || rows.length === 0) {
            return [];
        }

        return rows;
    } catch (error) {
        console.error("Google Sheets API Error:", error);
        throw error;
    }
}

export async function markRowsAsProblematic(rowIndices: number[]) {
    try {
        const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
        const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
        const sheetId = process.env.GOOGLE_SHEET_ID;

        if (!clientEmail || !privateKey || !sheetId) {
            throw new Error("Google Sheets Environment Variables are missing.");
        }

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });

        // Get Sheet ID (Integer) for the first sheet
        const meta = await sheets.spreadsheets.get({ spreadsheetId: sheetId });
        const sheetMeta = meta.data.sheets?.[0];
        const sheetIdInt = sheetMeta?.properties?.sheetId;

        if (sheetIdInt === undefined) throw new Error("Could not find sheet ID.");

        // Create requests for batchUpdate
        const requests = rowIndices.map(rowIndex => ({
            repeatCell: {
                range: {
                    sheetId: sheetIdInt,
                    startRowIndex: rowIndex, // 0-indexed
                    endRowIndex: rowIndex + 1,
                    startColumnIndex: 0,
                    endColumnIndex: 8 // Mark A to H (Priority)
                },
                cell: {
                    userEnteredFormat: {
                        backgroundColor: {
                            red: 1.0,
                            green: 0.8,
                            blue: 0.8 // Light Red #FFCCCC
                        }
                    }
                },
                fields: "userEnteredFormat.backgroundColor"
            }
        }));

        if (requests.length === 0) return;

        await sheets.spreadsheets.batchUpdate({
            spreadsheetId: sheetId,
            requestBody: {
                requests
            }
        });

        console.log(`Marked ${rowIndices.length} rows as problematic.`);

    } catch (error) {
        console.error("Error marking rows:", error);
        throw error;
    }
}
