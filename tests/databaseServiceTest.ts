// @ts-ignore: NodeNext требует .js, но ts-node резолвит .ts
import Logger from '#services/Logger/Logger.js';
import Database from '../src/services/Repositories/TarifRepository.js';

(async () => {
    const select: ["*"] = ["*"];
    const tariffs = await Database.getTariffs(select, {id: 1});
    console.log(tariffs);
    Logger.logToFile(tariffs, true);
})();

/**
 * Запуск:
 * npx tsc
 * npx ts-node -r tsconfig-paths/register --project tsconfig.paths.json ./tests/databaseServiceTest.ts
 */