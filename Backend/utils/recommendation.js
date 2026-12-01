/**
 * Personalized Scholarship Recommendation Logic
 * 
 * Filters and ranks scholarships based on student profile and scholarship eligibility criteria.
 * 
 * @param {Object} student - Current student's profile (GPA, backlogs, region, gender, etc.)
 * @param {Array} scholarships - List of all approved scholarships
 * @returns {Array} - Ranked and filtered scholarships with match scores and reasons
 */
const recommendScholarships = (student, scholarships) => {
  const today = new Date();
  let results = [];

  scholarships.forEach((sch) => {
    // 1. Check active dates
    const start = sch.application_start ? new Date(sch.application_start) : new Date(0);
    const end = sch.application_deadline || sch.application_end ? new Date(sch.application_deadline || sch.application_end) : new Date(8640000000000000); 

    if (!(start <= today && today <= end)) return;

    let score = 0;
    let reasons = [];

    // Map database fields to the logic
    const studentCgpa = parseFloat(student.cgpa) || 0;
    const schMinCgpa = parseFloat(sch.min_cgpa) || parseFloat(sch.min_percentage) || 0;
    const studentBacklogs = parseInt(student.backlogs) || 0;
    const schMaxBacklogs = sch.max_backlogs !== null && sch.max_backlogs !== undefined ? parseInt(sch.max_backlogs) : 99;
    const studentIncome = parseFloat(student.family_income) || Infinity; // Assume high if unknown
    const schIncomeLimit = parseFloat(sch.family_income) || Infinity;

    // 2. CGPA / Percentage
    if (schMinCgpa === 0 || studentCgpa >= schMinCgpa) {
      if (schMinCgpa > 0) {
        score += 2;
        reasons.push("Academic criteria matched");
      }
    } else return; // Strict exclusion for merit if specified

    // 3. Backlogs
    if (studentBacklogs <= schMaxBacklogs) {
      if (schMaxBacklogs < 99) {
        score += 2;
        reasons.push("Backlogs within limit");
      }
    } else return;

    // 4. Income
    // If scholarship has an income limit, student must be below it
    if (schIncomeLimit === Infinity || studentIncome <= schIncomeLimit) {
      if (schIncomeLimit !== Infinity) {
        score += 2;
        reasons.push("Financial criteria matched");
      }
    } else return;

    // 5. Region
    const studentRegion = student.region || 'All India';
    const schRegion = sch.region || 'All';
    if (schRegion === "All" || schRegion === "All India" || schRegion === studentRegion) {
      if (schRegion !== "All" && schRegion !== "All India") {
        score += 1;
        reasons.push("Region eligible");
      }
    } else return;

    // 6. Gender
    const studentGender = student.gender || 'Any';
    const schGender = sch.gender || 'All';
    if (schGender === "All" || schGender === "Any" || schGender === studentGender) {
      if (schGender !== "All" && schGender !== "Any") {
        score += 1;
        reasons.push("Gender eligible");
      }
    } else return;

    // Base score for simply being eligible if no criteria specified
    if (score === 0) score = 1;

    results.push({
      ...sch,
      score,
      reasons,
    });
  });

  // Sort by score
  results.sort((a, b) => b.score - a.score);

  return results;
};

export default recommendScholarships;
