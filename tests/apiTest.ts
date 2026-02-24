import 'dotenv/config';
// @ts-ignore: NodeNext требует .js, но ts-node резолвит .ts
import Api from '../src/api/Api.ts';
import Logger from '#services/Logger/Logger.js';

const apiKey = process.env.API_KEY;

const api = new Api(apiKey);
const result = await api.getCorobsTariffs();
console.log(result);
Logger.logToFile(result, true);

/**
 * Запуск:
 * npx tsc
 * npx ts-node -r tsconfig-paths/register --project tsconfig.paths.json ./tests/apiTest.ts
 */