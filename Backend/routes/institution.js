import express from "express";
import pool from "../db.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post(
  "/onboarding",
  upload.fields([
    { name: "idProof", maxCount: 1 },
    { name: "authLetter", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      console.log('--- 🛡️ Starting Institution Onboarding Transaction (New Schema) ---');
      
      const {
        student_id,
        name,
        university,
        city,
        state,
        country,
        code,
        email_domain,
        type,
        website,
        admin_name,
        designation,
        employee_id,
        official_email,
        address_line,
        pincode,
      } = req.body;

      if (!student_id) {
        return res.status(400).json({ error: "Student ID missing" });
      }

      const parsedUserId = parseInt(student_id);

      // Verify user existence and role
      const userRes = await pool.query("SELECT role FROM students WHERE id = $1", [parsedUserId]);
      if (userRes.rows.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }
      if (userRes.rows[0].role !== "institution_admin") {
        return res.status(403).json({ error: "Unauthorized role" });
      }

      const client = await pool.connect();
      try {
        await client.query('BEGIN');

        // Insert into institution_profiles
        const insertProfile = await client.query(
          `INSERT INTO institution_profiles 
           (user_id, institution_name, affiliated_university, city, state, country, college_code, official_email_domain, institution_type, website_url, admin_full_name, designation, employee_id, official_email, street_address, pincode, onboarding_completed, verification_status) 
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, true, 'pending') RETURNING id`,
          [
            parsedUserId, 
            name, 
            university, 
            city, 
            state, 
            country, 
            code || null, 
            email_domain || null, 
            type, 
            website, 
            admin_name, 
            designation, 
            employee_id || null, 
            official_email, 
            address_line, 
            pincode
          ]
        );

        const institutionId = insertProfile.rows[0].id;

        // Handle Files
        const files = req.files;
        if (files?.idProof) {
          await client.query(
            "INSERT INTO institution_documents (institution_id, doc_type, file_name, file_url) VALUES ($1, $2, $3, $4)",
            [institutionId, "admin_id_proof", files.idProof[0].originalname, files.idProof[0].path]
          );
        }

        if (files?.authLetter) {
          await client.query(
            "INSERT INTO institution_documents (institution_id, doc_type, file_name, file_url) VALUES ($1, $2, $3, $4)",
            [institutionId, "college_auth_letter", files.authLetter[0].originalname, files.authLetter[0].path]
          );
        }

        // Update students table: Sync name, email, onboarding status and approval status
        await client.query(
          `UPDATE students 
           SET name = $1, email = $2, onboarding_completed = true, approval_status = 'pending' 
           WHERE id = $3`,
          [admin_name, official_email, parsedUserId]
        );

        await client.query('COMMIT');
        res.status(200).json({ message: "Institution profile submitted for verification." });
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    } catch (err) {
      console.error('❌ Onboarding Error:', err);
      res.status(500).json({ error: "Failed to submit onboarding form.", details: err.message });
    }
  }
);

// 1. GET /api/institution_admin/admin/pending
router.get('/admin/pending', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT 
                ip.user_id as student_id, ip.admin_full_name as admin_name, ip.official_email, ip.designation, ip.employee_id,
                ip.id as institution_id, ip.institution_name as college_name, ip.affiliated_university as university, ip.college_code as code, ip.official_email_domain as email_domain, ip.city, ip.state, ip.website_url as website,
                MAX(CASE WHEN idoc.doc_type = 'admin_id_proof' THEN idoc.file_url END) as id_proof_doc,
                MAX(CASE WHEN idoc.doc_type = 'college_auth_letter' THEN idoc.file_url END) as auth_letter_doc
            FROM institution_profiles ip
            LEFT JOIN institution_documents idoc ON ip.id = idoc.institution_id
            WHERE ip.verification_status = 'pending'
            GROUP BY ip.id
            ORDER BY ip.created_at DESC
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. PATCH /api/institution_admin/:id/approval
router.patch('/:id/approval', async (req, res) => {
    const client = await pool.connect();
    try {
        const { id } = req.params; // student_id/user_id
        const { status, feedback } = req.body;
        
        await client.query('BEGIN');

        // Update students table
        await client.query(
            "UPDATE students SET approval_status = $1, approval_feedback = $2 WHERE id = $3",
            [status, feedback || null, parseInt(id)]
        );

        // Update institution_profiles table
        await client.query(
            "UPDATE institution_profiles SET verification_status = $1 WHERE user_id = $2",
            [status, parseInt(id)]
        );

        await client.query('COMMIT');
        res.json({ message: `Institution Admin ${status} successfully` });
    } catch (err) {
        await client.query('ROLLBACK');
        console.error('❌ Approval Error:', err);
        res.status(500).json({ error: err.message });
    } finally {
        client.release();
    }
});

// 3. GET /api/institution_admin/:id/status
router.get('/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT verification_status as approval_status, admin_full_name, approval_feedback FROM institution_profiles WHERE user_id = $1",
            [parseInt(id)]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: "Profile not found" });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. GET /api/institution_admin/:id/profile
router.get('/:id/profile', async (req, res) => {
    try {
        const { id } = req.params; // user_id / student_id
        const result = await pool.query(`
            SELECT 
                ip.*,
                MAX(CASE WHEN idoc.doc_type = 'admin_id_proof' THEN idoc.file_url END) as id_proof_url,
                MAX(CASE WHEN idoc.doc_type = 'college_auth_letter' THEN idoc.file_url END) as auth_letter_url,
                (SELECT COUNT(DISTINCT student_id) FROM current_education WHERE college_name = ip.institution_name) as enrolled_count
            FROM institution_profiles ip
            LEFT JOIN institution_documents idoc ON ip.id = idoc.institution_id
            WHERE ip.user_id = $1
            GROUP BY ip.id
        `, [parseInt(id)]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Institution profile not found for this user." });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error('❌ Profile Fetch Error:', err);
        res.status(500).json({ error: "Internal Server Error", details: err.message });
    }
});
// 5. GET /api/institution_admin/:id/applications (id is user_id of admin)
router.get('/:id/applications', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Find institution_id
        const instRes = await pool.query("SELECT id FROM institution_profiles WHERE user_id = $1", [parseInt(id)]);
        if (instRes.rows.length === 0) return res.status(404).json({ error: "Institution not found" });
        const institutionId = instRes.rows[0].id;

        const result = await pool.query(`
            SELECT 
                sa.id as application_id, sa.status as application_status, sa.created_at,
                s.id as student_id, s.name as student_name, s.email as student_email,
                sch.title as scholarship_title, sch.amount as scholarship_amount
            FROM scholarship_applications sa
            JOIN students s ON sa.student_id = s.id
            JOIN scholarships sch ON sa.scholarship_id = sch.id
            WHERE sa.institution_id = $1
            ORDER BY sa.created_at DESC
        `, [institutionId]);

        res.json(result.rows);
    } catch (err) {
        console.error('❌ Applications Fetch Error:', err);
        res.status(500).json({ error: err.message });
    }
});

// 6. GET /api/institution_admin/student/:id/full-profile
router.get('/student/:id/full-profile', async (req, res) => {
    try {
        const { id } = req.params;
        const studentId = parseInt(id);

        const personal = await pool.query("SELECT * FROM student_profiles WHERE student_id = $1", [studentId]);
        const family = await pool.query("SELECT * FROM family_details WHERE student_id = $1", [studentId]);
        const income = await pool.query("SELECT * FROM income_details WHERE student_id = $1", [studentId]);
        const currentEdu = await pool.query("SELECT * FROM current_education WHERE student_id = $1 ORDER BY created_at DESC", [studentId]);
        const pastEdu = await pool.query("SELECT * FROM past_education WHERE student_id = $1", [studentId]);
        const docs = await pool.query("SELECT * FROM documents WHERE student_id = $1", [studentId]);
        const student = await pool.query("SELECT id, name, email, phone FROM students WHERE id = $1", [studentId]);

        res.json({
            student: student.rows[0],
            personal: personal.rows[0],
            family: family.rows[0],
            income: income.rows[0],
            currentEducation: currentEdu.rows,
            pastEducation: pastEdu.rows,
            documents: docs.rows
        });
    } catch (err) {
        console.error('❌ Full Profile Fetch Error:', err);
        res.status(500).json({ error: err.message });
    }
});

// 7. PATCH /api/institution_admin/application/:id/status
router.patch('/application/:id/status', async (req, res) => {
    const client = await pool.connect();
    try {
        const { id } = req.params;
        const { status, attendancePercentage } = req.body;
        
        await client.query('BEGIN');

        // 1. Update application status
        const appRes = await client.query(
            "UPDATE scholarship_applications SET status = $1 WHERE id = $2 RETURNING student_id", 
            [status, parseInt(id)]
        );

        if (appRes.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ error: "Application not found" });
        }

        const studentId = appRes.rows[0].student_id;

        // 2. Update student attendance if provided and valid
        if (attendancePercentage !== undefined && attendancePercentage !== null && attendancePercentage !== '') {
            const parsedAttendance = parseFloat(attendancePercentage);
            if (!isNaN(parsedAttendance)) {
                await client.query(
                    "UPDATE student_profiles SET attendance_percentage = $1 WHERE student_id = $2",
                    [parsedAttendance, studentId]
                );
            }
        }

        await client.query('COMMIT');

        // --- 🤖 ML Dropout Risk Prediction (Async/Background-ish) ---
        try {
            // Fetch student features for the model
            const studentFeatures = await pool.query(`
                SELECT 
                    sp.disability_status, 
                    sp.attendance_percentage,
                    COALESCE(id.family_income, 0) as family_income,
                    COALESCE((SELECT percentage FROM current_education WHERE student_id = $1 ORDER BY created_at DESC LIMIT 1), 0) as cgpa
                FROM student_profiles sp
                LEFT JOIN income_details id ON sp.student_id = id.student_id
                WHERE sp.student_id = $1
            `, [studentId]);

            const profile = studentFeatures.rows[0];
            if (profile) {
                // Call Python ML API
                const mlResponse = await fetch('http://localhost:5000/predict', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        disability_status: profile.disability_status || false,
                        attendance_percentage: profile.attendance_percentage || 0,
                        family_income: profile.family_income || 0,
                        cgpa: profile.cgpa || 0
                    })
                });

                if (mlResponse.ok) {
                    const { risk } = await mlResponse.json();
                    
                    // Convert risk to level
                    let level = 'LOW';
                    if (risk > 0.7) level = 'HIGH';
                    else if (risk >= 0.3) level = 'MEDIUM';

                    // Save in DB
                    await pool.query(
                        "UPDATE student_profiles SET dropout_risk = $1, risk_level = $2 WHERE student_id = $3",
                        [risk, level, studentId]
                    );
                    
                    console.log(`✅ Risk Prediction Success: ${level} (${risk}) for student ${studentId}`);
                } else {
                    console.error("❌ ML API Error:", mlResponse.statusText);
                }
            }
        } catch (mlErr) {
            console.error("❌ Dropout Risk Prediction Failed:", mlErr.message);
            // We don't fail the request if ML fails
        }

        res.json({ message: `Application ${status} updated successfully` });
    } catch (err) {
        await client.query('ROLLBACK');
        console.error('❌ Status Update Error:', err);
        res.status(500).json({ error: err.message });
    } finally {
        client.release();
    }
});

export default router;
