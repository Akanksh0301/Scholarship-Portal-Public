import pool from './db.js';
async function test() {
  const query = "SELECT id, name FROM colleges;";
  const res = await pool.query(query);
  console.log('Colleges:', res.rows);
  const q2 = "SELECT id, student_id FROM college_admin_profiles;";
  const r2 = await pool.query(q2);
  console.log('Profiles:', r2.rows);
  process.exit(0);
}
test();
