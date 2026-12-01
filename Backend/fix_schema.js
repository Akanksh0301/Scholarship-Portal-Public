import pool from './db.js';

const fix = async () => {
  try {
    console.log('--- Fixing Scholarship Eligibility Schema ---');
    await pool.query('ALTER TABLE scholarship_eligibility ADD COLUMN IF NOT EXISTS gender VARCHAR(20)');
    await pool.query('ALTER TABLE scholarship_eligibility ADD COLUMN IF NOT EXISTS region VARCHAR(100)');
    console.log('✅ Added gender and region to scholarship_eligibility');
    
    // Also check other tables just in case
    await pool.query('ALTER TABLE scholarship_eligibility ALTER COLUMN min_percentage TYPE NUMERIC');
    await pool.query('ALTER TABLE scholarship_eligibility ALTER COLUMN min_cgpa TYPE NUMERIC');
    
    console.log('--- Schema Fix Completed ---');
  } catch (error) {
    console.error('❌ Schema Fix Failed:', error);
  } finally {
    process.exit();
  }
};

fix();
