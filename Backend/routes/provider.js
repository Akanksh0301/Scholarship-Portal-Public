import express from 'express';
import pool from '../db.js';
const router = express.Router();

// 1. Save Provider Profile (Organization Details)
router.post('/profile', async (req, res) => {
    try {
        const { student_id, organization_name, organization_type, website_url, registration_number, description } = req.body;
        console.log("Provider Profile Payload:", req.body);

        const result = await pool.query(
            `INSERT INTO provider_profiles (student_id, organization_name, organization_type, website_url, registration_number, description)
             VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (student_id) DO UPDATE SET
                organization_name = EXCLUDED.organization_name,
                organization_type = EXCLUDED.organization_type,
                website_url = EXCLUDED.website_url,
                registration_number = EXCLUDED.registration_number,
                description = EXCLUDED.description
             RETURNING *`,
            [student_id, organization_name, organization_type, website_url, registration_number, description]
        );
        res.json({ message: "Organization details saved", data: result.rows[0] });
    } catch (err) {
        console.error("Provider Profile Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 2. Save Provider Contact Info
router.post('/contact', async (req, res) => {
    try {
        const { student_id, contact_name, designation, email, phone } = req.body;
        const result = await pool.query(
            `INSERT INTO provider_contacts (student_id, contact_name, designation, email, phone)
             VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (student_id) DO UPDATE SET
                contact_name = EXCLUDED.contact_name,
                designation = EXCLUDED.designation,
                email = EXCLUDED.email,
                phone = EXCLUDED.phone
             RETURNING *`,
            [student_id, contact_name, designation, email, phone]
        );
        res.json({ message: "Contact details saved", data: result.rows[0] });
    } catch (err) {
        console.error("Provider Contact Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 3. Save Provider Address
router.post('/address', async (req, res) => {
    try {
        const { student_id, address_line, city, state, postal_code, country } = req.body;
        const result = await pool.query(
            `INSERT INTO provider_addresses (student_id, address_line, city, state, postal_code, country)
             VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (student_id) DO UPDATE SET
                address_line = EXCLUDED.address_line,
                city = EXCLUDED.city,
                state = EXCLUDED.state,
                postal_code = EXCLUDED.postal_code,
                country = EXCLUDED.country
             RETURNING *`,
            [student_id, address_line, city, state, postal_code, country]
        );
        res.json({ message: "Address details saved", data: result.rows[0] });
    } catch (err) {
        console.error("Provider Address Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 4. GET /api/provider/admin/pending
router.get('/admin/pending', async (req, res) => {
    console.log("--- Fetching Pending Providers for Admin ---");
    try {
        const result = await pool.query(`
            SELECT 
                s.id, s.name, s.email, s.phone, s.approval_status, s.approval_feedback,
                p.organization_name, p.organization_type, p.website_url, p.registration_number, p.description,
                c.contact_name, c.designation, c.email as contact_email, c.phone as contact_phone,
                a.address_line, a.city, a.state, a.postal_code, a.country,
                d.file_url as verification_doc
            FROM students s
            LEFT JOIN provider_profiles p ON s.id = p.student_id
            LEFT JOIN provider_contacts c ON s.id = c.student_id
            LEFT JOIN provider_addresses a ON s.id = a.student_id
            LEFT JOIN documents d ON s.id = d.student_id AND d.doc_type = 'provider_verification'
            WHERE s.role = 'provider' AND s.approval_status = 'pending'
            ORDER BY s.id DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error("Fetch Pending Providers Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 5. PATCH /api/provider/:id/approval
router.patch('/:id/approval', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, feedback } = req.body;
        
        if (!['approved', 'rejected', 'pending'].includes(status)) {
            return res.status(400).json({ error: "Invalid status" });
        }

        await pool.query(
            "UPDATE students SET approval_status = $1, approval_feedback = $2 WHERE id = $3",
            [status, feedback || null, parseInt(id)]
        );
        
        res.json({ message: `Provider ${status} successfully` });
    } catch (err) {
        console.error("Update Provider Approval Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 6. GET /api/provider/:id/status
router.get('/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT approval_status, approval_feedback FROM students WHERE id = $1",
            [parseInt(id)]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: "Provider not found" });
        res.json(result.rows[0]);
    } catch (err) {
        console.error("Fetch Provider Status Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 7. GET /api/provider/:id/applications
router.get('/:id/applications', async (req, res) => {
    try {
        const { id } = req.params; // student_id of the provider
        
        const result = await pool.query(`
            SELECT 
                sa.id as application_id, sa.status as application_status, sa.created_at as applied_at,
                s.id as student_id, s.name as student_name, s.email as student_email, s.phone as student_phone,
                sp.gender, sp.dob, sp.address, sp.attendance_percentage, sp.dropout_risk, sp.risk_level,
                sch.id as scholarship_id, sch.title as scholarship_title, sch.amount as scholarship_amount,
                idoc.file_url as student_image
            FROM scholarship_applications sa
            JOIN scholarships sch ON sa.scholarship_id = sch.id
            JOIN students s ON sa.student_id = s.id
            LEFT JOIN student_profiles sp ON s.id = sp.student_id
            LEFT JOIN documents idoc ON s.id = idoc.student_id AND idoc.doc_type = 'profile_picture'
            WHERE sch.provider_id = $1
            ORDER BY 
                CASE 
                    WHEN sp.risk_level = 'HIGH' THEN 1
                    WHEN sp.risk_level = 'MEDIUM' THEN 2
                    WHEN sp.risk_level = 'LOW' THEN 3
                    ELSE 4
                END ASC,
                sa.created_at DESC
        `, [parseInt(id)]);
        
        res.json(result.rows);
    } catch (err) {
        console.error("Fetch Provider Applications Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 8. PATCH /api/provider/application/:id/status
router.patch('/application/:id/status', async (req, res) => {
    try {
        const { id } = req.params; // application_id
        const { status } = req.body;
        
        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ error: "Invalid status for provider" });
        }

        await pool.query(
            "UPDATE scholarship_applications SET status = $1 WHERE id = $2",
            [status, parseInt(id)]
        );
        
        res.json({ message: `Application ${status} successfully` });
    } catch (err) {
        console.error("Update Application Status Error:", err);
        res.status(500).json({ error: err.message });
    }
});

export default router;
