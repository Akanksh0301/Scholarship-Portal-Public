import React, { useState, useEffect } from 'react';
import InstitutionDashboardLayout from '../components/InstitutionDashboardLayout';

const InstitutionApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const [profileLoading, setProfileLoading] = useState(false);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            const adminId = localStorage.getItem('student_id');
            const res = await fetch(`http://localhost:3000/api/institution_admin/${adminId}/applications`);
            const data = await res.json();
            setApplications(data);
        } catch (err) {
            console.error("Fetch Applications Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchFullProfile = async (studentId) => {
        try {
            setProfileLoading(true);
            const res = await fetch(`http://localhost:3000/api/institution_admin/student/${studentId}/full-profile`);
            const data = await res.json();
            setSelectedStudent(data);
            setShowProfile(true);
        } catch (err) {
            console.error("Fetch Profile Error:", err);
            alert("Failed to load student profile");
        } finally {
            setProfileLoading(false);
        }
    };

    const [attendancePercentage, setAttendancePercentage] = useState('');

    const updateStatus = async (applicationId, status) => {
        try {
            const res = await fetch(`http://localhost:3000/api/institution_admin/application/${applicationId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    status,
                    attendancePercentage: attendancePercentage || null
                })
            });
            if (res.ok) {
                alert(`Application ${status} successfully`);
                setAttendancePercentage(''); // Clear after use
                fetchApplications(); // Refresh list
            }
        } catch (err) {
            console.error("Status Update Error:", err);
        }
    };

    const InfoBlock = ({ label, value }) => (
        <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-50">
            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">{label}</p>
            <p className="text-sm font-bold text-indigo-900">{value || 'N/A'}</p>
        </div>
    );

    return (
        <InstitutionDashboardLayout title="Scholarship Applications">
            <div className="animate-fade-in space-y-8">
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="text-3xl font-black text-indigo-950 tracking-tight">Applications Tracking</h2>
                        <p className="text-sm font-bold text-indigo-300 mt-1 uppercase tracking-widest">Verification Queue</p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center h-64 bg-white rounded-[2.5rem] border border-indigo-50 shadow-sm">
                        <div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full mb-4"></div>
                        <p className="text-[10px] font-black text-indigo-300 tracking-widest uppercase">Fetching Data...</p>
                    </div>
                ) : applications.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] p-20 text-center border border-indigo-50 shadow-sm">
                         <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-indigo-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                         </div>
                         <h3 className="text-xl font-black text-indigo-950 tracking-tight mb-2">No applications yet</h3>
                         <p className="text-sm font-bold text-indigo-300">Wait for students to apply for scholarships from your institution.</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-[2.5rem] border border-indigo-50 shadow-sm overflow-hidden">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-indigo-50/30 border-b border-indigo-50">
                                    <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-widest">Student Name</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-widest">Scholarship</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-widest text-right">Amount</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-widest">Date Applied</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-widest text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-indigo-50">
                                {applications.map((app) => (
                                    <tr key={app.application_id} className="hover:bg-indigo-50/20 transition-colors group">
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-black text-indigo-950">{app.student_name}</p>
                                            <p className="text-[10px] font-bold text-indigo-300 group-hover:text-indigo-400 transition-colors">{app.student_email}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-bold text-indigo-900 leading-snug">{app.scholarship_title}</p>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <p className="text-sm font-black text-indigo-600 tracking-tight">₹{app.scholarship_amount?.toLocaleString()}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-xs font-bold text-indigo-500">{new Date(app.created_at).toLocaleDateString()}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                                app.application_status === 'pending' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                                                app.application_status === 'college_verified' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                                                app.application_status === 'approved' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                'bg-rose-50 text-rose-600 border border-rose-100'
                                            }`}>
                                                {app.application_status === 'college_verified' ? 'Verified' : app.application_status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <button 
                                                onClick={() => fetchFullProfile(app.student_id)}
                                                className="bg-indigo-600 text-white p-3 rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100/50"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Comprehensive Student Profile Modal */}
            {showProfile && selectedStudent && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-indigo-950/40 backdrop-blur-md" onClick={() => setShowProfile(false)} />
                    <div className="relative w-full max-w-6xl max-h-[90vh] bg-white rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-zoom-in">
                        {/* Header */}
                        <div className="p-8 border-b border-indigo-50 flex justify-between items-center bg-indigo-50/30">
                            <div>
                                <h3 className="text-2xl font-black text-indigo-950 tracking-tight">Student Comprehensive Profile</h3>
                                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mt-1">Institutional Verification Review</p>
                            </div>
                            <button onClick={() => setShowProfile(false)} className="p-3 hover:bg-white rounded-2xl transition-colors text-indigo-400">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        {/* Content Scrollable Area */}
                        <div className="flex-1 overflow-y-auto p-10 space-y-12">
                            {/* Personal & Family Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                                <div className="lg:col-span-2 space-y-8">
                                    <section>
                                        <h4 className="text-sm font-black text-indigo-950 uppercase tracking-widest mb-6 flex items-center gap-2">
                                            <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                                            Personal Identity
                                        </h4>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                            <InfoBlock label="Full Name" value={selectedStudent.student?.name} />
                                            <InfoBlock label="Gender" value={selectedStudent.personal?.gender} />
                                            <InfoBlock label="Date of Birth" value={selectedStudent.personal?.dob} />
                                            <InfoBlock label="Category" value={selectedStudent.personal?.category} />
                                            <InfoBlock label="Marital Status" value={selectedStudent.personal?.marital_status} />
                                            <InfoBlock label="Mobile" value={selectedStudent.student?.phone} />
                                        </div>
                                    </section>

                                    <section>
                                        <h4 className="text-sm font-black text-indigo-950 uppercase tracking-widest mb-6 flex items-center gap-2">
                                            <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                                            Financial Background
                                        </h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center justify-between">
                                                <div>
                                                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Annual Family Income</p>
                                                    <p className="text-xl font-black text-emerald-900">₹{selectedStudent.income?.family_income?.toLocaleString()}</p>
                                                </div>
                                                <svg className="w-10 h-10 text-emerald-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            </div>
                                            <InfoBlock label="Income Certificate No." value={selectedStudent.income?.income_certificate_number} />
                                        </div>
                                    </section>
                                </div>

                                <div className="space-y-8 bg-indigo-50/30 p-8 rounded-[2.5rem] border border-indigo-50">
                                    <h4 className="text-sm font-black text-indigo-900 uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                                        Contact Info
                                    </h4>
                                    <div className="space-y-4">
                                        <InfoBlock label="Email Address" value={selectedStudent.student?.email} />
                                        <InfoBlock label="Guardian Contact" value={selectedStudent.personal?.guardian_mobile} />
                                        <div className="p-4 bg-white rounded-2xl border border-indigo-50">
                                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Address</p>
                                            <p className="text-xs font-bold text-indigo-900 leading-relaxed">{selectedStudent.personal?.address}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Education History */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                <section className="space-y-6">
                                    <h4 className="text-sm font-black text-indigo-950 uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                                        Current Academic Status
                                    </h4>
                                    <div className="space-y-4">
                                        {selectedStudent.currentEducation?.map((edu, i) => (
                                            <div key={i} className="bg-white p-6 rounded-3xl border border-indigo-100 shadow-sm flex justify-between items-center">
                                                <div>
                                                    <p className="text-lg font-black text-indigo-950 tracking-tight">{edu.stream}</p>
                                                    <p className="text-xs font-bold text-indigo-400">{edu.qualification_level} • Year {edu.year_of_study}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xl font-black text-indigo-600">{edu.percentage}%</p>
                                                    <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">{edu.status}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="space-y-6">
                                    <h4 className="text-sm font-black text-indigo-950 uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                                        Past Performance
                                    </h4>
                                    <div className="space-y-4">
                                        {selectedStudent.pastEducation?.map((edu, i) => (
                                            <div key={i} className="bg-white p-6 rounded-3xl border border-indigo-100 shadow-sm flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500 font-black text-xs uppercase">
                                                        {edu.qualification_level?.slice(0, 3)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-indigo-900">{edu.school_name}</p>
                                                        <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">{edu.qualification_level}</p>
                                                    </div>
                                                </div>
                                                <p className="text-md font-black text-indigo-600">{edu.percentage}%</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            {/* Documents Review */}
                            <section>
                                <h4 className="text-sm font-black text-indigo-950 uppercase tracking-widest mb-6 flex items-center gap-2">
                                    <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                                    Submitted Certification
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {selectedStudent.documents?.map((doc, i) => (
                                        <div key={i} className="group bg-slate-50 p-6 rounded-[2rem] border border-gray-100 flex flex-col items-center text-center hover:bg-white hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50 transition-all transition-transform">
                                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                                            </div>
                                            <p className="text-[10px] font-black text-indigo-950 uppercase tracking-widest mb-1 truncate w-full">{doc.doc_type?.replace(/_/g, ' ')}</p>
                                            <a 
                                                href={doc.file_url} 
                                                target="_blank" 
                                                rel="noreferrer"
                                                className="mt-4 px-6 py-2.5 bg-white border border-indigo-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                                            >
                                                Review
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Attendance Management */}
                            <section className="bg-indigo-50/20 p-8 rounded-[2.5rem] border border-indigo-100/50">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-50">
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-black text-indigo-950 uppercase tracking-widest leading-none">Attendance Verification</h4>
                                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1">Manual Institution Entry</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="relative group flex-1 md:w-48">
                                            <input 
                                                type="number" 
                                                step="0.01"
                                                min="0"
                                                max="100"
                                                value={attendancePercentage}
                                                onChange={(e) => setAttendancePercentage(e.target.value)}
                                                placeholder="e.g. 85.50"
                                                className="w-full bg-white border border-indigo-100 text-indigo-950 font-black text-xs px-6 py-4 rounded-2xl focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 outline-none transition-all placeholder:text-indigo-200"
                                            />
                                            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-black text-indigo-300">%</span>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Footer Actions */}
                        <div className="p-8 border-t border-indigo-50 bg-indigo-50/20 flex justify-end gap-4">
                             {applications.find(a => a.student_id === selectedStudent.student.id)?.application_status === 'pending' ? (
                                <>
                                    <button 
                                        onClick={() => { updateStatus(applications.find(a => a.student_id === selectedStudent.student.id).application_id, 'rejected'); setShowProfile(false); }}
                                        className="px-8 py-4 bg-white border border-rose-200 text-rose-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-rose-50 transition-all shadow-sm"
                                    >
                                        Reject Application
                                    </button>
                                    <button 
                                        onClick={() => { updateStatus(applications.find(a => a.student_id === selectedStudent.student.id).application_id, 'college_verified'); setShowProfile(false); }}
                                        className="px-10 py-4 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                                    >
                                        Verify & Approve Profile
                                    </button>
                                </>
                             ) : (
                                <div className="flex items-center gap-3 px-6 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <p className="text-sm font-black text-emerald-700 uppercase tracking-widest">
                                        {applications.find(a => a.student_id === selectedStudent.student.id)?.application_status === 'approved' 
                                            ? 'Fully Approved by Provider' 
                                            : 'Institutional Verification Complete'}
                                    </p>
                                </div>
                             )}
                        </div>
                    </div>
                </div>
            )}
        </InstitutionDashboardLayout>
    );
};

export default InstitutionApplications;
