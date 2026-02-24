import cron from "node-cron";
import Api from "#api/Api.js";
import Tarif from "#models/Tarif.js";
import "dotenv/config";
import TarifReposirory from "#services/Repositories/TarifRepository.js";
import Logger from "#services/Logger/Logger.js";

export default class TarifScheduler {
    static start() {
        cron.schedule("0 * * * *", () => {
            this.sync().catch((err) => console.error("Tarif sync error:", err));
        });
    }

    public static async sync() {
        const apiKey = process.env.API_KEY;
        if (apiKey) {
            const api = new Api(apiKey);
            const res = await api.getCorobsTariffs();

            if (res.result && res.response) {
                const items = res.response?.response?.data;
                if (items && Array.isArray(items.warehouseList)) {
                    for (const item of items.warehouseList) {
                        const tarif = new Tarif(item);
                        if (!(await TarifReposirory.isHaveBywarehouseName(tarif))) {
                            await TarifReposirory.setTarif(tarif);
                        } else {
                            if (tarif.warehouseName) {
                                const oldTarif = (await TarifReposirory.getTariffs(["*"], {warehouseName: tarif.warehouseName}))[0];
                                tarif.id = oldTarif.id;
                                Logger.logConsole(tarif, true);
                                await TarifReposirory.updateTarif(tarif);
                            } else {
                                Logger.logToFile(`API вернул неожиданный формат данных:\n`);
                                Logger.logToFile(tarif, true);
                            }
                            
                        }
                    }
                } else {
                    console.warn("API вернул неожиданный формат данных:", items);
                    Logger.logToFile(`API вернул неожиданный формат данных:\n`);
                    Logger.logToFile(items, true);
                }
            }
        }
    }
}
