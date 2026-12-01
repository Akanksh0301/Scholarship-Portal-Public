import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StudentDashboardLayout from '../components/StudentDashboardLayout';
import RiskBadge from '../components/RiskBadge';

const StudentDashboard = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    useEffect(() => {
        const onboarding = localStorage.getItem('onboarding_completed');
        if (onboarding !== 'true') {
            navigate('/student-onboarding');
        } else {
            fetchProfile();
        }
    }, [navigate]);

    const fetchProfile = async () => {
        try {
            const studentId = localStorage.getItem('student_id');
            const res = await fetch(`http://localhost:3000/api/profile/${studentId}`);
            const data = await res.json();
            setProfile(data);
        } catch (err) {
            console.error("Fetch Profile Error:", err);
        } finally {
            setLoading(false);
        }
    };

  const userName = localStorage.getItem('user_name') || 'Student';

  return (
    <StudentDashboardLayout title="Student Dashboard">
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">Welcome back, {userName}!</h2>
            <p className="text-gray-600">Your profile is 100% complete. Here are some scholarships tailored for you.</p>
          </div>
          
          {profile && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-black uppercase tracking-wider shadow-sm bg-emerald-50 text-emerald-600 border-emerald-100">
                <span className="text-lg leading-none">🟢</span>
                Attendance: {profile.personal.attendance_percentage}%
              </div>
              <div className="flex flex-col gap-1">
                <RiskBadge level={profile.personal.risk_level} value={profile.personal.dropout_risk} />
                {profile.personal.risk_level === 'HIGH' && (
                  <p className="text-[10px] text-rose-500 font-bold italic ml-1">
                    "High risk due to financial and academic factors"
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-6 rounded-xl shadow-md border border-indigo-400/30 flex flex-col items-start">
          <h3 className="font-bold text-lg mb-2">Recommended for You</h3>
          <p className="text-indigo-100 mb-4 text-sm">Based on your academic performance, we found <strong>12</strong> new opportunities.</p>
          <Link to="/student-recommendations" className="bg-white text-indigo-600 font-bold text-sm px-4 py-2 flex items-center justify-center rounded-lg hover:bg-gray-50 transition-colors shadow-sm mt-auto">View Scholarships</Link>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center items-center text-center">
          <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <h3 className="font-semibold text-gray-900">Application Status</h3>
          <p className="text-sm text-gray-500 mt-1">You haven't applied to any scholarships yet.</p>
        </div>
      </div>
    </StudentDashboardLayout>
  );
};

export default StudentDashboard;
