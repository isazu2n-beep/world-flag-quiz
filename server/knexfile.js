require("dotenv").config();
const { getDatabaseCredentials } = require("./seclets");
const fs = require("fs");
const path = require("path");

module.exports = {
  development: {
    client: "pg",
    connection: {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || undefined,
    },
    migrations: {
      directory: "./migrations",
    },
    seeds: {
      directory: "./seeds",
    },
  },

  production: {
    client: "pg",
    connection: async () => {
      const credentials = await getDatabaseCredentials();
      return {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        database: process.env.DB_NAME,
        user: credentials.username,
        password: credentials.password,
        ssl: {
          rejectUnauthorized: true,
          ca: fs.readFileSync(
            path.join(__dirname, "global-bundle.pem"),
            "utf8",
          ),
        },
      };
    },
    migrations: {
      directory: "./migrations",
    },
    seeds: {
      directory: "./seeds",
    },
  },
};
