import pkg from 'pg';
const { Client } = pkg;
import { loadEnv } from './config/env.js';
loadEnv();

const testConnection = async () => {
    let url = process.env.DATABASE_URL?.trim();
    if (!url) {
        console.error("❌ Configuration Error: DATABASE_URL is not set. Copy Backend/.env.example to Backend/.env and configure your PostgreSQL connection string.");
        process.exit(1);
    }
    // Try both pooler and direct
    const endpoints = url.includes("-pooler")
        ? [url, url.replace("-pooler", "")]
        : [url];

    for (const connectionString of endpoints) {
        console.log("--- Testing endpoint:", connectionString.split('@')[1].split('/')[0], "---");
        const client = new Client({
            connectionString: connectionString,
            ssl: { rejectUnauthorized: false },
            connectionTimeoutMillis: 10000, 
        });

        try {
            await client.connect();
            console.log("✅ Successfully connected!");
            const res = await client.query("SELECT NOW()");
            console.log("Server time:", res.rows[0].now);
            await client.end();
            return; // Exit if one works
        } catch (err) {
            console.error("❌ Connection failed for this endpoint:", err.message);
        }
    }
};

testConnection();
