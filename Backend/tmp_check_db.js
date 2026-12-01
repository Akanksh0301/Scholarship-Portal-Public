import pool from './db.js';

const checkTables = async () => {
    const timeout = setTimeout(() => {
        console.error("Timeout connecting to DB");
        process.exit(1);
    }, 20000);

    try {
        const res = await pool.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
        clearTimeout(timeout);
        console.log("Tables list start");
        res.rows.forEach(r => console.log("- " + r.table_name));
        console.log("Tables list end");
        process.exit(0);
    } catch (err) {
        clearTimeout(timeout);
        console.error("DB Error:", err);
        process.exit(1);
    }
};

checkTables();
