import pool from './db.js';

async function restoreDocs() {
  const cloudName = process.env.CLOUD_NAME || '<your-cloud-name>';
  const data = [
    { id: 145, url: `https://res.cloudinary.com/${cloudName}/raw/upload/example_document_1.pdf` },
    { id: 140, url: `https://res.cloudinary.com/${cloudName}/raw/upload/example_document_2.pdf` },
    { id: 139, url: `https://res.cloudinary.com/${cloudName}/raw/upload/example_document_3.pdf` },
    { id: 137, url: `https://res.cloudinary.com/${cloudName}/raw/upload/example_document_4.pdf` },
    { id: 136, url: `https://res.cloudinary.com/${cloudName}/raw/upload/example_document_5.pdf` }
  ];

  try {
    for (const item of data) {
      await pool.query("UPDATE documents SET file_url = $1 WHERE id = $2", [item.url, item.id]);
    }
    console.log("Restored original URLs");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
restoreDocs();
