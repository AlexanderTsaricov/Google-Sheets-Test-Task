import Logger from "#services/Logger/Logger.js";

export type Methods = {
    [group: string]: {
        [method: string]: string;
    };
};

export default class Api {
    private apiKey: string;
    private baseUrl: string = "https://common-api.wildberries.ru/api/v1";
    
    methods: Methods = {
        korobs: {
            tariffs: "tariffs/box"
        }
    };

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    private async send(url: string) {
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.apiKey}`,
                },
            });

            const json = await response.json();
            console.log("response to api is true");
            Logger.logToFile("response to api is true");
            return {
                "result": true,
                "response": json
            };
        } catch (e) {
            console.error("response to api is false", e);
            Logger.logToFile(`response to api is false \n ${e}`);
            return {
                "result": false,
                "message": e
            };
        }
    }

    async getCorobsTariffs(date: Date = new Date()) {
        const formattedDate = date.toISOString().slice(0, 10);
        const url = `${this.baseUrl}/${this.methods.korobs.tariffs}?date=${formattedDate}`;
        console.log("send to url:", url);
        Logger.logToFile(`"send to url: \n ${url}`);
        const response = await this.send(url);
        return response;
    }
}
