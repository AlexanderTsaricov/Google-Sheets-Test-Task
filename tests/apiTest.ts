import 'dotenv/config';
import Api from '#api/Api.js';
import Logger from '#services/Logger/Logger.js';

const apiKey = process.env.API_KEY;

const api = new Api(apiKey);
const result = await api.getCorobsTariffs();
console.log(result);
Logger.logToFile(result, true);

/**
 * Запуск: npx ts-node ./tests/apiTest.ts
 */