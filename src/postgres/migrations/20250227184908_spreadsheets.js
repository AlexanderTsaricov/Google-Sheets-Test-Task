/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export function up(knex) {
    return knex.schema.hasTable("spreadsheets").then((exists) => {
        if (!exists) {
            return knex.schema.createTable("spreadsheets", (table) => {
                table.string("spreadsheet_id").primary();
            });
        }
    });
}

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
    return knex.schema.dropTableIfExists("spreadsheets");
}
