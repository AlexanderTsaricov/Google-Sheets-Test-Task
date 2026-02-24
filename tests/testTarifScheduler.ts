import "dotenv/config";
import TarifScheduler from "#services/Schedulers/TarifScheduler.js";
import Logger from "#services/Logger/Logger.js";

(async () => {
    try {
        await TarifScheduler.sync();
        console.log("Синхронизация прошла успешно");
        Logger.logToFile("Синхронизация прошла успешно");
    } catch (err) {
        console.error("Ошибка синхронизации:", err);
        Logger.logToFile(`Ошибка синхронизации: \n${err}`);
    }
})();

/**
 * Запуск:
 * npx tsc
 * npx ts-node -r tsconfig-paths/register --project tsconfig.paths.json ./tests/testTarifScheduler.ts
 */