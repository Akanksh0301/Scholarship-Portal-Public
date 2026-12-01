import pool from './db.js';

async function migrate() {
    try {
        console.log("--- 🚀 Starting Dropout Risk Schema Migration ---");
        
        await pool.query('ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS attendance_percentage NUMERIC DEFAULT 0');
        console.log("✅ Column 'attendance_percentage' added/exists");
        
        await pool.query('ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS dropout_risk NUMERIC');
        console.log("✅ Column 'dropout_risk' added/exists");
        
        await pool.query('ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS risk_level VARCHAR(20)');
        console.log("✅ Column 'risk_level' added/exists");
        
        console.log("--- ✨ Schema Migration Completed Successfully ---");
    } catch (err) {
        console.error("❌ Migration Error:", err);
    } finally {
        process.exit();
    }
}

migrate();
