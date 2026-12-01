import pool from './db.js';
import recommendScholarships from './utils/recommendation.js';

async function testRecommendations() {
    try {
        // 1. Get a test student
        const studentRes = await pool.query(`
            SELECT 
                s.id,
                sp.gender,
                sp.percentage as cgpa,
                id.family_income
            FROM students s
            LEFT JOIN student_profiles sp ON s.id = sp.student_id
            LEFT JOIN income_details id ON s.id = id.student_id
            LIMIT 1
        `);
        
        if (studentRes.rows.length === 0) {
            console.log("No students found in DB");
            process.exit();
        }
        
        const student = studentRes.rows[0];
        // Mock region and backlogs for now as they aren't in schema
        student.backlogs = 0;
        student.region = 'All India';
        
        console.log("--- TEST STUDENT ---");
        console.log(student);

        // 2. Get all approved scholarships
        const scholarshipsRes = await pool.query(`
            SELECT 
                s.*, 
                e.min_percentage, e.min_cgpa, e.max_backlogs, e.gender, e.region, e.family_income as sch_family_income
            FROM scholarships s 
            LEFT JOIN scholarship_eligibility e ON s.id = e.scholarship_id
            WHERE s.status = 'approved'
        `);

        console.log(`--- FOUND ${scholarshipsRes.rows.length} APPROVED SCHOLARSHIPS ---`);
        
        const scholarships = scholarshipsRes.rows.map(s => ({
            ...s,
            family_income: s.sch_family_income // mapping the aliased name
        }));

        // 3. Test logic
        const recommended = recommendScholarships(student, scholarships);
        
        console.log("--- RECOMMENDED RESULTS ---");
        console.log(JSON.stringify(recommended, null, 2));

    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
}

testRecommendations();
