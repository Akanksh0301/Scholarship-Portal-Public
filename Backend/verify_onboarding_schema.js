import pool from './db.js';

async function verifyOnboardingSchema() {
  try {
    const tables = ['colleges', 'college_admin_profiles', 'documents'];
    for (const table of tables) {
      console.log(`\n--- Verification for table: ${table} ---`);
      
      // Check columns
      const cols = await pool.query(`
        SELECT column_name, data_type, is_nullable, column_default 
        FROM information_schema.columns 
        WHERE table_name = $1
      `, [table]);
      console.log('Columns:', cols.rows);

      // Check unique constraints
      const constraints = await pool.query(`
        SELECT conname, pg_get_constraintdef(c.oid) 
        FROM pg_constraint c 
        JOIN pg_namespace n ON n.oid = c.connamespace 
        WHERE contype = 'u' AND n.nspname = 'public' AND conrelid = $1::regclass
      `, [table]);
      console.log('Unique Constraints:', constraints.rows);
    }
  } catch (err) {
    console.error('❌ Schema Verification Failed:', err);
  } finally {
    await pool.end();
  }
}

verifyOnboardingSchema();
