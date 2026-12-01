import pool from './db.js';

const inspectTable = async () => {
  try {
    const result = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'students'
    `);
    console.log('--- 📊 Students Table Columns ---');
    console.table(result.rows);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

inspectTable();
