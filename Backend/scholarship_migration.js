import pool from './db.js';

const migration = async () => {
  try {
    console.log('--- Scholarship Migration Started ---');

    // 1. Scholarships Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS scholarships (
        id SERIAL PRIMARY KEY,
        provider_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        type VARCHAR(50),
        description TEXT,
        amount NUMERIC,
        number_of_students INTEGER,
        disbursement_type VARCHAR(50),
        application_start DATE,
        application_deadline DATE,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Scholarships table created');

    // 2. Scholarship Tags
    await pool.query(`
      CREATE TABLE IF NOT EXISTS scholarship_tags (
        id SERIAL PRIMARY KEY,
        scholarship_id INTEGER REFERENCES scholarships(id) ON DELETE CASCADE,
        tag VARCHAR(50)
      )
    `);
    console.log('✅ Scholarship Tags table created');

    // 3. Scholarship Eligibility
    await pool.query(`
      CREATE TABLE IF NOT EXISTS scholarship_eligibility (
        id SERIAL PRIMARY KEY,
        scholarship_id INTEGER REFERENCES scholarships(id) ON DELETE CASCADE,
        min_percentage NUMERIC,
        min_cgpa NUMERIC,
        max_backlogs INTEGER,
        gender VARCHAR(20),
        region VARCHAR(100)
      )
    `);
    console.log('✅ Scholarship Eligibility table created');

    // 4. Scholarship Required Documents
    await pool.query(`
      CREATE TABLE IF NOT EXISTS scholarship_required_documents (
        id SERIAL PRIMARY KEY,
        scholarship_id INTEGER REFERENCES scholarships(id) ON DELETE CASCADE,
        document_name VARCHAR(100)
      )
    `);
    console.log('✅ Scholarship Required Documents table created');

    // 5. Scholarship Verification
    await pool.query(`
      CREATE TABLE IF NOT EXISTS scholarship_verification (
        id SERIAL PRIMARY KEY,
        scholarship_id INTEGER REFERENCES scholarships(id) ON DELETE CASCADE,
        terms TEXT,
        is_verified BOOLEAN DEFAULT FALSE
      )
    `);
    console.log('✅ Scholarship Verification table created');

    console.log('--- Migration Completed Successfully ---');
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    process.exit();
  }
};

migration();
