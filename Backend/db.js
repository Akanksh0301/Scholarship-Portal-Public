import pkg from "pg";
const { Pool } = pkg;
import { loadEnv } from "./config/env.js";

loadEnv();

const databaseUrl = process.env.DATABASE_URL?.trim();

function createUnconfiguredPool() {
    const configError = () =>
        new Error(
            "Database is not configured: missing DATABASE_URL environment variable. Copy Backend/.env.example to Backend/.env and set your PostgreSQL connection string."
        );

    return {
        query: () => Promise.reject(configError()),
        connect: () => Promise.reject(configError()),
        end: () => Promise.resolve(),
        on: () => {},
    };
}

const pool = databaseUrl
    ? new Pool({
          connectionString: databaseUrl,
          ssl: databaseUrl.includes("sslmode=disable")
              ? false
              : { rejectUnauthorized: false },
          connectionTimeoutMillis: 10000,
          idleTimeoutMillis: 30000,
          max: 5, // reduced from 10 to avoid DNS pressure
      })
    : createUnconfiguredPool();

if (databaseUrl) {
    pool.on("connect", () => {
        console.log("✅ Connected to PostgreSQL database via Pool");
    });

    pool.on("error", (err) => {
        console.error("❌ Unexpected error on idle client", err);
    });
}

export default pool;