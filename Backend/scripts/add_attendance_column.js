import pool from '../db.js';

async function migrate() {
    try {
        console.log("--- 🚀 Starting DB Migration: Add attendance_percentage to student_profiles ---");
        
        // Add table column if not exists
        await pool.query(`
            ALTER TABLE student_profiles 
            ADD COLUMN IF NOT EXISTS attendance_percentage DECIMAL(5,2) DEFAULT NULL
        `);
        
        console.log("✅ Migration successful: attendance_percentage column added.");
        process.exit(0);
    } catch (err) {
        console.error("❌ Migration failed:", err);
        process.exit(1);
    }
}

migrate();
