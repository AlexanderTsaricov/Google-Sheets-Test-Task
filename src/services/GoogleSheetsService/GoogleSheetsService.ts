import "dotenv/config";
import { GoogleSpreadsheet } from "google-spreadsheet";
import { google } from "googleapis";

export default class GoogleSheetsService {
    private static creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON!);

    private static spreadsheetID = process.env.SPREADSHEET_ID!;
    private static clientEmail = this.creds.client_email;
    private static privateKey = this.creds.private_key;

    private static async getSheet(sheets_title: string) {
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: this.clientEmail,
                private_key: this.privateKey,
            },
            scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });

        const authClient = await auth.getClient();

        const doc = new GoogleSpreadsheet(this.spreadsheetID, authClient);
        await doc.loadInfo();

        const sheet = doc.sheetsByTitle[sheets_title];
        if (!sheet) throw new Error(`Лист с названием "${sheets_title}" не найден`);
        return sheet;
    }

    public static async pushData(data: Record<string, any>, sheets_title: string) {
        const sheet = await this.getSheet(sheets_title);
        await sheet.addRow(data);
    }
}
