import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class Logger {
    static logConsole(data: any, isObject: boolean = false, name: string = `${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`) {
        if (isObject) {
            console.log(name, JSON.stringify(data, null, 2));
        } else {
            console.log(name, data);
        }
    }

    static logToFile(data: any, isObject: boolean = false, name: string = `${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`) {
        const logPath = path.resolve(__dirname, "../../../logs/log.log");
        const content = isObject ? JSON.stringify(data, null, 2) : String(data);
        const line = `[${name}] ${content}\n`;

        fs.mkdirSync(path.dirname(logPath), { recursive: true });
        fs.appendFileSync(logPath, line, { encoding: "utf8" });
    }
}
