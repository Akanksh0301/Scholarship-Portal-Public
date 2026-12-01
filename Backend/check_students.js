import pool from './db.js';
async function test() {
  const q = "SELECT id, name, role, email FROM students ORDER BY id DESC LIMIT 5;";
  const res = await pool.query(q);
  console.log('Students:', res.rows);
  process.exit(0);
}
test();
