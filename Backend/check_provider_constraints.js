import pool from './db.js';
const tables = ['provider_profiles', 'provider_contacts', 'provider_addresses'];
for (const table of tables) {
    const res = await pool.query(`
        SELECT conname, pg_get_constraintdef(oid) 
        FROM pg_constraint 
        WHERE conrelid = '${table}'::regclass;
    `);
    console.log(table, JSON.stringify(res.rows, null, 2));
}
await pool.end();
