import "dotenv/config";
import knex from "#postgres/knex.js";
import Tarif from "#models/Tarif.js";
import { DBException } from "#exeptions/DBExeption.js";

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
     * Проверяет существтование строки в таблице по id
     *
     * @param tableName - Имя таблицы
     * @param id - Id строки
     * @returns True, если строка существует, иначе false
     */
    private static async isHave(tableName: string, id: number): Promise<boolean> {
        const exists = await knex(tableName).where({ id: id }).first();

        if (exists) {
            return true;
        } else {
            return false;
        }
    }

    /**
     * Обновляет данные в БД
     *
     * @param tableName - Имя таблицы
     * @param id - Идентификатор обновлемой строки
     * @param updateColumns - Объект с данными для обновления {column1: "newValue"}
     */
    private static async update(tableName: string, id: number, updateColumns: object) {
        if (!(await Database.isHave(tableName, id))) {
            throw new DBException(`Строка с id: ${id} отстутствует в таблице ${tableName}`, 404);
        }

        await knex(tableName).where({ id: id }).update(updateColumns);
    }

    /**
     * Получает тарифы из таблицы "tariffs"
     *
     * @param select - Массив свойств для выборки ["warehouseName"] или ["*"] для всех колонок
     * @param where (необязательно) - объект с фильтрами, например { warehouseName: "Склад 1", boxStorageLiter: 10 }
     * @returns Массив объектов тарифов, соответствующих фильтрам
     */
    public static async getTariffs(select: TarifSelectArray | TarifSelectAll, where: TarifWhereProps | null): Promise<Tarif[]> {
        const result = await Database.get("tariffs", select as string[], where);
        await Database.close();
        return result as Tarif[];
    }

    /**
     * Добавляет тариф в таблицу
     *
     * @param tarif Экземпляр класса Tarif
     */
    public static async setTarif(tarif: Tarif) {
        await Database.set("tariffs", tarif);
    }

    /**
     * Обновляет данные тарифа
     * 
     * @param tarif - экземпляр класса(модели) Tarif с измененными данными 
     */
    public static async updateTarif(tarif: Tarif) {
        if (tarif.id != null) {
            if (await Database.isHave("tariffs", tarif.id)) {
                const oldTarif: Tarif = (await Database.getTariffs(["*"], { id: tarif.id }))[0];
                const updateCulumns: any = {};

                Object.keys(tarif).forEach((key) => {
                    const k = key as keyof typeof tarif;
                    if (tarif[k] != oldTarif[k]) {
                        updateCulumns[key] = tarif[k];
                    }
                });

                await Database.update("tariffs", tarif.id, updateCulumns);

                await Database.close();
            } else {
                throw new DBException(`Тарифа с id: ${tarif.id} не существует`, 404);
            }
        } else {
            throw new DBException("У переданного тарифа id=null");
        }
    }

    public static async close() {
        await knex.destroy();
    }
}
