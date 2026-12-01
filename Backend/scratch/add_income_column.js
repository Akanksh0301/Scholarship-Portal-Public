import pool from '../db.js';

const addColumn = async () => {
  try {
    console.log('--- Adding family_income column to scholarship_eligibility ---');
    await pool.query('ALTER TABLE scholarship_eligibility ADD COLUMN IF NOT EXISTS family_income NUMERIC;');
    console.log('✅ Column added successfully or already exists');
  } catch (error) {
    console.error('❌ Failed to add column:', error);
  } finally {
    process.exit();
  }
};

addColumn();
