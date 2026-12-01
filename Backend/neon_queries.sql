-- 1. Students Table (Required for Signup & Login)
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15),
    password TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'student',
    onboarding_completed BOOLEAN DEFAULT false,
    approval_status VARCHAR(20) DEFAULT 'pending',
    approval_feedback TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Colleges Table (Institution Details)
CREATE TABLE IF NOT EXISTS colleges (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    university VARCHAR(150),
    type VARCHAR(50),
    code VARCHAR(50), -- UGC / AICTE code
    email_domain VARCHAR(100),
    address_line TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    pincode VARCHAR(20),
    website TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. College Admin Profiles (Admin Details)
CREATE TABLE IF NOT EXISTS college_admin_profiles (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    college_id INTEGER REFERENCES colleges(id) ON DELETE CASCADE,
    designation VARCHAR(100) NOT NULL,
    employee_id VARCHAR(50),
    official_email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Documents Table (For ID Proofs and Auth Letters)
CREATE TABLE IF NOT EXISTS documents (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    doc_type VARCHAR(100) NOT NULL,
    file_url TEXT NOT NULL,
    related_table VARCHAR(100),
    related_id INTEGER,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
