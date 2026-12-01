import pool from '../db.js';

const checkData = async () => {
  try {
    const res = await pool.query(`
      SELECT * FROM scholarship_eligibility ORDER BY id DESC LIMIT 5;
    `);
    console.log('Recent Eligibility Records:');
    console.table(res.rows);
  } catch (error) {
    console.error('Error checking data:', error);
  } finally {
    process.exit();
  }
};

checkData();
