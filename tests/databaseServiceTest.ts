// @ts-ignore: NodeNext требует .js, но ts-node резолвит .ts
import Database from '../src/services/Database/Database.ts';

(async () => {
    const select: ["*"] = ["*"];
    const tariffs = await Database.getTariffs(select, {id: 1});
    console.log(tariffs);
})();

/**
 * Запуск:
 * npx ts-node -r tsconfig-paths/register --project tsconfig.paths.json ./tests/databaseServiceTest.ts
 */