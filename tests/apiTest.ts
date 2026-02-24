import 'dotenv/config';
import Api from '../src/api/Api.ts';

const apiKey = process.env.API_KEY;

const api = new Api(apiKey);
console.log(await api.getCorobsTariffs());