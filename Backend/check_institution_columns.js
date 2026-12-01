import pool from './db.js';

const checkColumns = async () => {
  try {
    const tables = ['colleges', 'college_admin_profiles', 'documents'];
    for (const table of tables) {
      const res = await pool.query(`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = $1
      `, [table]);
      console.log(`--- Columns for ${table} ---`);
      console.log(res.rows);
    }
  } catch (err) {
    console.error('Error checking columns:', err);
  } finally {
    process.exit();
  }
};

checkColumns();
