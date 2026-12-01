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
    console.log('--- Provider Migration Started ---');
    
    // Add UNIQUE(student_id) to provider_profiles if not exists
    console.log('Adding unique_provider_profile constraint...');
    await client.query(`
      DO $$ 
      BEGIN 
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'unique_provider_profile') THEN
          ALTER TABLE provider_profiles ADD CONSTRAINT unique_provider_profile UNIQUE (student_id);
        END IF;
      END $$;
    `);
    
    console.log('✅ Migration successful!');
  } catch (err) {
    console.error('❌ Migration failed:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
