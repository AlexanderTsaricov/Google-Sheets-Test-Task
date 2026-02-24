export type TarifConstructProps = {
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
}

export default class Tarif {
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
}