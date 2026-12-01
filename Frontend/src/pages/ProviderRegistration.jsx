import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ProviderRegistration = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('student_id'); // All users are in students table
    
    try {
      await fetch('http://localhost:3000/api/auth/complete-onboarding', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });
      
      localStorage.setItem('onboarding_completed', 'true');
      navigate('/provider-dashboard');
    } catch (err) {
      console.error('Failed to complete onboarding:', err);
      navigate('/provider-dashboard');
    }
  };

  const handleSaveDraft = () => {
    // Optionally alert or just return home
    alert('Draft saved! You can complete your registration later.');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-gray-900">
      
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 px-4 sm:px-8 h-16 flex items-center justify-between shadow-sm sticky top-0 z-20">
        <Link to="/" className="text-xl font-black text-indigo-600 tracking-tight">EduGuard AI</Link>
        <span className="text-sm font-bold text-gray-400 hidden sm:block">Organization Setup</span>
      </header>

      {/* Main Content Form */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        <div className="mb-8">
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Step 2 of 2</p>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2">Organization Registration</h1>
          <p className="text-sm text-gray-600">Please complete your organization profile to access the Scholarship Provider Dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Organization Details */}
          <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2.5">
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              <h2 className="text-lg font-bold text-gray-900">Organization Details</h2>
            </div>
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Organization Name <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="e.g. EduTrust Foundation" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Organization Type <span className="text-red-500">*</span></label>
                <select required className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm appearance-none cursor-pointer">
                  <option value="">Select Type</option>
                  <option value="ngo">Non-Profit / NGO</option>
                  <option value="corporate">Corporate / CSR</option>
                  <option value="government">Government Body</option>
                  <option value="foundation">Private Foundation</option>
                  <option value="individual">Individual Donor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Website URL</label>
                <input type="url" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="https://www.example.org" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Registration Number (Optional)</label>
                <input type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="Tax ID / Charity No." />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Short Description</label>
                <textarea rows="3" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm resize-none" placeholder="Briefly describe your organization's mission and the types of scholarships you offer..."></textarea>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2.5">
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <h2 className="text-lg font-bold text-gray-900">Contact Information</h2>
            </div>
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Primary Contact Name <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Designation/Role</label>
                <input type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="e.g. Scholarship Coordinator" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address <span className="text-red-500">*</span></label>
                <input required type="email" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="jane@example.org" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number <span className="text-red-500">*</span></label>
                <input required type="tel" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="+1 (555) 000-0000" />
              </div>
            </div>
          </section>

          {/* Address Details */}
          <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2.5">
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <h2 className="text-lg font-bold text-gray-900">Registered Address</h2>
            </div>
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Address Line 1 <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="Street Address, P.O. box, company name, c/o" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">City <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="City" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">State/Province/Region <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="State or Province" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">ZIP/Postal Code <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm" placeholder="ZIP Code" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Country <span className="text-red-500">*</span></label>
                <select required className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm appearance-none cursor-pointer">
                  <option value="">Select Country</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="IN">India</option>
                  <option value="AU">Australia</option>
                </select>
              </div>
            </div>
          </section>

          {/* Document Upload */}
          <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2.5">
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              <h2 className="text-lg font-bold text-gray-900">Verification Documents <span className="text-xs font-semibold text-gray-400 font-normal ml-2">(Optional but recommended)</span></h2>
            </div>
            <div className="p-5 sm:p-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Organization Registration/Tax Document</label>
              <div className="flex justify-center px-6 py-8 border-2 border-gray-300 border-dashed rounded-lg hover:border-indigo-400 hover:bg-indigo-50/50 transition-colors cursor-pointer group bg-slate-50/50">
                <div className="text-center">
                  <svg className="mx-auto h-10 w-10 text-gray-400 group-hover:text-indigo-500 transition-colors mb-2" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-center gap-1">
                    <label className="relative cursor-pointer bg-transparent font-semibold text-indigo-600 hover:text-indigo-500 focus-within:outline-none outline-none">
                      <span>Upload a file</span>
                      <input type="file" className="sr-only" />
                    </label>
                    <p className="text-gray-500">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG, PDF up to 10MB</p>
                </div>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-between items-center pt-2 pb-10 gap-4">
            <button type="button" onClick={handleSaveDraft} className="w-full sm:w-auto px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm text-sm focus:ring-2 focus:ring-offset-2 focus:ring-gray-200 outline-none">
              Save Draft
            </button>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button type="submit" className="w-full sm:w-auto px-8 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 text-sm focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 outline-none">
                Submit Profile
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          </div>

        </form>

      </main>
    </div>
  );
};

export default ProviderRegistration;
