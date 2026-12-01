import pool from './db.js';

async function checkDocs() {
  try {
    const res = await pool.query("SELECT id, file_url FROM documents WHERE doc_type = 'scholarship_pdf' ORDER BY id DESC LIMIT 5");
    console.log(res.rows);
  } catch(e) {
    console.error(e);
  }
  process.exit();
}
checkDocs();
