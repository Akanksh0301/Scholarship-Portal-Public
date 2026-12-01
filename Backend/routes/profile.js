import express from "express";
import pool from "../db.js";

const router = express.Router();

// Helper to convert 'Yes'/'No' to boolean
const toBool = (val) => val === 'Yes' || val === true;

// Helper to convert boolean to 'Yes'/'No'
const fromBool = (val) => val ? 'Yes' : 'No';

// 0. Fetch Profile API
router.get("/:student_id", async (req, res) => {
    try {
        const { student_id } = req.params;

        // 1. Basic Info
        const studentRes = await pool.query("SELECT name, email, phone, onboarding_completed FROM students WHERE id = $1", [student_id]);
        if (studentRes.rows.length === 0) return res.status(404).json({ error: "Student not found" });
        const student = studentRes.rows[0];

        // 2. Profile Details
        const profileRes = await pool.query("SELECT * FROM student_profiles WHERE student_id = $1", [student_id]);
        const profile = profileRes.rows[0] || {};

        // 3. Family Details
        const familyRes = await pool.query("SELECT * FROM family_details WHERE student_id = $1", [student_id]);
        const family = familyRes.rows[0] || {};

        // 4. Income Details
        const incomeRes = await pool.query("SELECT * FROM income_details WHERE student_id = $1", [student_id]);
        const income = incomeRes.rows[0] || {};

        // 5. Current Education
        const currentEduRes = await pool.query("SELECT * FROM current_education WHERE student_id = $1", [student_id]);
        
        // 6. Past Education
        const pastEduRes = await pool.query("SELECT * FROM past_education WHERE student_id = $1", [student_id]);

        // Aggregate data for frontend
        const data = {
            studentId: student_id,
            fullName: student.name,
            email: student.email,
            mobile: student.phone,
            onboardingCompleted: student.onboarding_completed,
            personal: {
                dob: profile.dob,
                age: profile.age,
                gender: profile.gender,
                maritalStatus: profile.marital_status,
                address: profile.address,
                parentMobile: profile.guardian_mobile,
                category: profile.category,
                subCategory: profile.sub_category,
                hasDomicile: fromBool(profile.domicile),
                domicileCertNo: profile.domicile_certificate_number,
                isSalaried: fromBool(profile.is_salaried),
                isDisabled: fromBool(profile.disability_status),
                familyIncome: income.family_income,
                incomeCertNo: income.income_certificate_number,
                attendance_percentage: profile.attendance_percentage || 0,
                dropout_risk: profile.dropout_risk || 0,
                risk_level: profile.risk_level || 'LOW'
            },
            other: {
                fatherAlive: fromBool(family.father_alive),
                fatherName: family.father_name,
                fatherOccupation: family.father_occupation,
                fatherSalaried: fromBool(family.father_salaried),
                motherAlive: fromBool(family.mother_alive),
                motherName: family.mother_name,
                motherOccupation: family.mother_occupation,
                motherSalaried: fromBool(family.mother_salaried)
            },
            currentCourseList: currentEduRes.rows.map(r => ({
                id: r.id,
                level: r.qualification_level,
                stream: r.stream,
                college: r.college_name,
                year: r.year_of_study,
                status: r.status ? r.status.charAt(0).toUpperCase() + r.status.slice(1) : '',
                feesPaid: r.fees_paid,
                percentage: r.percentage,
                resultStatus: r.result
            })),
            pastQualificationList: pastEduRes.rows.map(r => ({
                id: r.id,
                level: r.qualification_level,
                college: r.school_name,
                percentage: r.percentage
            }))
        };

        res.json(data);
    } catch (err) {
        console.error("Fetch Profile Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// A. Personal Details API
router.post("/personal", async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const { 
            student_id, fullName, email, mobile, dob, age, gender, parentMobile, maritalStatus, 
            address, category, subCategory, hasDomicile, domicileCertNo, isSalaried, isDisabled 
        } = req.body;
        
        // 1. Update students table (name and phone)
        await client.query(
            `UPDATE students SET name = $1, phone = $2 WHERE id = $3`,
            [fullName, mobile, student_id]
        );

        // 2. Insert/Update student_profiles
        const result = await client.query(
            `INSERT INTO student_profiles (
                student_id, dob, age, gender, marital_status, address, 
                guardian_mobile, category, sub_category, domicile, 
                domicile_certificate_number, is_salaried, disability_status
            )
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
             ON CONFLICT (student_id) DO UPDATE SET
                dob = $2, age = $3, gender = $4, marital_status = $5, address = $6, 
                guardian_mobile = $7, category = $8, sub_category = $9, domicile = $10, 
                domicile_certificate_number = $11, is_salaried = $12, disability_status = $13
             RETURNING *`,
            [
                student_id, dob, age, gender, maritalStatus, address, 
                parentMobile, category, subCategory, toBool(hasDomicile), 
                domicileCertNo, toBool(isSalaried), toBool(isDisabled)
            ]
        );
        await client.query('COMMIT');
        res.json({ message: "Personal details saved", data: result.rows[0] });
    } catch (err) {
        await client.query('ROLLBACK');
        console.error("Personal Error:", err);
        res.status(500).json({ error: err.message });
    } finally {
        client.release();
    }
});

// B. Family Details API
router.post("/family", async (req, res) => {
    try {
        const { student_id, fatherAlive, fatherName, fatherOccupation, fatherSalaried, motherAlive, motherName, motherOccupation, motherSalaried } = req.body;
        const result = await pool.query(
            `INSERT INTO family_details (student_id, father_alive, father_name, father_occupation, father_salaried, mother_alive, mother_name, mother_occupation, mother_salaried)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             ON CONFLICT (student_id) DO UPDATE SET
             father_alive = $2, father_name = $3, father_occupation = $4, father_salaried = $5, mother_alive = $6, mother_name = $7, mother_occupation = $8, mother_salaried = $9
             RETURNING *`,
            [student_id, toBool(fatherAlive), fatherName, fatherOccupation, toBool(fatherSalaried), toBool(motherAlive), motherName, motherOccupation, toBool(motherSalaried)]
        );
        res.json({ message: "Family details saved", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// C. Income Details API
router.post("/income", async (req, res) => {
    try {
        const { student_id, familyIncome, incomeCertNo } = req.body;
        const result = await pool.query(
            `INSERT INTO income_details (student_id, family_income, income_certificate_number)
             VALUES ($1, $2, $3)
             ON CONFLICT (student_id) DO UPDATE SET
             family_income = $2, income_certificate_number = $3
             RETURNING *`,
            [student_id, familyIncome, incomeCertNo]
        );
        res.json({ message: "Income details saved", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// D. Current Course API (Single) - Keep for compatibility
router.post("/current-course", async (req, res) => {
    try {
        const { student_id, level, stream, college, year, status, feesPaid, percentage, resultStatus } = req.body;
        const feesPaidInt = feesPaid ? parseInt(feesPaid) : null;
        const percentageNum = percentage ? parseFloat(percentage) : null;
        const normalizedStatus = status ? status.toLowerCase() : null;

        const result = await pool.query(
            `INSERT INTO current_education (student_id, qualification_level, stream, college_name, year_of_study, status, fees_paid, percentage, result)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             RETURNING *`,
            [student_id, level, stream, college, year, normalizedStatus, feesPaidInt, percentageNum, resultStatus]
        );
        res.json({ message: "Course added", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// D2. Current Course List Update (Replaces all)
router.post("/current-course-list", async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const { student_id, courses } = req.body;
        
        // Delete existing
        await client.query("DELETE FROM current_education WHERE student_id = $1", [student_id]);
        
        // Insert new ones
        const savedRecords = [];
        for (const course of courses) {
            const { level, stream, college, year, status, feesPaid, percentage, resultStatus } = course;
            const res = await client.query(
                `INSERT INTO current_education (student_id, qualification_level, stream, college_name, year_of_study, status, fees_paid, percentage, result)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                 RETURNING *`,
                [student_id, level, stream, college, year, status ? status.toLowerCase() : null, feesPaid ? parseInt(feesPaid) : null, percentage ? parseFloat(percentage) : null, resultStatus]
            );
            savedRecords.push(res.rows[0]);
        }
        
        await client.query('COMMIT');
        res.json({ message: "Current education updated", data: savedRecords });
    } catch (err) {
        await client.query('ROLLBACK');
        res.status(500).json({ error: err.message });
    } finally {
        client.release();
    }
});

// 5. Past Education API (Single) - Keep for compatibility
router.post('/past-education', async (req, res) => {
    try {
        const { student_id, level, college, percentage } = req.body;
        const result = await pool.query(
            "INSERT INTO past_education (student_id, qualification_level, school_name, percentage) VALUES ($1, $2, $3, $4) RETURNING *",
            [student_id, level, college, parseFloat(percentage) || 0]
        );
        res.json({ message: "Past education added", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 52. Past Education List Update (Replaces all)
router.post('/past-education-list', async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const { student_id, qualifications } = req.body;
        
        // Delete existing
        await client.query("DELETE FROM past_education WHERE student_id = $1", [student_id]);
        
        // Insert new ones
        const savedRecords = [];
        for (const qual of qualifications) {
            const { level, college, percentage } = qual;
            const res = await client.query(
                "INSERT INTO past_education (student_id, qualification_level, school_name, percentage) VALUES ($1, $2, $3, $4) RETURNING *",
                [student_id, level, college, parseFloat(percentage) || 0]
            );
            savedRecords.push(res.rows[0]);
        }
        
        await client.query('COMMIT');
        res.json({ message: "Past education updated", data: savedRecords });
    } catch (err) {
        await client.query('ROLLBACK');
        res.status(500).json({ error: err.message });
    } finally {
        client.release();
    }
});

// F. Final Profile Completion API
router.post("/complete", async (req, res) => {
    try {
        const { student_id } = req.body;
        const result = await pool.query(
            `UPDATE students SET onboarding_completed = true WHERE id = $1 RETURNING *`,
            [student_id]
        );
        res.json({ message: "Profile finalized successfully", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
