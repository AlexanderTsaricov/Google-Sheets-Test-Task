import { DBException } from "#exeptions/DBExeption.js";
import Tarif from "#models/Tarif.js";
import Database from "#services/Database/Database.js";
import Logger from "#services/Logger/Logger.js";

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

export default class TarifReposirory {
    /**
     * Получает тарифы из таблицы "tariffs"
     *
     * @param select - Массив свойств для выборки ["warehouseName"] или ["*"] для всех колонок
     * @param where (необязательно) - объект с фильтрами, например { warehouseName: "Склад 1", boxStorageLiter: 10 }
     * @returns Массив объектов тарифов, соответствующих фильтрам
     */
    public static async getTariffs(select: TarifSelectArray | TarifSelectAll, where: TarifWhereProps | null): Promise<Tarif[]> {
        const result = await Database.get("tariffs", select as string[], where);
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
     * Проверяет существование тарифа в таблице
     * 
     * @param tarif - экземпляр класса/модели Tarif
     * @returns true/false
     */
    public static async isHave(tarif: Tarif) {
        if (tarif.id) {
            return await Database.isHave("tariffs", tarif.id);
        } else {
            throw new Error("id искомого тарифа не должно быть null или undefined");
        }
    }

    public static async isHaveBywarehouseName(tarif: Tarif) {
        if (tarif.warehouseName) {
            return await Database.isHaveByColumn("tariffs", "warehouseName", tarif.warehouseName);
        } else {
            throw new Error("warehouseName искомого тарифа не должно быть null или undefined");
        }
    }

    /**
     * Обновляет данные тарифа
     *
     * @param tarif - Экземпляр класса(модели) Tarif с измененными данными
     */
    public static async updateTarif(tarif: Tarif) {
        if (tarif.id != null) {
            if (await Database.isHave("tariffs", tarif.id)) {
                const oldTarif: Tarif = (await TarifReposirory.getTariffs(["*"], { id: tarif.id }))[0];
                const updateCulumns: any = {};

                Object.keys(tarif).forEach((key) => {
                    const k = key as keyof typeof tarif;
                    if (tarif[k] != oldTarif[k]) {
                        updateCulumns[key] = tarif[k];
                    }
                });

                if (Object.keys(updateCulumns).length > 0) {
                    await Database.update("tariffs", tarif.id, updateCulumns);
                }
            } else {
                throw new DBException(`Тарифа с id: ${tarif.id} не существует`, 404);
            }
        } else {
            throw new DBException("У переданного тарифа id=null");
        }
    }
}
