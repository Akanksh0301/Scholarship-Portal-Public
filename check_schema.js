import pool from './Backend/db.js';

const tables = ['students', 'student_profiles', 'family_details', 'income_details', 'current_education', 'past_education'];

async function check() {
    try {
        for (const t of tables) {
            const res = await pool.query(`SELECT column_name, data_type FROM information_schema.columns WHERE table_name = $1`, [t]);
            console.log('\nTable: ' + t);
            console.table(res.rows);
        }
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

check();
