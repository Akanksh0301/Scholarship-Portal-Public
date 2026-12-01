import pool from './db.js';

async function run() {
  try {
    const res = await pool.query("SELECT file_url FROM documents WHERE doc_type = 'scholarship_pdf' ORDER BY id DESC LIMIT 5");
    console.log(JSON.stringify(res.rows, null, 2));
  } catch (err) {
    console.error(err.message || err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

run();
