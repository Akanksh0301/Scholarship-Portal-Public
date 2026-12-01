import pool from './db.js';

async function testDocumentInsert() {
  try {
    console.log('--- Testing Documents Insertion ---');
    const res = await pool.query(
      `INSERT INTO documents (student_id, doc_type, file_url, related_table, related_id) 
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [1, 'test_doc', 'http://test.url', 'colleges', 1]
    );
    console.log('✅ Inserted Document ID:', res.rows[0].id);
    
    // Cleanup
    await pool.query('DELETE FROM documents WHERE id = $1', [res.rows[0].id]);
    console.log('✅ Test record cleaned up');
  } catch (err) {
    console.error('❌ Document Insertion Test Failed:', err);
  } finally {
    process.exit();
  }
}

testDocumentInsert();
