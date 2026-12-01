import pkg from "pg";
const { Pool } = pkg;
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 10000, 
    idleTimeoutMillis: 30000,       
    max: 5                         // reduced from 10 to avoid DNS pressure
});

pool.on('connect', () => {
    console.log("✅ Connected to Neon DB via Pool");
});

pool.on('error', (err) => {
    console.error('❌ Unexpected error on idle client', err);
});

export default pool;