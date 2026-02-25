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
    id?: number | null;
    warehouseName: string | null = null;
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
        if (props.id) {
            this.id = props.id;
        }
        this.warehouseName = Tarif.parseString(props.warehouseName);
        this.geoName = Tarif.parseString(props.geoName);

        this.boxStorageLiter = Tarif.parseNumber(props.boxStorageLiter);
        this.boxStorageCoefExpr = Tarif.parseNumber(props.boxStorageCoefExpr);
        this.boxStorageBase = Tarif.parseNumber(props.boxStorageBase);
        this.boxDeliveryMarketplaceLiter = Tarif.parseNumber(props.boxDeliveryMarketplaceLiter);
        this.boxDeliveryMarketplaceCoefExpr = Tarif.parseNumber(props.boxDeliveryMarketplaceCoefExpr);
        this.boxDeliveryMarketplaceBase = Tarif.parseNumber(props.boxDeliveryMarketplaceBase);
        this.boxDeliveryLiter = Tarif.parseNumber(props.boxDeliveryLiter);
        this.boxDeliveryCoefExpr = Tarif.parseNumber(props.boxDeliveryCoefExpr);
        this.boxDeliveryBase = Tarif.parseNumber(props.boxDeliveryBase);
    }

    private static parseNumber(value: string | number | null | undefined): number | null {
        if (value === undefined || value === null || value === "-") return null;
        const n = Number(String(value).replace(",", "."));
        return isNaN(n) ? null : n;
    }

    private static parseString(value: string | null | undefined): string | null {
        if (value === undefined || value === null) return null;
        const str = String(value).trim();
        if (str === "" || str === "-") return null;
        return value;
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

    public toArray(): (string | number | null)[] {
        return [
            this.warehouseName,
            this.geoName,
            this.boxStorageLiter,
            this.boxStorageCoefExpr,
            this.boxStorageBase,
            this.boxDeliveryMarketplaceLiter,
            this.boxDeliveryMarketplaceCoefExpr,
            this.boxDeliveryMarketplaceBase,
            this.boxDeliveryLiter,
            this.boxDeliveryCoefExpr,
            this.boxDeliveryBase,
        ];
    }
}
