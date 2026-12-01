import pool from '../db.js';

const inspectTable = async () => {
  try {
    const res = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'scholarship_eligibility';
    `);
    console.table(res.rows);
  } catch (error) {
    console.error('Error inspecting table:', error);
  } finally {
    process.exit();
  }
};

inspectTable();
