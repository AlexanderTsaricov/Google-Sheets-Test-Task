/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
exports.up = function (knex) {
    return knex.schema.createTable("tariffs", (table) => {
        table.increments("id").primary();
        table.string("warehouseName").notNullable();
        table.string("geoName");
        table.float("boxStorageLiter");
        table.integer("boxStorageCoefExpr");
        table.float("boxStorageBase");
        table.float("boxDeliveryMarketplaceLiter");
        table.integer("boxDeliveryMarketplaceCoefExpr");
        table.float("boxDeliveryMarketplaceBase");
        table.float("boxDeliveryLiter");
        table.integer("boxDeliveryCoefExpr");
        table.float("boxDeliveryBase");
    });
};

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
exports.down = function (knex) {
    return knex.schema.dropTable("tariffs");
};
