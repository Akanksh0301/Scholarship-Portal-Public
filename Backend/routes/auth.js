import express from "express";
import pool from "../db.js";

const router = express.Router();

// 1. Signup API
router.post("/signup", async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;
        
        // Check if user already exists
        const existing = await pool.query("SELECT * FROM students WHERE email = $1", [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ error: "User already exists with this email" });
        }

        const result = await pool.query(
            `INSERT INTO students (name, email, phone, password, role, onboarding_completed, approval_status)
             VALUES ($1, $2, $3, $4, $5, false, 'pending')
             RETURNING id, name, email, role, onboarding_completed, approval_status, approval_feedback`,
            [name, email, phone, password, role || 'student']
        );
        res.json({ message: "Signup successful", user: result.rows[0] });
    } catch (err) {
        console.error("Signup Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 2. Login API
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await pool.query(
            "SELECT id, name, email, role, onboarding_completed, approval_status, approval_feedback FROM students WHERE email = $1 AND password = $2",
            [email, password]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        res.json({ message: "Login successful", user: result.rows[0] });
    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 3. Complete Onboarding API
router.patch("/complete-onboarding", async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) return res.status(400).json({ error: "User ID required" });

        await pool.query(
            "UPDATE students SET onboarding_completed = true WHERE id = $1",
            [userId]
        );
        res.json({ message: "Onboarding completed successfully" });
    } catch (err) {
        console.error("Onboarding Completion Error:", err);
        res.status(500).json({ error: err.message });
    }
});

export default router;
