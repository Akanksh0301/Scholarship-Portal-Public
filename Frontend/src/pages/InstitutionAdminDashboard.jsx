import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InstitutionDashboardLayout from '../components/InstitutionDashboardLayout';
import StatCard from '../components/StatCard';

const InstitutionAdminDashboard = () => {
    const navigate = useNavigate();
    const [statusData, setStatusData] = useState(null);
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ pending: 0, enrolled: 0, totalScholarships: 0, verifiedRate: '0%' });

    useEffect(() => {
        const studentId = localStorage.getItem('student_id');
        if (!studentId) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                // 1. Fetch Status
                const statusRes = await fetch(`http://localhost:3000/api/institution_admin/${studentId}/status`);
                if (!statusRes.ok) throw new Error("Failed to fetch status");
                const sData = await statusRes.json();
                
                // Sync with localStorage for session consistency
                localStorage.setItem('approval_status', sData.approval_status);
                if (sData.approval_feedback) localStorage.setItem('approval_feedback', sData.approval_feedback);
                
                setStatusData(sData);

                // 2. Fetch Profile if approved
                if (sData.approval_status === 'approved') {
                    const profileRes = await fetch(`http://localhost:3000/api/institution_admin/${studentId}/profile`);
                    if (profileRes.ok) {
                        const pData = await profileRes.json();
                        setProfileData(pData);
                        setStats(prev => ({ ...prev, enrolled: pData.enrolled_count || 0 }));
                    }

                    // 3. Fetch Application Stats
                    const appsRes = await fetch(`http://localhost:3000/api/institution_admin/${studentId}/applications`);
                    if (appsRes.ok) {
                        const appsData = await appsRes.json();
                        
                        const pending = appsData.filter(a => a.application_status === 'pending').length;
                        const verifiedCount = appsData.filter(a => a.application_status === 'approved' || a.application_status === 'college_verified').length;
                        const uniqueScholarships = new Set(appsData.map(a => a.scholarship_title)).size;
                        const verifiedRate = appsData.length > 0 ? Math.round((verifiedCount / appsData.length) * 100) : 0;

                        setStats(prev => ({ 
                            ...prev,
                            pending, 
                            totalScholarships: uniqueScholarships,
                            verifiedRate: `${verifiedRate}%`
                        }));
                    }
                }
            } catch (err) {
                console.error("Dashboard Fetch Error:", err);
            } finally {
                setLoading(false);
            }
        };

        const handleRefresh = () => {
            setLoading(true);
            fetchData();
        };

        fetchData();
    }, [navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center font-sans">
                <div className="flex flex-col items-center">
                    <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full mb-4"></div>
                    <p className="text-slate-400 font-bold tracking-widest uppercase text-[10px]">Loading Workspace...</p>
                </div>
            </div>
        );
    }

    // Pending State
    if (statusData?.approval_status === 'pending') {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans p-4">
                <div className="max-w-lg w-full bg-white rounded-[2rem] p-10 text-center shadow-xl shadow-slate-200/50 border border-slate-100 animate-fade-in-up">
                    <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-12 h-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Verification Pending</h2>
                    <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8 text-center">
                        Your institution profile is currently under review. Our administrators are validating your credentials. You'll gain full access once verified.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                            onClick={() => { setLoading(true); window.location.reload(); }}
                            className="px-8 py-3.5 bg-blue-600 text-white font-bold text-sm tracking-wide rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                            Re-check Status
                        </button>
                        <button 
                            onClick={() => { localStorage.clear(); navigate('/login'); }}
                            className="px-8 py-3.5 bg-white border border-slate-200 text-slate-600 font-bold text-sm tracking-wide rounded-xl hover:bg-slate-50 transition-all"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Rejected State
    if (statusData?.approval_status === 'rejected') {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans p-4">
                <div className="max-w-lg w-full bg-white rounded-[2rem] p-10 text-center shadow-xl shadow-rose-100/20 border border-rose-50">
                    <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-12 h-12 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Access Denied</h2>
                    <p className="text-sm font-medium text-slate-500 leading-relaxed mb-6">
                        Your institution registration could not be verified by our team.
                    </p>
                    {statusData.approval_feedback && (
                        <div className="text-left bg-rose-50 border border-rose-100 p-5 rounded-2xl mb-8">
                            <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-2">Rejection Reason</p>
                            <p className="text-sm font-bold text-rose-700 leading-snug">{statusData.approval_feedback}</p>
                        </div>
                    )}
                    <button 
                        onClick={() => { localStorage.clear(); navigate('/login'); }}
                        className="px-8 py-3.5 bg-rose-600 text-white font-bold text-sm tracking-wide rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-200"
                    >
                        Return to Login
                    </button>
                </div>
            </div>
        );
    }


    return (
        <InstitutionDashboardLayout 
            title="Overview" 
            institutionName={profileData?.institution_name || 'Institution Admin'}
        >
            <div className="animate-fade-in space-y-10">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Enrolled Students" value={stats.enrolled.toString()} icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>} color="blue" />
                    <StatCard title="Active Applications" value={stats.pending.toString()} icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>} color="blue" />
                    <StatCard title="Total Scholarships" value={stats.totalScholarships.toString()} icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>} color="blue" />
                    <StatCard title="Verified Rate" value={stats.verifiedRate} icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} color="blue" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Summary Block */}
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">Current Standing</h3>
                        <div className="space-y-4">
                            <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">Status</p>
                                    <p className="text-sm font-bold text-blue-900">Institution Fully Verified</p>
                                </div>
                                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                </div>
                            </div>
                            <div className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Upcoming Milestone</p>
                                    <p className="text-sm font-bold text-slate-700">Digital ID Card Generation</p>
                                </div>
                                <svg className="w-6 h-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity Mock */}
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">Recent System Logs</h3>
                        <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                            {[
                                { text: 'Profile verification completed by Global Admin', time: '2 hours ago', type: 'system' },
                                { text: 'Authorization letter digitally signed', time: 'Yesterday', type: 'action' },
                                { text: 'New account created on scholarship nexus', time: '3 days ago', type: 'auth' }
                            ].map((log, i) => (
                                <div key={i} className="flex gap-4 relative">
                                    <div className="w-6 h-6 rounded-full bg-white border-[3px] border-blue-500 shrink-0 z-10 shadow-sm" />
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 leading-snug">{log.text}</p>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-wider">{log.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </InstitutionDashboardLayout>
    );
};

export default InstitutionAdminDashboard;
