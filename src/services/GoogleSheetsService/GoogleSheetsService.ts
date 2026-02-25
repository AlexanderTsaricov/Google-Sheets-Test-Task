import "dotenv/config";
import { GoogleSpreadsheet } from "google-spreadsheet";
import { GoogleAuth } from "google-auth-library";

export default class GoogleSheetsService {
    private static creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON!);

    private static spreadsheetID = process.env.SPREADSHEET_ID!;
    private static clientEmail = this.creds.client_email;
    private static privateKey = this.creds.private_key;

    private static async getSheet(sheets_title: string) {
        const auth = new GoogleAuth({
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

    public static async pushData(data: Record<string, any>[], sheets_title: string) {
        const sheet = await this.getSheet(sheets_title);
        await sheet.addRows(data);
    }

    public static async updateData(data: (string | number | null)[][], sheets_title: string) {
        const sheet = await this.getSheet(sheets_title);
        await sheet.loadCells();
  
        for (let r = 0; r < data.length; r++) {
            for (let c = 0; c < data[r].length; c++) {
                const cell = sheet.getCell(r + 1, c);
                cell.value = data[r][c];
            }
        }

        const firstExtraRow = data.length + 1;
        const extraRowsCount = sheet.rowCount - firstExtraRow;

        if (extraRowsCount > 0) {
            await sheet.deleteRows(firstExtraRow, extraRowsCount);
        }

        await sheet.saveUpdatedCells();
    }
}
