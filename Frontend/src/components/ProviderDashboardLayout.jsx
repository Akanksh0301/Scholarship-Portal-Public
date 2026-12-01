import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const ProviderDashboardLayout = ({ children, title = 'Provider Dashboard' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [statusInfo, setStatusInfo] = useState({ status: 'pending', feedback: '' });
  const location = useLocation();
  const providerId = localStorage.getItem('student_id');

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/provider/${providerId}/status`);
        if (res.ok) {
          const data = await res.json();
          setStatusInfo({ status: data.approval_status, feedback: data.approval_feedback });
          localStorage.setItem('approval_status', data.approval_status);
        }
      } catch (err) {
        console.error("Status fetch error:", err);
      }
    };
    if (providerId) fetchStatus();
  }, [providerId]);

  const navLinks = [
    { name: 'Dashboard', path: '/provider-dashboard', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
    { name: 'Post Scholarship', path: '/provider-post-scholarship', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>, disabled: statusInfo.status !== 'approved' },
    { name: 'Manage Scholarships', path: '/provider-manage-scholarships', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg> },
    { name: 'Applications', path: '/provider-applications', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-gray-900">
      
      {/* Left Sidebar */}
      <aside className={`fixed inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition duration-300 ease-in-out w-60 bg-white border-r border-gray-200 flex flex-col shadow-sm z-50`}>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-black text-indigo-600 tracking-tight">EduPortal</Link>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-gray-500 hover:text-indigo-600">
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
          {navLinks.map((link) => (
            link.disabled ? (
              <div 
                key={link.name}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 cursor-not-allowed text-sm font-semibold italic grayscale opacity-60"
                title="Account Must Be Approved To Post Scholarships"
              >
                {link.icon}
                {link.name}
              </div>
            ) : (
              <Link 
                key={link.name}
                to={link.path} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-semibold ${
                  location.pathname === link.path 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-700'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            )
          ))}

          <div className="mt-auto pt-4 border-t border-gray-100">
            <Link to="/" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors text-sm font-semibold">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              Logout
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 h-16 flex items-center justify-between flex-shrink-0 relative z-10 w-full">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-500 hover:text-indigo-600 p-1 rounded-md hover:bg-gray-100 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/provider-edit-profile" title="Organization Profile" className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm shadow-inner hover:ring-2 hover:ring-indigo-500 hover:ring-offset-2 transition-all cursor-pointer">
              Org
            </Link>
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100 hidden sm:block">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <Link 
              to="/provider-post-scholarship" 
              className={`flex items-center gap-1.5 ${statusInfo.status !== 'approved' ? 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-60' : 'bg-indigo-600 text-white hover:bg-indigo-700'} px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 outline-none`}
              onClick={(e) => statusInfo.status !== 'approved' && e.preventDefault()}
              title={statusInfo.status !== 'approved' ? "Profile Under Review" : "Post New Program"}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              <span className="hidden sm:inline">New Scholarship</span>
              <span className="sm:hidden">New</span>
            </Link>
          </div>
        </header>

        {/* Global Status Banner */}
        {statusInfo.status === 'pending' && (
          <div className="bg-orange-50 border-b border-orange-100 px-6 py-3 flex items-center justify-between animate-fade-in text-left">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              </div>
              <div>
                <p className="text-xs font-black text-orange-800 uppercase tracking-widest">Account Under Review</p>
                <p className="text-[10px] font-bold text-orange-600 mt-0.5 uppercase">Our administrators are currently verifying your organization details. Scholarship posting is locked.</p>
              </div>
            </div>
            <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest bg-white/50 px-3 py-1 rounded-full border border-orange-200">Pending</span>
          </div>
        )}

        {statusInfo.status === 'rejected' && (
          <div className="bg-red-50 border-b border-red-100 px-6 py-3 flex items-center justify-between animate-fade-in text-left">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <div>
                <p className="text-xs font-black text-red-800 uppercase tracking-widest">Verification Rejected</p>
                <p className="text-[10px] font-bold text-red-600 mt-0.5 uppercase italic">Reason: {statusInfo.feedback || "Details provided do not meet our criteria."} Please update your profile.</p>
              </div>
            </div>
            <Link to="/provider-edit-profile" className="text-[10px] font-black text-white bg-red-600 px-4 py-1.5 rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-100 uppercase tracking-widest">Update Profile</Link>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto w-full px-4 text-left sm:px-6 lg:px-8 py-6 md:py-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-gray-900/50 z-40 md:hidden"
        ></div>
      )}
    </div>
  );
};

export default ProviderDashboardLayout;
