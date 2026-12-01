import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ProviderEditProfile = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isComplete = localStorage.getItem('providerProfileComplete');
    if (isComplete !== 'true') {
      navigate('/provider-registration');
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Organization Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-gray-900">
      
      {/* Left Sidebar */}
      <aside className={`fixed inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition duration-300 ease-in-out w-60 bg-white border-r border-gray-200 flex flex-col shadow-sm z-50`}>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-black text-indigo-600 tracking-tight">EduGuard AI</Link>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-gray-500 hover:text-indigo-600">
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
          <Link to="/provider-profile" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors text-sm font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            Dashboard
          </Link>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors text-sm font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
            Post Scholarship
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors text-sm font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            Manage Scholarships
          </a>
          <Link to="/provider-applications" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors text-sm font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            Applications
          </Link>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors text-sm font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
            Analytics
          </a>

          <div className="mt-auto pt-4">
            <Link to="/" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors text-sm font-semibold">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              Logout
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Navbar */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 h-16 flex items-center justify-between flex-shrink-0 relative z-10 w-full">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-500 hover:text-indigo-600 p-1 rounded-md hover:bg-gray-100 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-xl font-bold text-gray-800">Organization Profile</h1>
          </div>
          <div className="flex items-center gap-4">
             <Link to="/provider-edit-profile" title="Organization Profile" className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm shadow-inner cursor-default">
               Org
             </Link>
          </div>
        </header>

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-8 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            
            <div className="mb-6 border-b border-gray-100 pb-4">
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Edit Profile</h1>
              <p className="text-sm text-gray-500 mt-1">Update your organization's public details and contact information.</p>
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

              {/* Actions */}
              <div className="flex flex-col-reverse sm:flex-row justify-between items-center pt-2 pb-10 gap-4">
                <button type="button" className="w-full sm:w-auto px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm text-sm focus:ring-2 focus:ring-offset-2 focus:ring-gray-200 outline-none">
                  Cancel
                </button>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <button type="submit" className="w-full sm:w-auto px-8 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 text-sm focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 outline-none">
                    Update Profile
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                </div>
              </div>

            </form>

          </div>
        </div>
      </main>

      {/* Mobile Shadow Overlay when Sidebar is open */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-gray-900/50 z-40 md:hidden"
        ></div>
      )}

    </div>
  );
};

export default ProviderEditProfile;
