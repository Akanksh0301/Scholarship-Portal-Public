import pool from '../db.js';

async function migrate() {
    try {
        console.log("--- Starting Provider Approval Migration ---");
        
        // 1. Add approval_status column
        await pool.query(`
            ALTER TABLE students 
            ADD COLUMN IF NOT EXISTS approval_status VARCHAR(20) DEFAULT 'pending',
            ADD COLUMN IF NOT EXISTS approval_feedback TEXT;
        `);
        console.log("✅ Column 'approval_status' and 'approval_feedback' added to students table.");

        // 2. Ensure existing providers are 'pending' (if desired)
        await pool.query(`
            UPDATE students 
            SET approval_status = 'pending' 
            WHERE role = 'provider' AND approval_status IS NULL;
        `);
        console.log("✅ Existing providers updated to 'pending'.");

        console.log("--- Migration Complete ---");
        process.exit(0);
    } catch (err) {
        console.error("❌ Migration Failed:", err);
        process.exit(1);
    }
}

migrate();
