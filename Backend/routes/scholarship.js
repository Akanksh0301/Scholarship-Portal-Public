import express from 'express';
import multer from 'multer';
import pool from '../db.js';
import cloudinary from '../config/cloudinary.js';
import { Readable } from 'stream';
import recommendScholarships from '../utils/recommendation.js';

const router = express.Router();

// 1. Multer setup with memory storage
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// 2. Helper to upload buffer to Cloudinary
const uploadToCloudinary = (buffer, filename) => {
  return new Promise((resolve, reject) => {
    const isPdf = filename.toLowerCase().endsWith('.pdf');
    const ext = filename.split('.').pop();
    const baseName = filename.split('.')[0].replace(/[^a-zA-Z0-9]/g, '_');
    
    // Use 'image' resource type to bypass Cloudinary's Strict Delivery for 'raw' PDFs
    const publicId = baseName + "_" + Date.now();
    const resourceType = isPdf ? 'image' : 'auto';

    const stream = cloudinary.uploader.upload_stream(
      { 
        folder: "scholarships", 
        public_id: publicId,
        resource_type: resourceType,
        access_mode: "public" // Ensuring public access to prevent 401
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    // Convert buffer to readable stream and pipe to Cloudinary
    const readableStream = new Readable();
    readableStream.push(buffer);
    readableStream.push(null);
    readableStream.pipe(stream);
  });
};

// 3. POST /api/scholarships/create
router.post('/create', upload.single('file'), async (req, res) => {
  console.log('--- Scholarship Creation Started ---');
  console.log('Body:', req.body);
  
  const client = await pool.connect(); 
  
  try {
    const { 
      provider_id, title, type, description, amount, 
      number_of_students, disbursement_type, application_start, 
      application_deadline, status = 'pending' 
    } = req.body;

    // STEP 0: Check Provider Approval Status
    const providerCheck = await pool.query(
      "SELECT approval_status FROM students WHERE id = $1 AND role = 'provider'",
      [parseInt(provider_id)]
    );

    if (providerCheck.rows.length === 0 || providerCheck.rows[0].approval_status !== 'approved') {
      return res.status(403).json({ 
        error: "Access Denied: Your provider profile must be approved by an administrator before you can post scholarships." 
      });
    }

    // Parse JSON fields
    const tags = typeof req.body.tags === 'string' ? JSON.parse(req.body.tags || '[]') : (req.body.tags || []);
    const eligibility = typeof req.body.eligibility === 'string' ? JSON.parse(req.body.eligibility || '{}') : (req.body.eligibility || {});
    const requiredDocs = typeof req.body.required_documents === 'string' ? JSON.parse(req.body.required_documents || '[]') : (req.body.required_documents || []);
    const verification = typeof req.body.verification === 'string' ? JSON.parse(req.body.verification || '{}') : (req.body.verification || {});

    await client.query('BEGIN');
    console.log('Transaction started');

    // STEP 1: Insert into scholarships
    console.log('Inserting into scholarships...');
    const scholarshipRes = await client.query(`
      INSERT INTO scholarships (
        provider_id, title, type, description, amount, 
        number_of_students, disbursement_type, application_start, 
        application_deadline, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING id
    `, [
      parseInt(provider_id), title, type, description, parseFloat(amount), 
      parseInt(number_of_students), disbursement_type, application_start, 
      application_deadline, status
    ]);

    const scholarshipId = scholarshipRes.rows[0].id;
    console.log('Scholarship ID:', scholarshipId);

    // STEP 2: Insert Tags
    console.log('Inserting tags...');
    if (tags.length > 0) {
      for (const tag of tags) {
        await client.query(
          'INSERT INTO scholarship_tags (scholarship_id, tag) VALUES ($1, $2)',
          [scholarshipId, tag]
        );
      }
    }

    // STEP 3: Insert Eligibility
    console.log('Inserting eligibility...');
    await client.query(`
      INSERT INTO scholarship_eligibility (
        scholarship_id, min_percentage, min_cgpa, max_backlogs, gender, region, family_income
      ) VALUES ($1, $2, $3, $4, $5, $6, $7)
    `, [
      scholarshipId, 
      parseFloat(eligibility.min_percentage) || null, 
      parseFloat(eligibility.min_cgpa) || null, 
      parseInt(eligibility.max_backlogs) || 0,
      eligibility.gender || 'Any',
      eligibility.region || 'All India',
      parseFloat(eligibility.income_limit) || null
    ]);

    // STEP 4: Insert Required Documents
    console.log('Inserting required documents...');
    if (requiredDocs.length > 0) {
      for (const doc of requiredDocs) {
        await client.query(
          'INSERT INTO scholarship_required_documents (scholarship_id, document_name) VALUES ($1, $2)',
          [scholarshipId, doc]
        );
      }
    }

    // STEP 5 & 6: Handle File Upload
    if (req.file) {
      console.log('Uploading file to Cloudinary...');
      const cloudinaryResult = await uploadToCloudinary(req.file.buffer, req.file.originalname);
      const fileUrl = cloudinaryResult.secure_url;

      await client.query(`
        INSERT INTO documents (student_id, doc_type, file_url, related_table, related_id)
        VALUES ($1, $2, $3, $4, $5)
      `, [
        parseInt(provider_id), 'scholarship_pdf', fileUrl, 'scholarships', scholarshipId
      ]);
    }

    // STEP 7: Insert Verification Data
    console.log('Inserting verification data...');
    await client.query(`
      INSERT INTO scholarship_verification (scholarship_id, terms, is_verified)
      VALUES ($1, $2, $3)
    `, [
      scholarshipId, verification.terms || '', verification.is_verified || false
    ]);

    await client.query('COMMIT');
    console.log('✅ Transaction committed successfully');

    res.status(201).json({ 
      message: status === 'draft' ? "Scholarship saved as draft!" : "Scholarship submitted for approval!", 
      scholarshipId 
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Scholarship Creation Error:', error);
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
});

// 4. GET /api/scholarships/provider/:id
router.get('/provider/:id', async (req, res) => {
  const { id } = req.params;
  console.log(`--- Fetching Scholarships for Provider ID: ${id} ---`);
  try {
    const result = await pool.query(
      'SELECT * FROM scholarships WHERE provider_id = $1 ORDER BY created_at DESC',
      [parseInt(id)]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Fetch Provider Scholarships Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 5. PATCH /api/scholarships/:id/deadline
router.patch('/:id/deadline', async (req, res) => {
  try {
    const { id } = req.params;
    const { deadline } = req.body;
    
    await pool.query(
      'UPDATE scholarships SET application_deadline = $1 WHERE id = $2',
      [deadline, parseInt(id)]
    );
    
    res.json({ message: 'Deadline updated successfully' });
  } catch (error) {
    console.error('Update Deadline Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 6. GET /api/scholarships/admin/pending
router.get('/admin/pending', async (req, res) => {
  console.log('--- Fetching Pending Scholarships with Full Criteria ---');
  try {
    const result = await pool.query(`
      SELECT 
        s.*, 
        st.name as provider_name, 
        d.file_url as document_url,
        e.min_percentage, e.min_cgpa, e.max_backlogs, e.gender, e.region, e.family_income,
        COALESCE(JSON_AGG(DISTINCT tags.tag) FILTER (WHERE tags.tag IS NOT NULL), '[]') as tags,
        COALESCE(JSON_AGG(DISTINCT docs.document_name) FILTER (WHERE docs.document_name IS NOT NULL), '[]') as required_docs
      FROM scholarships s
      JOIN students st ON s.provider_id = st.id
      LEFT JOIN documents d ON d.related_table = 'scholarships' AND d.related_id = s.id AND d.doc_type = 'scholarship_pdf'
      LEFT JOIN scholarship_eligibility e ON s.id = e.scholarship_id
      LEFT JOIN scholarship_tags tags ON s.id = tags.scholarship_id
      LEFT JOIN scholarship_required_documents docs ON s.id = docs.scholarship_id
      WHERE s.status = 'pending'
      GROUP BY s.id, st.id, d.id, e.id
      ORDER BY s.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error('Admin Pending Fetch Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 7. PATCH /api/scholarships/:id/status
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, admin_feedback } = req.body;
    
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    await pool.query(
      'UPDATE scholarships SET status = $1, admin_feedback = $2 WHERE id = $3',
      [status, admin_feedback || null, parseInt(id)]
    );
    
    res.json({ message: `Scholarship ${status} successfully` });
  } catch (error) {
    console.error('Update Status Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 8. GET /api/scholarships/recommendations
// Returns personalized recommendations based on student profile
router.get('/recommendations', async (req, res) => {
  try {
    const { student_id } = req.query;

    if (!student_id) {
      console.log('No student_id provided, returning all approved scholarships');
      const result = await pool.query(`
        SELECT s.*, st.name as provider_name, e.min_percentage, e.min_cgpa, e.max_backlogs, e.gender, e.region, e.family_income
        FROM scholarships s 
        JOIN students st ON s.provider_id = st.id 
        LEFT JOIN scholarship_eligibility e ON s.id = e.scholarship_id
        WHERE s.status = $1 
        ORDER BY s.created_at DESC
      `, ['approved']);
      return res.json({ recommended: [], remaining: result.rows });
    }

    // 1. Fetch Student Data (Academic Performance, Income, Gender)
    const studentDataRes = await pool.query(`
      SELECT 
        sp.gender,
        ce.percentage as cgpa,
        id.family_income
      FROM students s
      LEFT JOIN student_profiles sp ON s.id = sp.student_id
      LEFT JOIN (
        SELECT student_id, percentage 
        FROM current_education 
        WHERE percentage IS NOT NULL 
        ORDER BY created_at DESC 
        LIMIT 1
      ) ce ON s.id = ce.student_id
      LEFT JOIN income_details id ON s.id = id.student_id
      WHERE s.id = $1
    `, [parseInt(student_id)]);

    const student = studentDataRes.rows[0] || {};
    // Note: backlogs and region are defaulted since they aren't in schema yet
    student.backlogs = 0; 
    student.region = 'All India';

    // 2. Fetch all approved scholarships (including eligibility)
    const scholarshipsRes = await pool.query(`
      SELECT 
        s.*, 
        st.name as provider_name,
        e.min_percentage, e.min_cgpa, e.max_backlogs, e.gender, e.region, e.family_income
      FROM scholarships s 
      JOIN students st ON s.provider_id = st.id 
      LEFT JOIN scholarship_eligibility e ON s.id = e.scholarship_id
      WHERE s.status = $1 
      ORDER BY s.created_at DESC
    `, ['approved']);

    const allScholarships = scholarshipsRes.rows;

    // 3. Apply Recommendation Logic
    const recommended = recommendScholarships(student, allScholarships);
    
    // 4. Separate Remaining (not in recommended)
    const recommendedIds = new Set(recommended.map(s => s.id));
    const remaining = allScholarships.filter(s => !recommendedIds.has(s.id));

    res.json({ recommended, remaining });
  } catch (error) {
    console.error('Fetch Recommendations Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 9. POST /api/scholarships/apply
router.post('/apply', async (req, res) => {
  const { student_id, scholarship_id } = req.body;
  if (!student_id || !scholarship_id) {
    return res.status(400).json({ error: "Missing student_id or scholarship_id" });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    console.log(`Apply process for student_id: ${student_id}, scholarship_id: ${scholarship_id}`);
    
    // 1. Get the student's college from current_education
    const courseRes = await client.query(
      "SELECT college_name FROM current_education WHERE student_id = $1 ORDER BY created_at DESC LIMIT 1",
      [parseInt(student_id)]
    );

    if (courseRes.rows.length === 0) {
      console.log('No educational profile found for student');
      return res.status(400).json({ error: "Please complete your educational profile (Current Course) first. Your college name is required for institutional verification." });
    }

    const collegeName = courseRes.rows[0].college_name;
    console.log(`Student College Name: ${collegeName}`);

    // 2. Find the institution_id that matches this college name
    const instRes = await client.query(
      "SELECT id FROM institution_profiles WHERE institution_name ILIKE $1 AND verification_status = 'approved' LIMIT 1",
      [collegeName]
    );

    if (instRes.rows.length === 0) {
      console.log(`Match Failed: College '${collegeName}' not found in approved institution_profiles`);
      return res.status(400).json({ error: `Your college (${collegeName}) is not yet registered or verified on this platform. Please contact your college administrator.` });
    }

    const institutionId = instRes.rows[0].id;
    console.log(`Matched Institution ID: ${institutionId}`);

    // 3. Create the application (with duplicate check)
    const checkDup = await client.query(
      "SELECT id FROM scholarship_applications WHERE student_id = $1 AND scholarship_id = $2",
      [parseInt(student_id), parseInt(scholarship_id)]
    );

    if (checkDup.rows.length > 0) {
      return res.status(400).json({ error: "You have already applied for this scholarship." });
    }

    await client.query(
      `INSERT INTO scholarship_applications (student_id, scholarship_id, institution_id, status)
       VALUES ($1, $2, $3, 'pending')`,
      [parseInt(student_id), parseInt(scholarship_id), institutionId]
    );

    await client.query('COMMIT');
    console.log('✅ Application successfully created');
    res.json({ message: "Application submitted successfully! Your college admin will now review your profile." });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Apply Error:", err);
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

export default router;
