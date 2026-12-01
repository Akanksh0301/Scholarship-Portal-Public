import fs from 'fs';
import pool from './db.js';
async function test() {
  const query = `
    SELECT 
        conname, 
        pg_get_constraintdef(c.oid) 
    FROM pg_constraint c 
    JOIN pg_class t ON c.conrelid = t.oid
    WHERE t.relname IN ('colleges', 'college_admin_profiles');
  `;
  const res = await pool.query(query);
  fs.writeFileSync('constraints.json', JSON.stringify(res.rows, null, 2));
  process.exit(0);
}
test();
