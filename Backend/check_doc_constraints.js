import pool from './db.js';
async function test() {
  const query = `
    SELECT 
        conname, 
        pg_get_constraintdef(c.oid) 
    FROM pg_constraint c 
    JOIN pg_class t ON c.conrelid = t.oid
    WHERE t.relname = 'documents';
  `;
  const res = await pool.query(query);
  console.dir(res.rows, { depth: null });
  process.exit(0);
}
test();
