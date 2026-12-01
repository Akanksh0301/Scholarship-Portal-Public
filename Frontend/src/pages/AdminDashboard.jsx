import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import AdminDashboardLayout from '../components/AdminDashboardLayout';

const getBypassPdfUrl = (url) => {
  if (!url) return '#';
  if (url.includes('/image/upload/') && url.toLowerCase().endsWith('.pdf')) {
    return url.replace(/\.pdf$/i, '.jpg');
  }
  return url;
};

const InfoBlock = ({ label, value, isLink }) => (
  <div className="text-left">
    <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1.5">{label}</p>
    {isLink ? (
      <a 
        href={value?.startsWith('http') ? value : `https://${value}`} 
        target="_blank" 
        rel="noreferrer" 
        className="text-sm font-black text-indigo-600 hover:underline transition-all block truncate"
      >
        {value || 'N/A'}
      </a>
    ) : (
      <p className="text-sm font-black text-indigo-950">{value || 'N/A'}</p>
    )}
  </div>
);


const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('scholarships');
  const [pendingScholarships, setPendingScholarships] = useState([]);
  const [pendingProviders, setPendingProviders] = useState([]);
  const [pendingInstitutions, setPendingInstitutions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [reviewingScholarship, setReviewingScholarship] = useState(null);
  const [reviewingProvider, setReviewingProvider] = useState(null);
  const [reviewingInstitution, setReviewingInstitution] = useState(null);
  
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPendingScholarships = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/scholarships/admin/pending');
      if (!res.ok) throw new Error('Failed to fetch pending scholarships');
      const data = await res.json();
      setPendingScholarships(data);
    } catch (err) { console.error(err); }
  };

  const fetchPendingProviders = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/provider/admin/pending');
      if (!res.ok) throw new Error('Failed to fetch pending providers');
      const data = await res.json();
      setPendingProviders(data);
    } catch (err) { console.error(err); }
  };

  const fetchPendingInstitutions = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/institution_admin/admin/pending');
      if (!res.ok) throw new Error('Failed to fetch pending institutions');
      const data = await res.json();
      setPendingInstitutions(data || []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchPendingScholarships(), fetchPendingProviders(), fetchPendingInstitutions()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleUpdateScholarshipStatus = async (id, status) => {
    if (status === 'rejected' && !feedback) {
      alert('Please provide feedback for rejection');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch(`http://localhost:3000/api/scholarships/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, admin_feedback: feedback })
      });

      if (!res.ok) throw new Error('Failed to update status');
      
      alert(`Scholarship ${status} successfully!`);
      setReviewingScholarship(null);
      setFeedback('');
      fetchPendingScholarships();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateProviderStatus = async (id, status) => {
    if (status === 'rejected' && !feedback) {
      alert('Please provide feedback for rejection');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch(`http://localhost:3000/api/provider/${id}/approval`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, feedback })
      });

      if (!res.ok) throw new Error('Failed to update provider status');
      
      alert(`Provider profile ${status} successfully!`);
      setReviewingProvider(null);
      setFeedback('');
      fetchPendingProviders();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateInstitutionStatus = async (id, status) => {
    if (status === 'rejected' && !feedback) {
      alert('Please provide feedback for rejection');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch(`http://localhost:3000/api/institution_admin/${id}/approval`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, feedback })
      });

      if (!res.ok) throw new Error('Failed to update institution status');
      
      alert(`Institution Admin profile ${status} successfully!`);
      setReviewingInstitution(null);
      setFeedback('');
      fetchPendingInstitutions();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AdminDashboardLayout title="System Control Center">
      <div className="space-y-10 animate-fade-in text-left">
        
        {/* Navigation Tabs */}
        <div className="flex gap-2 p-1.5 bg-slate-100/50 border border-slate-100 rounded-2xl w-fit mb-12 shadow-sm">
           <button 
              onClick={() => setActiveTab('scholarships')}
              className={`px-8 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === 'scholarships' ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' : 'text-slate-400 hover:text-blue-600 hover:bg-white/50'}`}
           >
              Scholarship Approvals <span className={`ml-2 px-2 py-0.5 rounded-md text-[10px] ${activeTab === 'scholarships' ? 'bg-white/20' : 'bg-slate-200'}`}>{pendingScholarships.length}</span>
           </button>
           <button 
              onClick={() => setActiveTab('providers')}
              className={`px-8 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === 'providers' ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' : 'text-slate-400 hover:text-blue-600 hover:bg-white/50'}`}
           >
              Provider Verifications <span className={`ml-2 px-2 py-0.5 rounded-md text-[10px] ${activeTab === 'providers' ? 'bg-white/20' : 'bg-slate-200'}`}>{pendingProviders.length}</span>
           </button>
           <button 
              onClick={() => setActiveTab('institutions')}
              className={`px-8 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === 'institutions' ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' : 'text-slate-400 hover:text-blue-600 hover:bg-white/50'}`}
           >
              Institution Verifications <span className={`ml-2 px-2 py-0.5 rounded-md text-[10px] ${activeTab === 'institutions' ? 'bg-white/20' : 'bg-slate-200'}`}>{pendingInstitutions.length}</span>
           </button>
        </div>

        {activeTab === 'scholarships' && (
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-white sticky top-0 z-10 text-left">
               <div>
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">Pending Programs</h2>
                  <p className="text-sm text-slate-400 font-medium mt-1">Review scholarship details before students can see them</p>
               </div>
               <span className="bg-blue-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full tracking-wider uppercase">{pendingScholarships.length} NEW</span>
            </div>
            
            <div className="overflow-x-auto">
               {loading ? (
                 <div className="p-20 text-center">
                    <div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Connecting to system...</p>
                 </div>
               ) : pendingScholarships.length > 0 ? (
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-slate-50/50">
                           {['Scholarship Name', 'Scholarship Provider Name', 'Start Date', 'Deadline Date', 'Action Section'].map((head) => (
                              <th key={head} className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{head}</th>
                           ))}
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {pendingScholarships.map((s) => (
                          <tr key={s.id} className="hover:bg-slate-50/50 transition-colors group">
                             <td className="px-10 py-7 text-left">
                                <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{s.title}</p>
                                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-1">ID: SCH-{s.id}</p>
                             </td>
                             <td className="px-10 py-7 text-left">
                                <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">@{s.provider_name || 'Legacy'}</span>
                             </td>
                             <td className="px-10 py-7 text-left text-xs font-semibold text-slate-500">
                                {s.application_start ? new Date(s.application_start).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Not Set'}
                             </td>
                             <td className="px-10 py-7 text-left text-xs font-semibold text-rose-500">
                                {s.application_deadline ? new Date(s.application_deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'No Deadline'}
                             </td>
                             <td className="px-10 py-7 text-center">
                                <button 
                                   onClick={() => setReviewingScholarship(s)}
                                   className="px-6 py-2.5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 hover:scale-105 transition-all"
                                >
                                   Review Program
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
               ) : (
                 <div className="p-20 text-center">
                    <h3 className="text-xl font-bold text-slate-950 mb-2">Queue Clear!</h3>
                    <p className="text-sm font-bold text-slate-300 uppercase tracking-widest">All scholarship programs processed.</p>
                 </div>
               )}
            </div>
          </div>
        )}
        
        {activeTab === 'providers' && (
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-white sticky top-0 z-10 text-left">
               <div>
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">Provider Verifications</h2>
                  <p className="text-sm text-slate-400 font-medium mt-1">Verify organizations before they can post scholarships</p>
               </div>
               <span className="bg-blue-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full tracking-wider uppercase">{pendingProviders.length} PENDING</span>
            </div>
            
            <div className="overflow-x-auto">
               {loading ? (
                 <div className="p-20 text-center">
                    <div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-300 font-bold uppercase tracking-widest text-[10px]">Fetching profiles...</p>
                 </div>
               ) : pendingProviders.length > 0 ? (
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-slate-50/50">
                          <th className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">Organization</th>
                          <th className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">Contact Person</th>
                          <th className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {pendingProviders.map((p) => (
                          <tr key={p.id} className="group hover:bg-slate-50/50 transition-colors">
                             <td className="px-10 py-7 text-left">
                                <p className="text-sm font-bold text-slate-900 transition-all">{p.organization_name}</p>
                                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-0.5">{p.organization_type} | Reg: {p.registration_number}</p>
                             </td>
                             <td className="px-10 py-7 text-left">
                                <p className="text-sm font-bold text-slate-900">{p.contact_name}</p>
                                <p className="text-[10px] font-bold text-slate-300 tracking-widest mt-0.5 lowercase">{p.email}</p>
                             </td>
                             <td className="px-10 py-7 text-center">
                                <button 
                                  onClick={() => setReviewingProvider(p)}
                                  className="px-6 py-2.5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-600 hover:scale-105 transition-all"
                                >
                                  Review Profile
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
               ) : (
                 <div className="p-20 text-center">
                    <h3 className="text-xl font-bold text-slate-950 mb-2">All Verified!</h3>
                    <p className="text-sm font-bold text-slate-300">No pending provider registrations.</p>
                 </div>
               )}
            </div>
          </div>
        )}

        {activeTab === 'institutions' && (
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-white sticky top-0 z-10 text-left">
               <div>
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">Institution Verifications</h2>
                  <p className="text-sm text-slate-400 font-medium mt-1">Verify colleges and their administrators</p>
               </div>
               <span className="bg-blue-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full tracking-wider uppercase">{pendingInstitutions.length} PENDING</span>
            </div>
            
            <div className="overflow-x-auto">
               {loading ? (
                 <div className="p-20 text-center">
                    <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-300 font-bold uppercase tracking-widest text-[10px]">Fetching institutions...</p>
                 </div>
               ) : pendingInstitutions.length > 0 ? (
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-slate-50/50">
                          <th className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">Institution details</th>
                          <th className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">Administrator</th>
                          <th className="px-10 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {pendingInstitutions.map((inst) => (
                           <tr key={inst.student_id} className="group hover:bg-slate-50/50 transition-colors">
                              <td className="px-10 py-7 text-left">
                                 <p className="text-sm font-bold text-slate-900 transition-all">{inst.college_name}</p>
                                 <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-0.5">{inst.university} | Code: {inst.code || 'N/A'}</p>
                              </td>
                              <td className="px-10 py-7 text-left">
                                 <p className="text-sm font-bold text-slate-900">{inst.admin_name}</p>
                                 <p className="text-[10px] font-bold text-slate-300 tracking-widest mt-0.5 lowercase">{inst.official_email}</p>
                              </td>
                              <td className="px-10 py-7 text-center">
                                 <button 
                                   onClick={() => setReviewingInstitution(inst)}
                                   className="px-6 py-2.5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 hover:scale-105 transition-all"
                                 >
                                   Review Application
                                 </button>
                              </td>
                           </tr>
                       ))}
                    </tbody>
                 </table>
               ) : (
                 <div className="p-20 text-center">
                    <h3 className="text-xl font-black text-blue-950 mb-2">All Clear!</h3>
                    <p className="text-sm font-bold text-blue-300">No pending institution registrations.</p>
                 </div>
               )}
            </div>
          </div>
        )}

        {reviewingScholarship && createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 text-left">
            <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-sm" onClick={() => { setReviewingScholarship(null); setFeedback(''); }}></div>
            <div 
              className="relative w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl flex flex-col overflow-hidden"
              style={{ maxHeight: '90vh' }}
            >
                
                {/* Header */}
                <div className="shrink-0 px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white relative z-10">
                   <div>
                     <h3 className="text-xl font-bold text-slate-900 tracking-tight">Application Review</h3>
                     <p className="text-xs font-bold text-slate-400 mt-0.5 uppercase tracking-widest">Verify details before approving</p>
                   </div>
                   <button onClick={() => { setReviewingScholarship(null); setFeedback(''); }} className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-colors">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                   </button>
                </div>
                
                {/* Body */}
                <div className="flex-1 overflow-y-auto p-8 space-y-10 text-left bg-gray-50/50" style={{ maxHeight: '70vh' }}>
                   
                   {/* Header Info Block */}
                   <div className="flex gap-6 items-start">
                     <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600 shrink-0">
                       <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14v7.5" /></svg>
                     </div>
                     <div>
                       <h2 className="text-2xl font-bold text-slate-900 leading-tight mb-2">{reviewingScholarship.title}</h2>
                       <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                         <span className="flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> {reviewingScholarship.provider_name}</span>
                         <span className="flex items-center gap-1.5 text-slate-600"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> ₹{reviewingScholarship.amount?.toLocaleString() || '0'}</span>
                       </div>
                     </div>
                   </div>

                   {/* Description */}
                   <section>
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Program Description</h4>
                      <p className="text-sm text-slate-600 font-medium leading-relaxed bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">{reviewingScholarship.description}</p>
                   </section>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                     {/* Eligibility Grid */}
                     <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-5">Eligibility Criteria</h4>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                           <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Min CGPA</p>
                              <p className="text-base font-bold text-slate-900">{reviewingScholarship.min_cgpa || 'N/A'}</p>
                           </div>
                           <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Min Percentage</p>
                              <p className="text-base font-bold text-slate-900">{reviewingScholarship.min_percentage ? `${reviewingScholarship.min_percentage}%` : 'N/A'}</p>
                           </div>
                           <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Max Backlogs</p>
                              <p className="text-base font-bold text-slate-900">{reviewingScholarship.max_backlogs ?? '0'}</p>
                           </div>
                           <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Gender Focus</p>
                              <p className="text-base font-bold text-slate-900 capitalize">{reviewingScholarship.gender}</p>
                           </div>
                        </div>
                     </section>

                     {/* Required Docs & Tags */}
                     <div className="space-y-6 flex flex-col">
                       <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex-1">
                          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Required Documents</h4>
                          <div className="flex flex-wrap gap-2">
                             {reviewingScholarship.required_docs?.map((doc, i) => (
                                <span key={i} className="px-3 py-1.5 bg-slate-50 text-[10px] font-bold text-slate-600 rounded-lg border border-slate-200">
                                   {doc}
                                </span>
                             ))}
                             {(!reviewingScholarship.required_docs || reviewingScholarship.required_docs.length === 0) && (
                                <p className="text-xs text-slate-400 italic font-medium">No documents explicitly listed.</p>
                             )}
                          </div>
                       </section>

                       <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Tags</h4>
                          <div className="flex flex-wrap gap-2">
                             {reviewingScholarship.tags?.map((tag, i) => (
                                <span key={i} className="px-3 py-1.5 bg-slate-50 text-[10px] font-bold text-slate-600 rounded-lg">
                                   {tag}
                                </span>
                             ))}
                             {(!reviewingScholarship.tags || reviewingScholarship.tags.length === 0) && (
                                <span className="text-xs text-slate-400 italic">None selected</span>
                             )}
                          </div>
                       </section>
                     </div>
                   </div>

                   {/* Verification DOC */}
                   <section>
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Verification Document</h4>
                      {reviewingScholarship.document_url ? (
                        <div className="space-y-3">
                           <a 
                             href={getBypassPdfUrl(reviewingScholarship.document_url)} 
                             target="_blank" 
                             rel="noreferrer"
                             className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-slate-300 hover:shadow-md transition-all group cursor-pointer"
                           >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600 transition-colors">
                                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                </div>
                                <div>
                                   <p className="text-sm font-bold text-slate-900 leading-none">Official Verification Payload</p>
                                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">View attached document</p>
                                </div>
                              </div>
                              <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-blue-900 group-hover:border-blue-900 group-hover:text-white transition-all">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                              </div>
                           </a>
                           {reviewingScholarship.document_url.includes('/image/upload/') && reviewingScholarship.document_url.toLowerCase().endsWith('.pdf') && (
                              <p className="text-[10px] text-slate-400 font-bold px-2">
                                Note: Rendered as an image due to strict PDF security. New uploads render natively.
                              </p>
                           )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 p-4 bg-red-50/50 border border-red-100 rounded-2xl">
                           <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <div>
                             <p className="text-xs font-bold text-red-700">No verification document attached</p>
                             <p className="text-[10px] font-semibold text-red-500 mt-0.5">Proceed with extreme caution.</p>
                           </div>
                        </div>
                      )}
                   </section>
                   
                   {/* Divider */}
                   <div className="h-px w-full bg-slate-100 my-2"></div>

                   {/* Rejection Context */}
                   <section>
                      <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        Admin Feedback <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-400 text-[9px]">Optional unless rejecting</span>
                      </h4>
                      <textarea 
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Provide reasons if rejecting this application..."
                        className="w-full bg-white border border-slate-100 rounded-xl p-4 text-sm font-medium text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all min-h-[120px] shadow-sm resize-y"
                      />
                   </section>
                </div>

                {/* Footer Controls */}
                <div className="shrink-0 p-6 bg-white border-t border-gray-100 flex justify-end gap-4">
                   <button 
                      disabled={isSubmitting}
                      onClick={() => handleUpdateScholarshipStatus(reviewingScholarship.id, 'rejected')}
                      className="px-8 py-3 bg-red-50 border border-red-200 text-red-600 font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-red-100 transition-all disabled:opacity-50"
                   >
                      Reject
                   </button>
                   <button 
                      disabled={isSubmitting}
                      onClick={() => handleUpdateScholarshipStatus(reviewingScholarship.id, 'approved')}
                      className="px-8 py-3 bg-blue-600 text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                   >
                      Approve Application
                   </button>
                </div>

              </div>
          </div>,
          document.body
        )}        {/* Provider Review Modal */}
        {reviewingProvider && createPortal(
           <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 text-left">
             <div className="absolute inset-0 bg-indigo-950/40 backdrop-blur-sm" onClick={() => { setReviewingProvider(null); setFeedback(''); }}></div>
             <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={() => { setReviewingProvider(null); setFeedback(''); }}></div>
             <div 
               className="relative w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl flex flex-col overflow-hidden"
               style={{ maxHeight: '90vh' }}
             >
                
                {/* Header */}
                <div className="shrink-0 px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white relative z-10">
                   <div>
                     <h3 className="text-xl font-bold text-slate-900 tracking-tight">Provider Verification</h3>
                     <p className="text-xs font-bold text-slate-400 mt-0.5 uppercase tracking-widest">Verify organization entity and credentials</p>
                   </div>
                   <button onClick={() => { setReviewingProvider(null); setFeedback(''); }} className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-colors">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                   </button>
                </div>
                
                {/* Body */}
                <div className="flex-1 overflow-y-auto p-8 space-y-10 text-left bg-slate-50/30" style={{ maxHeight: '70vh' }}>
                   
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                     {/* Org Details */}
                     <div className="lg:col-span-2 space-y-8">
                        <section className="bg-white p-8 rounded-3xl border border-slate-50 shadow-sm">
                           <div className="flex items-center gap-4 mb-6">
                              <div className="w-12 h-12 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center">
                                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                              </div>
                              <div>
                                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Organization Details</h4>
                                 <h2 className="text-xl font-bold text-slate-900">{reviewingProvider.organization_name}</h2>
                              </div>
                           </div>
                           
                           <div className="grid grid-cols-2 gap-6 mb-8">
                              <InfoBlock label="Org Type" value={reviewingProvider.organization_type} />
                              <InfoBlock label="Reg Number" value={reviewingProvider.registration_number} />
                              <InfoBlock label="Website" value={reviewingProvider.website_url} isLink />
                           </div>
 
                           <div className="pt-6 border-t border-slate-50">
                              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">About the Organization</p>
                              <p className="text-sm text-slate-600 leading-relaxed font-medium bg-slate-50/30 p-4 rounded-xl border border-slate-50">{reviewingProvider.description || "No description provided."}</p>
                           </div>
                        </section>
 
                        <section className="bg-white p-8 rounded-3xl border border-slate-50 shadow-sm">
                           <div className="flex items-center gap-4 mb-6 text-left">
                              <div className="w-12 h-12 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center">
                                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                              </div>
                              <div>
                                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 text-left">Office Address</h4>
                                 <p className="text-sm font-bold text-slate-900 text-left">{reviewingProvider.city}, {reviewingProvider.state}</p>
                              </div>
                           </div>
                           <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100/50">
                              <p className="text-sm font-semibold text-slate-900 leading-snug mb-2">{reviewingProvider.address_line}</p>
                              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{reviewingProvider.postal_code}, {reviewingProvider.country}</p>
                           </div>
                        </section>
                     </div>
 
                     {/* Sidebar Info */}
                     <div className="space-y-8">
                        <section className="bg-white p-6 rounded-3xl border border-slate-50 shadow-sm">
                           <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6 block text-left">Nodal Contact</h4>
                           <div className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                 </div>
                                 <div className="truncate">
                                    <p className="text-sm font-bold text-slate-900 leading-none truncate">{reviewingProvider.contact_name}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{reviewingProvider.designation}</p>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                 </div>
                                 <p className="text-xs font-bold text-blue-600 truncate">{reviewingProvider.contact_email}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V5.25z" /></svg>
                                 </div>
                                 <p className="text-xs font-bold text-blue-600">{reviewingProvider.contact_phone}</p>
                              </div>
                           </div>
                        </section>
 
                        <section className="bg-blue-600 p-6 rounded-3xl shadow-xl shadow-blue-100">
                           <h4 className="text-[11px] font-bold text-blue-100 uppercase tracking-widest mb-4">Verification Certificate</h4>
                           {reviewingProvider.verification_doc ? (
                              <a 
                                href={getBypassPdfUrl(reviewingProvider.verification_doc)} 
                                target="_blank" 
                                className="w-full bg-white/10 hover:bg-white/20 border border-white/20 p-4 rounded-2xl flex items-center justify-between transition-all group"
                              >
                                 <span className="text-xs font-bold text-white">View Document</span>
                                 <svg className="w-5 h-5 text-blue-200 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                              </a>
                           ) : (
                               <div className="p-4 bg-white/5 border border-dashed border-white/20 rounded-2xl">
                                  <p className="text-xs font-bold text-blue-100 text-center uppercase tracking-widest">No document uploaded</p>
                               </div>
                           )}
                        </section>
                     </div>
                   </div>
                   
                   {/* Feedback */}
                   <section className="pt-6 border-t border-slate-50">
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 text-left flex items-center justify-between">
                        Reviewer Feedback
                        <span className="bg-slate-100 text-slate-400 px-2 py-0.5 rounded text-[9px] font-bold tracking-widest">OPTIONAL UNLESS REJECTING</span>
                      </h4>
                      <textarea 
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Explain approval or rejection criteria met..."
                        className="w-full bg-white border border-slate-100 rounded-xl p-4 text-sm font-medium text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all min-h-[120px] shadow-sm resize-y"
                      />
                   </section>
                </div>
 
                {/* Footer Controls */}
                 <div className="shrink-0 p-6 bg-white border-t border-slate-50 flex justify-end gap-4">
                   <button 
                      disabled={isSubmitting}
                      onClick={() => handleUpdateProviderStatus(reviewingProvider.id, 'rejected')}
                      className="px-8 py-3 bg-rose-50 border border-rose-100 text-rose-600 font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-rose-100 transition-all disabled:opacity-50"
                   >
                      Reject Profile
                   </button>
                   <button 
                      disabled={isSubmitting}
                      onClick={() => handleUpdateProviderStatus(reviewingProvider.id, 'approved')}
                      className="px-8 py-3 bg-blue-600 text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                   >
                      Approve Organization
                   </button>
                </div>
 
             </div>
          </div>,
          document.body
        )}
        {/* Institution Review Modal */}
        {reviewingInstitution && createPortal(
           <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 text-left">
             <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={() => { setReviewingInstitution(null); setFeedback(''); }}></div>
             <div 
               className="relative w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl flex flex-col overflow-hidden"
               style={{ maxHeight: '90vh' }}
             >
                <div className="shrink-0 px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white relative z-10">
                   <div>
                     <h3 className="text-xl font-bold text-slate-900 tracking-tight">Institution Verification</h3>
                     <p className="text-xs font-bold text-slate-400 mt-0.5 uppercase tracking-widest">Verify college and administrator credentials</p>
                   </div>
                   <button onClick={() => { setReviewingInstitution(null); setFeedback(''); }} className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-colors">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                   </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 space-y-10 text-left bg-slate-50/30" style={{ maxHeight: '70vh' }}>
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                     <div className="lg:col-span-2 space-y-8">
                        <section className="bg-white p-8 rounded-3xl border border-slate-50 shadow-sm">
                           <div className="flex items-center gap-4 mb-6">
                              <div className="w-12 h-12 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center">
                                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                              </div>
                              <div>
                                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Institution Details</h4>
                                 <h2 className="text-xl font-bold text-slate-900">{reviewingInstitution.college_name}</h2>
                              </div>
                           </div>
                           
                           <div className="grid grid-cols-2 gap-6 mb-8">
                              <InfoBlock label="University" value={reviewingInstitution.university} />
                              <InfoBlock label="UGC/AICTE Code" value={reviewingInstitution.code} />
                              <InfoBlock label="Official Website" value={reviewingInstitution.website} isLink />
                              <InfoBlock label="Official Email Domain" value={reviewingInstitution.email_domain} />
                           </div>
                        </section>
 
                        <section className="bg-white p-8 rounded-3xl border border-slate-50 shadow-sm">
                           <div className="flex items-center gap-4 mb-6">
                              <div className="w-12 h-12 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center">
                                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                              </div>
                              <div>
                                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location Details</h4>
                                 <p className="text-sm font-bold text-slate-900">{reviewingInstitution.city}, {reviewingInstitution.state}</p>
                              </div>
                           </div>
                        </section>
                     </div>
 
                     <div className="space-y-8">
                        <section className="bg-white p-6 rounded-3xl border border-slate-50 shadow-sm">
                           <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6 block">Nodal Administrator</h4>
                           <div className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                 </div>
                                 <div className="truncate">
                                    <p className="text-sm font-bold text-slate-900 leading-none truncate">{reviewingInstitution.admin_name}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{reviewingInstitution.designation}</p>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 shrink-0 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                 </div>
                                 <div className="min-w-0">
                                    <p className="text-xs font-bold text-blue-600 truncate" title={reviewingInstitution.official_email}>{reviewingInstitution.official_email}</p>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <span className="text-[10px] font-bold tracking-widest">EMP</span>
                                 </div>
                                 <p className="text-xs font-bold text-blue-600">{reviewingInstitution.employee_id || 'N/A'}</p>
                              </div>
                           </div>
                        </section>
 
                        <section className="space-y-4">
                           <div className="bg-blue-600 p-5 rounded-3xl shadow-xl shadow-blue-100 flex items-center justify-between group">
                              <div>
                                 <h4 className="text-[11px] font-bold text-blue-100 uppercase tracking-widest mb-1.5">Authorization Letter</h4>
                                 <p className="text-[9px] text-blue-200 font-bold uppercase">Principal/Dean Approval</p>
                              </div>
                              {reviewingInstitution.auth_letter_doc ? (
                                  <a href={getBypassPdfUrl(reviewingInstitution.auth_letter_doc)} target="_blank" className="w-10 h-10 shrink-0 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all"><svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
                              ) : <span className="text-[10px] text-blue-200 font-bold px-2 uppercase tracking-widest">Missing</span>}
                           </div>
 
                           <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-xl shadow-slate-100/20 flex items-center justify-between group">
                              <div>
                                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">ID Proof</h4>
                                 <p className="text-[9px] text-slate-400 font-bold uppercase">Admin Identity</p>
                              </div>
                              {reviewingInstitution.id_proof_doc ? (
                                  <a href={getBypassPdfUrl(reviewingInstitution.id_proof_doc)} target="_blank" className="w-10 h-10 shrink-0 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all"><svg className="w-5 h-5 text-slate-400 transition-colors group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
                              ) : <span className="text-[10px] text-slate-300 font-bold px-2 uppercase tracking-widest">Missing</span>}
                           </div>
                        </section>
                     </div>
                   </div>
                   
                   <section className="pt-6 border-t border-slate-50">
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">Reviewer Feedback <span className="bg-slate-100 text-slate-400 px-2 py-0.5 rounded text-[9px] font-bold tracking-widest">OPTIONAL UNLESS REJECTING</span></h4>
                      <textarea 
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Explain approval or rejection criteria met..."
                        className="w-full bg-white border border-slate-100 rounded-xl p-4 text-sm font-medium text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all min-h-[120px] shadow-sm resize-y"
                      />
                   </section>
                </div>
 
                <div className="shrink-0 p-6 bg-white border-t border-slate-50 flex justify-end gap-4">
                   <button 
                      disabled={isSubmitting}
                      onClick={() => handleUpdateInstitutionStatus(reviewingInstitution.student_id, 'rejected')}
                      className="px-8 py-3 bg-rose-50 border border-rose-100 text-rose-600 font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-rose-100 transition-all disabled:opacity-50"
                   >
                      Reject Application
                   </button>
                   <button 
                      disabled={isSubmitting}
                      onClick={() => handleUpdateInstitutionStatus(reviewingInstitution.student_id, 'approved')}
                      className="px-8 py-3 bg-blue-600 text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                   >
                      Approve Institution
                   </button>
                </div>
 
             </div>
          </div>,
          document.body
        )}

      </div>
    </AdminDashboardLayout>
  );
};

export default AdminDashboard;
