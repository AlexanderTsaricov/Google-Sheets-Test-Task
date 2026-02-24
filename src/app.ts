import knex, { migrate, seed } from "#postgres/knex.js";
import "dotenv/config";
import TarifScheduler from "#services/Schedulers/TarifScheduler.js";

await migrate.latest();
await seed.run();

console.log("All migrations and seeds have been run");

(async () => {
    await TarifScheduler.sync();
    TarifScheduler.start();
})();