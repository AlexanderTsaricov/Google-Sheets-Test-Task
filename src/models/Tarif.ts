import TarifReposirory from "#services/Repositories/TarifRepository.js";

export type TarifConstructProps = {
    id?: number;
    warehouseName: string;
    geoName: string | null;
    boxStorageLiter: number | null;
    boxStorageCoefExpr: number | null;
    boxStorageBase: number | null;
    boxDeliveryMarketplaceLiter: number | null;
    boxDeliveryMarketplaceCoefExpr: number | null;
    boxDeliveryMarketplaceBase: number | null;
    boxDeliveryLiter: number | null;
    boxDeliveryCoefExpr: number | null;
    boxDeliveryBase: number | null;
};

export default class Tarif {
    id: number | null = null;
    warehouseName: string = "";
    geoName: string | null = null;
    boxStorageLiter: number | null = null;
    boxStorageCoefExpr: number | null = null;
    boxStorageBase: number | null = null;
    boxDeliveryMarketplaceLiter: number | null = null;
    boxDeliveryMarketplaceCoefExpr: number | null = null;
    boxDeliveryMarketplaceBase: number | null = null;
    boxDeliveryLiter: number | null = null;
    boxDeliveryCoefExpr: number | null = null;
    boxDeliveryBase: number | null = null;

    constructor(props: TarifConstructProps) {
        Object.keys(props).forEach((key) => {
            (this as any)[key] = props[key as keyof TarifConstructProps];
        });
    }

    static async get(id: number): Promise<Tarif> {
        const dbRes = await TarifReposirory.getTariffs(["*"], { id: id });
        const tarif = new Tarif(dbRes[0] as TarifConstructProps);
        return tarif;
    }

    static async getAll(): Promise<Tarif[]> {
        const dbRes = await TarifReposirory.getTariffs(["*"], null);
        const tariffs: Tarif[] = [];

        dbRes.forEach((res) => {
            tariffs.push(new Tarif(res as TarifConstructProps));
        });

        return tariffs;
    }

    public async update(updateData: TarifConstructProps) {
        if (!this.id) {
            throw new Error("Невозможно обновить тариф без id");
        }

        const newTarif = new Tarif(updateData);
        newTarif.id = this.id;

        await TarifReposirory.updateTarif(newTarif);

        Object.keys(updateData).forEach((key) => {
            const k = key as keyof TarifConstructProps;
            (this as any)[k] = updateData[k];
        });
    }
}
