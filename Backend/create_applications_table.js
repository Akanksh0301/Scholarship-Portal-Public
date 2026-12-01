import pool from './db.js';

async function createApplicationsTable() {
    try {
        console.log('--- Creating scholarship_applications table ---');
        await pool.query(`
            CREATE TABLE IF NOT EXISTS scholarship_applications (
                id SERIAL PRIMARY KEY,
                student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
                scholarship_id INTEGER REFERENCES scholarships(id) ON DELETE CASCADE,
                institution_id INTEGER REFERENCES institution_profiles(id) ON DELETE CASCADE,
                status VARCHAR(50) DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(student_id, scholarship_id)
            );
        `);
        console.log('✅ Table created successfully');
    } catch (err) {
        console.error('❌ Table Creation Error:', err);
    } finally {
        await pool.end();
    }
}

createApplicationsTable();
