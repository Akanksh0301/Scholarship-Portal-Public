import pool from './db.js';

const testSignup = async () => {
    const name = "Test Admin " + Date.now();
    const email = "test.admin" + Date.now() + "@demo.com";
    const phone = "9876543210";
    const password = "password123";
    const role = "institution_admin";

    try {
        console.log(`--- 🧪 Testing Signup for ${email} ---`);
        const result = await pool.query(
            `INSERT INTO students (name, email, phone, password, role, onboarding_completed, approval_status)
             VALUES ($1, $2, $3, $4, $5, false, 'pending')
             RETURNING id, name, email, role`,
            [name, email, phone, password, role]
        );
        console.log('✅ Signup Success:', result.rows[0]);

        console.log('\n--- 🔍 Searching for this user in students table ---');
        const verification = await pool.query("SELECT * FROM students WHERE email = $1", [email]);
        if (verification.rows.length > 0) {
            console.log('✅ Found user in students table:', verification.rows[0]);
        } else {
            console.log('❌ User NOT found in students table!');
        }

        process.exit();
    } catch (err) {
        console.error('❌ Signup Failed:', err);
        process.exit(1);
    }
};

testSignup();
