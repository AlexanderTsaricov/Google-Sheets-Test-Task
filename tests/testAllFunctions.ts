import Logger from "#services/Logger/Logger.js";
import GoogleSheetsSendSheduler from "#services/Schedulers/GoogleSheetsSendSheduler.js";
import TarifScheduler from "#services/Schedulers/TarifScheduler.js";


(async () => {
    await TarifScheduler.sync();
    await GoogleSheetsSendSheduler.sync();
    Logger.logConsole("Конец теста");
})();

/**
 * Запуск: npx tsx ./tests/testAllFunctions.ts
 */