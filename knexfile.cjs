const path = require("path");
require("dotenv").config();

module.exports = {
    development: {
        client: "pg",
        connection: {
            host: "127.0.0.1",
            port: Number(process.env.POSTGRES_PORT) || 5432,
            user: process.env.POSTGRES_USER,
            password: process.env.POSTGRES_PASSWORD,
            database: process.env.POSTGRES_DB,
        },
        migrations: {
            directory: path.join(__dirname, "src/postgres/migrations"),
        },
        seeds: {
            directory: path.join(__dirname, "src/postgres/seeds"),
        },
    },
};
