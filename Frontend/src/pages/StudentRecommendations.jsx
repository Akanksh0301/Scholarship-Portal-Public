import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentDashboardLayout from '../components/StudentDashboardLayout';

const StudentRecommendations = () => {
  const navigate = useNavigate();
  const [recommended, setRecommended] = useState([]);
  const [remaining, setRemaining] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(null);
  const [appliedIds, setAppliedIds] = useState(new Set());

  useEffect(() => {
    const onboarding = localStorage.getItem('onboarding_completed');
    if (onboarding !== 'true') {
      navigate('/student-onboarding');
      return;
    }

    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const studentId = localStorage.getItem('student_id');
        const res = await fetch(`http://localhost:3000/api/scholarships/recommendations?student_id=${studentId}`);
        if (!res.ok) throw new Error('Failed to fetch recommendations');
        const data = await res.json();
        
        setRecommended(data.recommended || []);
        setRemaining(data.remaining || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, []);

  const handleApply = async (scholarshipId) => {
    const studentId = localStorage.getItem('student_id');
    if (!studentId) return alert("Please log in first");

    setApplying(scholarshipId);
    try {
      const res = await fetch('http://localhost:3000/api/scholarships/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId, scholarship_id: scholarshipId })
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("The server returned an unexpected response.");
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Application failed");

      alert(data.message);
      setAppliedIds(prev => new Set(prev).add(scholarshipId));
    } catch (err) {
      console.error("Apply Error:", err);
      alert(err.message);
    } finally {
      setApplying(null);
    }
  };

  const renderScholarshipCard = (scholarship, isRecommended = false) => (
    <div key={scholarship.id} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col group hover:-translate-y-1 relative overflow-hidden h-full">
      <div className={`absolute top-0 right-0 w-32 h-32 ${isRecommended ? 'bg-indigo-50' : 'bg-slate-50'} rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>
      
      <div className="p-8 pb-5 flex-1 flex flex-col items-start text-left relative z-10">
        <div className="flex justify-between items-start w-full mb-5">
          {isRecommended ? (
            <div className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full flex items-center gap-1.5">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
               <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                  {scholarship.score ? `${Math.round((scholarship.score / 8) * 100)}% Match` : 'Recommended'}
               </span>
            </div>
          ) : (
            <div className="bg-gray-50 text-gray-500 px-3 py-1.5 rounded-full flex items-center gap-1.5">
               <span className="text-[10px] font-black uppercase tracking-widest leading-none">Scholarship</span>
            </div>
          )}
          <button className="text-gray-300 hover:text-indigo-600 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
          </button>
        </div>
        
        <h3 className="text-xl font-black text-gray-900 mb-1 leading-tight line-clamp-2">{scholarship.title}</h3>
        <p className="text-xs font-bold text-gray-400 capitalize mb-3">{scholarship.provider_name}</p>
        
        {scholarship.family_income && (
            <div className="flex items-center gap-2 mb-6">
              <div className="px-2 py-1 bg-amber-50 border border-amber-100 rounded-lg flex items-center gap-1.5">
                <svg className="w-3 h-3 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span className="text-[10px] font-black text-amber-700 uppercase tracking-tight">
                  {`Income < ₹${scholarship.family_income.toLocaleString()}`}
                </span>
              </div>
            </div>
        )}
        
        <div className="flex flex-col gap-4 w-full mt-auto">
          <div className="flex items-center justify-between bg-gray-50/50 p-4 rounded-2xl border border-gray-100/50">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Amount</p>
              <p className="text-lg font-black text-indigo-600">
                ₹{scholarship.amount?.toLocaleString() || '0'}
              </p>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Deadline</p>
              <p className="text-sm font-black text-gray-900 mt-0.5">
                {scholarship.application_deadline ? new Date(scholarship.application_deadline).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 pb-8 pt-2 relative z-10">
        <button 
          onClick={() => handleApply(scholarship.id)}
          disabled={applying === scholarship.id || appliedIds.has(scholarship.id)}
          className={`w-full font-black text-xs uppercase tracking-widest py-4 rounded-2xl transition-all flex justify-center items-center gap-2 ${
            appliedIds.has(scholarship.id)
              ? 'bg-emerald-100 text-emerald-600 cursor-not-allowed shadow-none'
              : 'bg-indigo-600 text-white shadow-lg shadow-indigo-200/50 hover:bg-indigo-700 hover:shadow-indigo-300/50 active:scale-[0.98]'
          }`}
        >
          {applying === scholarship.id ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Applying...
            </>
          ) : appliedIds.has(scholarship.id) ? (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              Applied
            </>
          ) : (
            <>
              Apply Now
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <StudentDashboardLayout title="Scholarships">
      <div className="animate-fade-in max-w-7xl mx-auto">
        <div className="mb-10 text-left">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Explore Opportunities</h2>
          <p className="text-gray-600 mt-1 font-medium">Discover scholarships tailored to your academic and financial background.</p>
        </div>

        {/* 🎯 Recommended Section (Top 3-5) */}
        {recommended.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-2 h-8 bg-indigo-600 rounded-full" />
               <h3 className="text-2xl font-black text-gray-900 tracking-tight">🎯 Recommended for You</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommended.slice(0, 5).map(s => renderScholarshipCard(s, true))}
            </div>
          </div>
        )}

        {/* 📚 All Scholarships Toggle Section */}
        {remaining.length > 0 && (
          <div className="mb-12">
            {!showAll ? (
              <div className="flex flex-col items-center py-10 bg-gray-50/50 rounded-[3rem] border border-dashed border-gray-200">
                <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                <h4 className="text-lg font-black text-gray-900 mb-2">Want to see more?</h4>
                <p className="text-sm text-gray-500 mb-8 max-w-xs text-center">We have {remaining.length} other programs that might interest you.</p>
                <button 
                  onClick={() => setShowAll(true)}
                  className="px-10 py-4 bg-white border border-gray-200 rounded-2xl text-sm font-black uppercase tracking-widest text-indigo-600 hover:bg-gray-50 transition-all shadow-sm"
                >
                  View All Scholarships
                </button>
              </div>
            ) : (
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-2 h-8 bg-gray-400 rounded-full" />
                   <h3 className="text-2xl font-black text-gray-900 tracking-tight">📚 All Scholarships</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {remaining.map(s => renderScholarshipCard(s, false))}
                </div>
              </div>
            )}
          </div>
        )}

        {loading && (
          <div className="py-20 flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-indigo-600/30 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500 font-bold italic">Finding matches...</p>
          </div>
        )}

        {!loading && recommended.length === 0 && remaining.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">No matching scholarships found</h3>
            <p className="text-gray-500 max-w-xs mx-auto">Please check back later or update your profile criteria.</p>
          </div>
        )}
      </div>
    </StudentDashboardLayout>
  );
};

export default StudentRecommendations;
