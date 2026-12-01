import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminDashboardLayout = ({ children, title = 'Admin Dashboard' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Overview', path: '/admin-dashboard', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> },
    { name: 'Analytics', path: '#', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      
      {/* Left Sidebar */}
      <aside className={`fixed inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition duration-300 ease-in-out w-64 bg-white flex flex-col border-r border-slate-100 shadow-[2px_0_12px_rgba(0,0,0,0.02)] z-50`}>
        <div className="p-8 flex items-center h-24">
           <Link to="/" className="text-xl font-bold text-blue-600 tracking-tight hover:opacity-80 transition-opacity">Admin</Link>
        </div>
        
        <nav className="flex-1 px-4 py-8 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.path} 
              className={`flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all text-sm font-semibold ${
                location.pathname === link.path 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600 hover:translate-x-1'
              }`}
            >
              <span className={`transition-colors ${location.pathname === link.path ? 'text-white' : 'text-slate-400'}`}>
                {link.icon}
              </span>
              {link.name}
            </Link>
          ))}

          <div className="mt-auto px-4 py-8 border-t border-slate-50">
            <Link to="/" className="flex items-center gap-4 px-5 py-3.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 rounded-2xl transition-all text-sm font-semibold group">
              <svg className="w-5 h-5 text-slate-400 group-hover:text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              Exit System
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50/50">
        
        {/* Header */}
        <header className="bg-white px-8 sm:px-12 h-24 flex items-center justify-between flex-shrink-0 relative z-10 w-full border-b border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-6">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-slate-400 hover:text-blue-600 p-2.5 rounded-2xl bg-slate-50 transition-all">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight">{title}</h1>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Profile/Actions could go here */}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto w-full px-8 sm:px-12 py-12">
          <div className="max-w-7xl mx-auto space-y-10">
            {children}
          </div>
        </div>
      </main>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-indigo-950/40 backdrop-blur-sm z-[60] md:hidden transition-all duration-300"
        ></div>
      )}
    </div>
  );
};

export default AdminDashboardLayout;
