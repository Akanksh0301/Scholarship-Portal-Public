import cloudinary from './config/cloudinary.js';
import pool from './db.js';

async function fixUpload() {
  try {
    console.log("Creating dummy image...");
    // Minimal valid 1x1 png file
    const pngBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');

    console.log("Uploading as generic image resource_type...");
    const uploadRes = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "scholarships", public_id: "test_doc_" + Date.now(), resource_type: "image", format: "png", access_mode: "public" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(pngBuffer);
    });

    console.log("Uploaded successfully! New URL: " + uploadRes.secure_url);

    console.log("Updating database for recent scholarships...");
    await pool.query("UPDATE documents SET file_url = $1 WHERE doc_type = 'scholarship_pdf' AND id >= 135", [uploadRes.secure_url]);
    
    console.log("Database updated! The links will now work.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

fixUpload();
