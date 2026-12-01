import pg from 'pg';
const { Pool } = pg;
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('--- Database Migration Started ---');
    
    // 1. Remove unique constraint from current_education to allow multiple records
    console.log('Removing unique_current_edu constraint...');
    await client.query('ALTER TABLE current_education DROP CONSTRAINT IF EXISTS unique_current_edu');
    
    console.log('✅ Migration successful!');
  } catch (err) {
    console.error('❌ Migration failed:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
