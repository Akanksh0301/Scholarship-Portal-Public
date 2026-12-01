import pool from './db.js';

async function testInsert() {
  try {
    console.log('--- Testing College Insertion ---');
    const res = await pool.query(
      `INSERT INTO colleges 
       (name, university, city, state, country, code, email_domain, type, website, address_line, pincode, is_verified) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, false) RETURNING id`,
      ['Test College', 'Test Uni', 'Test City', 'Test State', 'Test Country', 'TEST-001', 'test.edu', 'Private', 'http://test.com', 'Test Address', '123456']
    );
    console.log('✅ Inserted College ID:', res.rows[0].id);
    
    // Rollback test
    await pool.query('DELETE FROM colleges WHERE id = $1', [res.rows[0].id]);
    console.log('✅ Test record cleaned up');
  } catch (err) {
    console.error('❌ Insertion Test Failed:', err);
  } finally {
    process.exit();
  }
}

testInsert();
