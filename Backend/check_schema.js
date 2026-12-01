import pool from './db.js';

async function checkSchema() {
  try {
    const tables = ['colleges', 'college_admin_profiles', 'documents'];
    for (const table of tables) {
      const res = await pool.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = $1", [table]);
      console.log(`--- ${table} ---`);
      res.rows.forEach(row => {
        console.log(`${row.column_name}: ${row.data_type}`);
      });
    }
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

checkSchema();
