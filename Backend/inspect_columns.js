import pool from './db.js';

const inspectTable = async (tableName) => {
    try {
        const res = await pool.query(`
            SELECT column_name, data_type, is_nullable
            FROM information_schema.columns 
            WHERE table_name = $1
        `, [tableName]);
        console.log(`Columns for ${tableName}:`);
        res.rows.forEach(r => console.log(`- ${r.column_name} (${r.data_type})`));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

inspectTable('current_education');
