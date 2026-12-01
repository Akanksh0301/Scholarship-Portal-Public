import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProviderDashboardLayout from '../components/ProviderDashboardLayout';

const ProviderProfile = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const onboardingCompleted = localStorage.getItem('onboarding_completed');
    const role = localStorage.getItem('user_role');
    
    // Guard: Only for providers
    if (role === 'provider' && onboardingCompleted === 'false') {
      navigate('/provider-registration');
    }
  }, [navigate]);

  return (
    <ProviderDashboardLayout title="Provider Dashboard">
       <div className="space-y-6 animate-fade-in">
          
          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
             {/* Card 1 */}
             <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col gap-3 transition-transform hover:-translate-y-0.5">
               <div className="flex items-start justify-between">
                 <div className="w-11 h-11 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm">
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                 </div>
                 <span className="text-xs font-bold text-indigo-700 bg-indigo-100 flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-indigo-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M7 11l5-5m0 0l5 5m-5-5v12" /></svg>
                    12%
                 </span>
               </div>
               <div className="mt-2">
                 <h3 className="text-sm font-semibold text-gray-500">Total Scholarships Posted</h3>
                 <p className="text-3xl font-black text-gray-900 mt-0.5 tracking-tight">124</p>
               </div>
             </div>

             {/* Card 2 */}
             <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col gap-3 transition-transform hover:-translate-y-0.5">
               <div className="flex items-start justify-between">
                 <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                 </div>
                 <span className="text-xs font-bold text-indigo-700 bg-indigo-100 flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-indigo-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M7 11l5-5m0 0l5 5m-5-5v12" /></svg>
                    45%
                 </span>
               </div>
               <div className="mt-2">
                 <h3 className="text-sm font-semibold text-gray-500">Applications Received</h3>
                 <p className="text-3xl font-black text-gray-900 mt-0.5 tracking-tight">8,942</p>
               </div>
             </div>

             {/* Card 3 */}
             <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex flex-col gap-3 transition-transform hover:-translate-y-0.5">
               <div className="flex items-start justify-between">
                 <div className="w-11 h-11 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm">
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                 </div>
                 <span className="text-xs font-bold text-gray-600 bg-gray-100 flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-gray-200">
                    <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" /></svg>
                    2%
                 </span>
               </div>
               <div className="mt-2">
                 <h3 className="text-sm font-semibold text-gray-500">Approval Rate</h3>
                 <p className="text-3xl font-black text-gray-900 mt-0.5 tracking-tight">14.5%</p>
               </div>
             </div>
          </div>

          {/* Middle Section: Trends & Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             {/* Chart */}
             <div className="lg:col-span-2 bg-white px-5 py-5 sm:px-6 rounded-xl border border-gray-200/80 shadow-sm flex flex-col min-h-[300px]">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg font-bold text-gray-900">Application Trends</h2>
                  <select className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-sm font-semibold text-gray-700 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer transition-colors">
                    <option>Last 30 Days</option>
                    <option>Last 3 Months</option>
                    <option>This Year</option>
                  </select>
                </div>
                {/* Simulated SVG Graph */}
                <div className="flex-1 w-full pl-2 relative mt-4 text-left">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs font-medium text-gray-400 pointer-events-none">
                    <span>400</span><span>300</span><span>200</span><span>100</span><span>0</span>
                  </div>
                  <div className="absolute top-0 bottom-6 left-10 right-0 border-l border-b border-gray-200">
                    {/* Horizontal grid lines */}
                    <div className="absolute w-full border-t border-gray-100/60 top-0"></div>
                    <div className="absolute w-full border-t border-gray-100/60 top-1/4"></div>
                    <div className="absolute w-full border-t border-gray-100/60 top-1/2"></div>
                    <div className="absolute w-full border-t border-gray-100/60 top-3/4"></div>
                    
                    {/* The responsive chart line */}
                    <svg className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                       <defs>
                         <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25"/>
                           <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0"/>
                         </linearGradient>
                       </defs>
                       <path d="M 0 80 C 15 80, 20 40, 35 50 C 50 60, 60 20, 75 30 C 90 40, 95 10, 100 10 L 100 100 L 0 100 Z" fill="url(#chartGradient)" />
                       <path d="M 0 80 C 15 80, 20 40, 35 50 C 50 60, 60 20, 75 30 C 90 40, 95 10, 100 10" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                       <circle cx="35" cy="50" r="4" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                       <circle cx="75" cy="30" r="4" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                       <circle cx="100" cy="10" r="4" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-10 right-0 flex justify-between text-xs font-medium text-gray-400 pl-2">
                     <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
                  </div>
                </div>
             </div>

             {/* AI Insights Card */}
             <div className="bg-gradient-to-br from-indigo-700 to-blue-800 rounded-xl shadow-lg p-6 flex flex-col text-white relative overflow-hidden min-h-[300px]">
                <div className="absolute -top-4 -right-4 p-4 opacity-10 pointer-events-none">
                  <svg className="w-32 h-32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <svg className="w-6 h-6 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  <h2 className="text-lg font-bold">AI Insights</h2>
                </div>
                <p className="text-indigo-100 text-sm leading-relaxed mb-6 font-medium relative z-10 flex-1">
                  Based on recent application trends, interest for the <strong className="text-white">"Women in Tech"</strong> scholarship has increased by 45% this week. Consider extending the deadline to capture more top-tier candidates.
                </p>
                <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors text-sm w-full backdrop-blur-md relative z-10 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-indigo-800 outline-none">
                  Generate Full Report
                </button>
              </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-8">
             
             {/* Table */}
             <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200/80 shadow-sm flex flex-col overflow-hidden">
                <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">Active Scholarships</h2>
                  <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 group">
                     View All 
                     <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-gray-50/70 text-gray-500 font-semibold border-b border-gray-100">
                      <tr>
                        <th className="px-5 py-3">Title</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Applications</th>
                        <th className="px-5 py-3 text-right">Deadline</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-5 py-3.5 font-bold text-gray-900 border-l-2 border-indigo-600">Merit Excellence Award</td>
                        <td className="px-5 py-3.5"><span className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full text-xs font-bold border border-indigo-100/50">Active</span></td>
                        <td className="px-5 py-3.5 font-semibold text-right">1,245</td>
                        <td className="px-5 py-3.5 text-right font-medium text-gray-500">Oct 30, 2026</td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-5 py-3.5 font-bold text-gray-900 border-l-2 border-transparent">Women in Tech</td>
                        <td className="px-5 py-3.5"><span className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full text-xs font-bold border border-indigo-100/50">Active</span></td>
                        <td className="px-5 py-3.5 font-semibold text-right">832</td>
                        <td className="px-5 py-3.5 text-right font-medium text-gray-500">Nov 15, 2026</td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-5 py-3.5 font-bold text-gray-900 border-l-2 border-transparent">Design Innovators</td>
                        <td className="px-5 py-3.5"><span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-xs font-bold border border-gray-200/50">Draft</span></td>
                        <td className="px-5 py-3.5 font-semibold text-right text-gray-400">-</td>
                        <td className="px-5 py-3.5 text-right font-medium text-gray-500">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
             </div>

             {/* Notifications */}
             <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm flex flex-col h-full overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  <div className="flex gap-3.5 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-100 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" /></svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 leading-tight mb-0.5">Application received</p>
                      <p className="text-xs text-gray-500 line-clamp-1">Sarah Jenkins applied for Women in Tech.</p>
                      <p className="text-[10px] font-medium text-gray-400 mt-1">10 min ago</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>
       </div>
    </ProviderDashboardLayout>
  );
};

export default ProviderProfile;
