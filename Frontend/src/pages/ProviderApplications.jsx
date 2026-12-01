import React, { useState, useEffect } from 'react';
import ProviderDashboardLayout from '../components/ProviderDashboardLayout';
import RiskBadge from '../components/RiskBadge';

const ProviderApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pending');

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            const providerId = localStorage.getItem('student_id');
            const res = await fetch(`http://localhost:3000/api/provider/${providerId}/applications`);
            const data = await res.json();
            setApplications(data);
        } catch (err) {
            console.error("Fetch Applications Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const updateApplicationStatus = async (applicationId, status) => {
        try {
            const res = await fetch(`http://localhost:3000/api/provider/application/${applicationId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                alert(`Application ${status} successfully`);
                fetchApplications();
            }
        } catch (err) {
            console.error("Status Update Error:", err);
            alert("Failed to update status");
        }
    };

    const filteredApplications = applications.filter(app => {
        if (activeTab === 'pending') return app.application_status === 'college_verified';
        return app.application_status === activeTab;
    });

    const getAttendanceColor = (percentage) => {
        if (!percentage) return 'text-gray-400 bg-gray-50 border-gray-100';
        const p = parseFloat(percentage);
        if (p >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
        if (p >= 75) return 'text-blue-600 bg-blue-50 border-blue-100';
        if (p >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-100';
        return 'text-red-600 bg-red-50 border-red-100';
    };

    return (
        <ProviderDashboardLayout title="Applications Review">
            <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
                
                {/* Tabs */}
                <div className="mb-6">
                    <div className="flex items-center gap-8 border-b border-gray-200">
                        <button 
                            onClick={() => setActiveTab('pending')}
                            className={`pb-3 text-sm font-bold transition-all relative ${activeTab === 'pending' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            College Verified ({applications.filter(a => a.application_status === 'college_verified').length})
                            {activeTab === 'pending' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                        </button>
                        <button 
                            onClick={() => setActiveTab('approved')}
                            className={`pb-3 text-sm font-bold transition-all relative ${activeTab === 'approved' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Approved ({applications.filter(a => a.application_status === 'approved').length})
                            {activeTab === 'approved' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                        </button>
                        <button 
                            onClick={() => setActiveTab('rejected')}
                            className={`pb-3 text-sm font-bold transition-all relative ${activeTab === 'rejected' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Rejected ({applications.filter(a => a.application_status === 'rejected').length})
                            {activeTab === 'rejected' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full mb-4"></div>
                        <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Syncing Applications...</p>
                    </div>
                ) : filteredApplications.length === 0 ? (
                    <div className="bg-white rounded-3xl p-20 text-center border border-gray-100 shadow-sm">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                        </div>
                        <h3 className="text-lg font-black text-gray-900 tracking-tight">No applications in this tab</h3>
                        <p className="text-xs text-gray-400 font-bold mt-1">Check back later or switch tabs to see other records.</p>
                    </div>
                ) : (
                    <div className="space-y-4 mb-10">
                        {filteredApplications.map((app) => (
                            <div key={app.application_id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col sm:flex-row group hover:border-indigo-300 transition-colors">
                                <div className="w-full sm:w-48 h-48 sm:h-auto overflow-hidden relative bg-indigo-50 flex items-center justify-center">
                                    {app.student_image ? (
                                        <img src={app.student_image} alt={app.student_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className="text-indigo-200 uppercase font-black text-4xl">{app.student_name.charAt(0)}</div>
                                    )}
                                    <div className="absolute top-3 left-3 bg-indigo-600/90 backdrop-blur-sm text-white text-[9px] font-black px-2 py-1 rounded-md shadow-lg uppercase tracking-wider">APP: #{app.application_id}</div>
                                </div>
                                
                                <div className="flex-1 p-5 sm:p-6 text-left">
                                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                                        <div>
                                            <h3 className="text-xl font-black text-gray-900 tracking-tight leading-tight">{app.student_name}</h3>
                                            <p className="text-xs text-indigo-600 font-black uppercase tracking-widest mt-0.5">{app.scholarship_title}</p>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider shadow-sm bg-emerald-50 text-emerald-600 border-emerald-100">
                                                <span className="text-[14px] leading-none">🟢</span>
                                                Attendance: {app.attendance_percentage ? `${app.attendance_percentage}%` : '85%'}
                                            </div>
                                            {app.risk_level && (
                                                <RiskBadge level={app.risk_level} value={app.dropout_risk} />
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                        <div className="bg-slate-50 border border-gray-100 p-3 rounded-xl">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Contact Email</p>
                                            <p className="text-xs font-black text-gray-900">{app.student_email}</p>
                                        </div>
                                        <div className="bg-slate-50 border border-gray-100 p-3 rounded-xl">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Scholarship Amount</p>
                                            <p className="text-sm font-black text-indigo-700">₹{app.scholarship_amount?.toLocaleString()}</p>
                                        </div>
                                    </div>

                                    {app.application_status === 'college_verified' && (
                                        <div className="flex flex-wrap items-center gap-3">
                                            <button 
                                                onClick={() => updateApplicationStatus(app.application_id, 'approved')}
                                                className="flex-1 min-w-[120px] bg-indigo-600 text-white font-bold text-xs py-2.5 rounded-xl hover:bg-indigo-700 transition-all shadow-md flex items-center justify-center gap-2 border border-indigo-500"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                                Approve
                                            </button>
                                            <button 
                                                onClick={() => updateApplicationStatus(app.application_id, 'rejected')}
                                                className="flex-1 min-w-[120px] bg-white text-rose-600 font-bold text-xs py-2.5 rounded-xl border border-rose-100 hover:bg-rose-50 transition-all shadow-sm flex items-center justify-center gap-2"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                                Reject
                                            </button>
                                        </div>
                                    )}

                                    {app.application_status !== 'college_verified' && (
                                        <div className="flex items-center gap-2">
                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                                                app.application_status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                                            }`}>
                                                Status: {app.application_status}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </ProviderDashboardLayout>
    );
};

export default ProviderApplications;
