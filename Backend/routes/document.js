import express from "express";
import upload from "../middleware/upload.js";
import pool from "../db.js";

const router = express.Router();

// upload single file
router.post("/upload", upload.single("file"), async (req, res) => {
    try {
        const { student_id, doc_type, related_table, related_id } = req.body;
        const fileUrl = req.file.path;

        await pool.query(
            `INSERT INTO documents (student_id, doc_type, file_url, related_table, related_id)
             VALUES ($1, $2, $3, $4, $5)`,
            [parseInt(student_id), doc_type, fileUrl, related_table, parseInt(related_id) || null]
        );

        res.json({ message: "File uploaded successfully", url: fileUrl });
    } catch (err) {
        console.error("Upload Error:", err);
        res.status(500).json({ error: err.message });
    }
});

export default router;