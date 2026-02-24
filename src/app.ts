import knex, { migrate, seed } from "#postgres/knex.js";
import "dotenv/config";
import TarifScheduler from "#services/Schedulers/TarifScheduler.js";
import Logger from "#services/Logger/Logger.js";

await migrate.latest();
await seed.run();

Logger.logToFile("All migrations and seeds have been run");

(async () => {
    await TarifScheduler.sync();
    TarifScheduler.start();
})();