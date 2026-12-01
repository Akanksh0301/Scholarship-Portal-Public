import pkg from 'pg';
const { Client } = pkg;
import dotenv from 'dotenv';
dotenv.config();

const testConnection = async () => {
    let url = process.env.DATABASE_URL;
    // Try both pooler and direct
    const endpoints = [
        url,
        url.replace("-pooler", "")
    ];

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
