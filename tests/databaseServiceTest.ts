import Logger from '#services/Logger/Logger.js';
import TarifReposirory from '#services/Repositories/TarifRepository.js';

(async () => {
    const select: ["*"] = ["*"];
    const tariffs = await TarifReposirory.getTariffs(select, {id: 1});
    console.log(tariffs);
    Logger.logToFile(tariffs, true);
})();

/**
 * Запуск: npx tsx ./tests/databaseServiceTest.ts
 */