import pool from './db.js';

const inspect = async () => {
  try {
    const res = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    console.log('--- Current Tables ---');
    console.log(res.rows.map(r => r.table_name));
    
    // Also check students columns
    const columns = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'students'
    `);
    console.log('--- Students Table Columns ---');
    console.log(columns.rows);
    
  } catch (err) {
    console.error('Error during inspection:', err);
  } finally {
    process.exit();
  }
};

inspect();
