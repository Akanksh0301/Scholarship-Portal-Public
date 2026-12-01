import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProviderDashboardLayout from '../components/ProviderDashboardLayout';

const ProviderManageScholarships = () => {
  const navigate = useNavigate();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingScholarship, setEditingScholarship] = useState(null);
  const [newDeadline, setNewDeadline] = useState('');

  const providerId = localStorage.getItem('student_id');

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:3000/api/scholarships/provider/${providerId}`);
      if (!res.ok) throw new Error('Failed to fetch scholarships');
      const data = await res.json();
      setScholarships(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (providerId) fetchScholarships();
  }, [providerId]);

  const handleOpenEdit = (scholarship) => {
    setEditingScholarship(scholarship);
    // Format deadline for date input (YYYY-MM-DD)
    const date = new Date(scholarship.application_deadline);
    setNewDeadline(date.toISOString().split('T')[0]);
  };

  const handleSaveDeadline = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/scholarships/${editingScholarship.id}/deadline`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deadline: newDeadline })
      });

      if (!res.ok) throw new Error('Failed to update deadline');
      
      // Update local state
      setScholarships(prev => prev.map(s => 
        s.id === editingScholarship.id ? { ...s, application_deadline: newDeadline } : s
      ));
      setEditingScholarship(null);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <ProviderDashboardLayout title="Manage Scholarships">
      <div className="max-w-6xl mx-auto animate-fade-in">
        
        {/* Page Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div className="text-left">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Active Programs</h2>
              <p className="text-sm text-gray-500 font-semibold">Track and manage your posted scholarships</p>
           </div>
           <div className="flex items-center gap-3">
              <div className="relative">
                 <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                 <input type="text" placeholder="Search by title..." className="bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium" />
              </div>
           </div>
        </div>

        {/* Scholarships List */}
        <div className="grid grid-cols-1 gap-4">
           {loading ? (
             <div className="py-20 text-center">
                <div className="animate-spin h-10 w-10 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-gray-500 font-bold">Loading your scholarships...</p>
             </div>
           ) : scholarships.length === 0 ? (
             <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                <p className="text-gray-400 font-bold mb-4">No scholarships posted yet.</p>
                <button 
                  onClick={() => navigate('/provider-post-scholarship')}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-indigo-100"
                >
                   Post Your First Scholarship
                </button>
             </div>
           ) : scholarships.map((scholarship) => (
             <div key={scholarship.id} className="bg-white rounded-3xl border border-gray-100 p-6 hover:border-indigo-400 hover:shadow-[0_20px_50px_-12px_rgba(79,70,229,0.12)] transition-all duration-500 group relative overflow-hidden">
                 {/* Status Indicator Bar */}
                 <div className={`absolute top-0 left-0 w-1.5 h-full ${
                   scholarship.status === 'approved' ? 'bg-green-500' : 
                   scholarship.status === 'pending' ? 'bg-amber-500' : 
                   scholarship.status === 'rejected' ? 'bg-red-500' : 'bg-gray-300'
                 }`}></div>

                 <div className="flex flex-col gap-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                       <div className="flex items-start gap-6">
                          <div className="w-16 h-16 rounded-[1.25rem] bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 shadow-sm transition-transform group-hover:scale-110 duration-500 shadow-indigo-100">
                             <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                          </div>
                          <div className="text-left py-1">
                             <div className="flex items-center gap-4 flex-wrap">
                                <h3 className="text-xl font-black text-gray-900 tracking-tight leading-none group-hover:text-indigo-600 transition-colors uppercase italic">{scholarship.title}</h3>
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] border shadow-sm ${
                                   scholarship.status === 'approved' ? 'bg-green-50 text-green-700 border-green-100' : 
                                   scholarship.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                   scholarship.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-100' :
                                   'bg-gray-50 text-gray-700 border-gray-100'
                                }`}>
                                   {scholarship.status}
                                </span>
                             </div>
                             <div className="mt-4 flex items-center gap-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">
                                <span className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                  Posted <span className="text-gray-900">{new Date(scholarship.created_at).toLocaleDateString()}</span>
                                </span>
                                <span className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                                  Deadline <span className="text-indigo-600 bg-indigo-50/50 px-2 py-1 rounded-lg">{new Date(scholarship.application_deadline).toLocaleDateString()}</span>
                                </span>
                                <span className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                                  Type <span className="text-blue-600">{scholarship.type}</span>
                                </span>
                             </div>
                          </div>
                       </div>

                       <div className="flex items-center gap-4">
                          <button 
                            onClick={() => handleOpenEdit(scholarship)}
                            className="bg-gray-900 text-white px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-200 transition-all duration-300 transform active:scale-95"
                          >
                             Extend Deadline
                          </button>
                          <button className="bg-white border-2 border-gray-50 text-gray-300 p-3.5 rounded-2xl hover:text-indigo-600 hover:border-indigo-100 hover:shadow-lg transition-all duration-300 group-hover:bg-indigo-50/20">
                             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                          </button>
                       </div>
                    </div>

                    {/* Admin Feedback Section for Rejected Scholarships */}
                    {scholarship.status === 'rejected' && scholarship.admin_feedback && (
                      <div className="mt-4 p-5 bg-red-50/50 border border-red-100 rounded-[2rem] flex items-start gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="w-10 h-10 rounded-xl bg-red-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-red-200/50">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] mb-1">Admin Rejection Message</p>
                          <p className="text-sm font-bold text-red-900/80 leading-relaxed italic">"{scholarship.admin_feedback}"</p>
                        </div>
                      </div>
                    )}
                 </div>
             </div>
           ))}
        </div>

        {/* Modal for editing (Extending Deadline Only) */}
        {editingScholarship && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[999] flex items-center justify-center p-4">
             <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl animate-scale-up border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   </div>
                   <div className="text-left">
                      <h3 className="text-lg font-bold text-gray-900 leading-tight">Extend Deadline</h3>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Update End Date</p>
                   </div>
                </div>
                
                <div className="mb-6 text-left">
                   <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Selected Program</label>
                   <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 mb-5">
                      <p className="text-sm font-semibold text-gray-900">{editingScholarship.title}</p>
                   </div>

                   <label className="block text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2">New Deadline Date</label>
                   <input 
                      type="date" 
                      value={newDeadline}
                      onChange={(e) => setNewDeadline(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                   />
                </div>

                <div className="flex gap-3">
                   <button 
                      onClick={() => setEditingScholarship(null)}
                      className="flex-1 px-4 py-3 bg-gray-100 text-gray-600 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-gray-200 transition-all"
                   >
                      Cancel
                   </button>
                   <button 
                      onClick={handleSaveDeadline}
                      className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all"
                   >
                      Update Now
                   </button>
                </div>
             </div>
          </div>
        )}

      </div>
    </ProviderDashboardLayout>
  );
};

export default ProviderManageScholarships;
