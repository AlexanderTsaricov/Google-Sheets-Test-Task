import Logger from "#services/Logger/Logger.js";
import GoogleSheetsSendSheduler from "#services/Schedulers/GoogleSheetsSendSheduler.js";


(async () => {
    Logger.logToFile("Начало теста");
    Logger.logConsole("Начало теста");
    await GoogleSheetsSendSheduler.sync()
    Logger.logConsole("Конец теста");
    Logger.logToFile("Конец теста");
})();

/**
 * Запуск: npx tsx ./tests/testGoogleSheduler.ts
 */