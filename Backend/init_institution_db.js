import pool from './db.js';

const initSchema = async () => {
  try {
    console.log('--- 🚀 Initializing Institution Admin Database Schema ---');

    await pool.query('BEGIN');

    // 1. Students Table (Base User table) - Ensure it exists
    console.log('Check/Create: students');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS students (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        phone VARCHAR(20),
        password TEXT NOT NULL,
        role VARCHAR(50) DEFAULT 'student',
        onboarding_completed BOOLEAN DEFAULT false,
        approval_status VARCHAR(20) DEFAULT 'pending',
        approval_feedback TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Institution Profiles Table
    console.log('Check/Create: institution_profiles');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS institution_profiles (
        id SERIAL PRIMARY KEY,
        -- 🔗 link with students table (institution_admin role)
        user_id INTEGER REFERENCES students(id) ON DELETE CASCADE,

        -- Institution Identity
        institution_name VARCHAR(255) NOT NULL,
        affiliated_university VARCHAR(255),
        city VARCHAR(100),
        state VARCHAR(100),
        country VARCHAR(100),

        college_code VARCHAR(100) UNIQUE,
        official_email_domain VARCHAR(150),

        -- Institution Details
        institution_type VARCHAR(50),
        website_url TEXT,

        -- Admin Profile
        admin_full_name VARCHAR(150),
        designation VARCHAR(100),
        employee_id VARCHAR(100),
        official_email VARCHAR(150),

        -- Address
        street_address TEXT,
        pincode VARCHAR(20),

        -- Status
        onboarding_completed BOOLEAN DEFAULT FALSE,
        verification_status VARCHAR(50) DEFAULT 'pending',

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 3. Institution Documents Table
    console.log('Check/Create: institution_documents');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS institution_documents (
        id SERIAL PRIMARY KEY,
        institution_id INTEGER REFERENCES institution_profiles(id) ON DELETE CASCADE,
        doc_type VARCHAR(100) NOT NULL,
        file_name VARCHAR(255),
        file_url TEXT NOT NULL,
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query('COMMIT');
    console.log('✅ --- Schema Initialization Completed Successfully ---');
  } catch (err) {
    await pool.query('ROLLBACK');
    console.error('❌ --- Schema Initialization Failed ---');
    console.error(err);
  } finally {
    process.exit();
  }
};

initSchema();
