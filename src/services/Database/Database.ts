import "dotenv/config";
import knex from "#postgres/knex.js";
import Tarif from "#models/Tarif.js";
import { DBException } from "#exeptions/DBExeption.js";

export default class Database {
    /**
     * Вставляет данные в БД
     *
     * @param tableName - Имя таблицы
     * @param obj - Объект для вставки в таблицу
     */
    static async set(tableName: string, obj: object) {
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
    static async get(tableName: string, select: Array<string>, where: object | null = null): Promise<object[]> {
        if (where) {
            const result = await knex(tableName)
                .select([...select])
                .where(where);
            return result;
        } else {
            const result = await knex(tableName).select([...select]);
            return result;
        }
    }

    /**
     * Проверяет существтование строки в таблице по id
     *
     * @param tableName - Имя таблицы
     * @param id - Id строки
     * @returns True, если строка существует, иначе false
     */
    static async isHave(tableName: string, id: number): Promise<boolean> {
        const exists = await knex(tableName).where({ id: id }).first();

        if (exists) {
            return true;
        } else {
            return false;
        }
    }

    /**
     * Проверяет существование строки в таблице по опредленной колонке
     *
     * @param tableName - Имя таблицы
     * @param columnName - Имя колонки
     * @param columnValue - Значение колонки
     * @returns True/false
     */
    static async isHaveByColumn(tableName: string, columnName: string, columnValue: any) {
        const exists = await knex(tableName)
            .where({ [columnName]: columnValue })
            .first();
        return !!exists;
    }

    /**
     * Обновляет данные в БД
     *
     * @param tableName - Имя таблицы
     * @param id - Идентификатор обновлемой строки
     * @param updateColumns - Объект с данными для обновления {column1: "newValue"}
     */
    static async update(tableName: string, id: number, updateColumns: object) {
        if (!(await Database.isHave(tableName, id))) {
            throw new DBException(`Строка с id: ${id} отстутствует в таблице ${tableName}`, 404);
        }

        await knex(tableName).where({ id: id }).update(updateColumns);
    }

    public static async close() {
        await knex.destroy();
    }
}
