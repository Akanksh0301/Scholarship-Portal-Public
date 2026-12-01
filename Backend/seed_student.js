import pool from './db.js';

async function seed() {
    try {
        await pool.query(`
            INSERT INTO students (id, name, email, phone, role)
            VALUES (101, 'Test Student', 'test@example.com', '9876543210', 'student')
            ON CONFLICT (id) DO NOTHING;
        `);
        console.log("✅ Mock Student 101 seeded!");
    } catch (err) {
        console.error("Seed error:", err);
    } finally {
        await pool.end();
    }
}

seed();
