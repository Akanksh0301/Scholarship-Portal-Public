import pool from './db.js';

async function migrate() {
    try {
        await pool.query(`
            ALTER TABLE students 
            ADD COLUMN IF NOT EXISTS password TEXT,
            ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT false
        `);
        console.log("✅ Columns added to students table!");
    } catch (err) {
        console.error("Migration error:", err);
    } finally {
        await pool.end();
    }
}

migrate();
