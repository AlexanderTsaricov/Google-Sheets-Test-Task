import 'dotenv/config';
// @ts-ignore: NodeNext требует .js, но ts-node резолвит .ts
import Api from '../src/api/Api.ts';

const apiKey = process.env.API_KEY;

const api = new Api(apiKey);
console.log(await api.getCorobsTariffs());

/**
 * Запуск:
 * npx tsc
 * npx ts-node -r tsconfig-paths/register --project tsconfig.paths.json ./tests/apiTest.ts
 */