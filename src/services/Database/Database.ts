import "dotenv/config";
import knex from "#postgres/knex.js";

export type TarifWhereProps = {
    id?: number;
    warehouseName?: string;
    geoName?: string;
    boxStorageLiter?: number;
    boxStorageCoefExpr?: number;
    boxStorageBase?: number;
    boxDeliveryMarketplaceLiter?: number;
    boxDeliveryMarketplaceCoefExpr?: number;
    boxDeliveryMarketplaceBase?: number;
    boxDeliveryLiter?: number;
    boxDeliveryCoefExpr?: number;
    boxDeliveryBase?: number;
};
export type TarifSelectArray = TarifWhereProps[];
export type TarifSelectAll = ["*"];

export default class Database {
    /**
     * Вставляет данные в БД
     *
     * @param tableName - Имя таблицы
     * @param obj - Объект для вставки в таблицу
     */
    private static async set(tableName: string, obj: object) {
        await knex(tableName).insert(obj).onConflict("id").ignore();
    }

    /**
     * Получает данные из БД
     *
     * @param tableName - Имя таблицы
     * @param select - Параметры для фильтрации свойтв ["id", "name"]
     * @param where (необязательно) - параметры для фильтрации объектов {name: "Вася"}
     * @returns Массив объектов
     */
    private static async get(tableName: string, select: Array<string>, where: object | null = null): Promise<object[]> {
        const whereNotNull = where ? where : {};
        const result = await knex(tableName)
            .select([...select])
            .where(whereNotNull);

        await Database.close();
        return result;
    }

    /**
     * Получает тарифы из таблицы "tariffs"
     *
     * @param select - Массив свойств для выборки ["warehouseName"] или ["*"] для всех колонок
     * @param where (необязательно) - объект с фильтрами, например { warehouseName: "Склад 1", boxStorageLiter: 10 }
     * @returns Массив объектов тарифов, соответствующих фильтрам
     */
    public static async getTariffs(select: TarifSelectArray | TarifSelectAll, where: TarifWhereProps | null) {
        const result = await Database.get("tariffs", select as string[], where);
        await Database.close();
        return result;
    }

    public static async close() {
        await knex.destroy();
    }
}
