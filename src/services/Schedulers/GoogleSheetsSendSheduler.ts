import Tarif from "#models/Tarif.js";
import cron from "node-cron";
import GoogleSheetsService from "#services/GoogleSheetsService/GoogleSheetsService.js";
import Logger from "#services/Logger/Logger.js";
import { number } from "zod";

export default class GoogleSheetsSendSheduler {
    public static start() {
        cron.schedule("0 * * * *", () => {
            this.sync().catch((err) => {
                console.error("Ошибка записи в google таблицу:", err);
                Logger.logToFile("Ошибка записи в google таблицу:");
                Logger.logToFile(err, true);
            });
        });
    }

    public static async sync() {
        const tariffs = await Tarif.getAll();
        const tariffsArr: (string | number | null)[][] = [];

        tariffs.forEach((tarif) => {
            tariffsArr.push(tarif.toArray())
        });

        await GoogleSheetsService.updateData(tariffsArr, "stocks_coefs");
    }
}
