// @ts-ignore: NodeNext требует .js, но ts-node резолвит .ts
import Logger from '#services/Logger/Logger.js';
import TarifReposirory from '#services/Repositories/TarifRepository.js';

(async () => {
    const select: ["*"] = ["*"];
    const tariffs = await TarifReposirory.getTariffs(select, {id: 1});
    console.log(tariffs);
    Logger.logToFile(tariffs, true);
})();

/**
 * Запуск: npx ts-node ./tests/databaseServiceTest.ts
 */