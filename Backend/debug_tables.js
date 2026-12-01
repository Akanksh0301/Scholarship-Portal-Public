import pool from './db.js';

const checkData = async () => {
  try {
    console.log('--- 🔍 Checking Students Table ---');
    const students = await pool.query('SELECT id, name, email, role FROM students ORDER BY id DESC LIMIT 5');
    console.table(students.rows);

    console.log('\n--- 🔍 Checking Institution Profiles Table ---');
    const profiles = await pool.query('SELECT id, user_id, institution_name, admin_full_name FROM institution_profiles ORDER BY id DESC LIMIT 5');
    console.table(profiles.rows);

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkData();
