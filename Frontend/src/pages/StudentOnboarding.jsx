import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StudentProfileForm from '../components/StudentProfileForm';

const StudentOnboarding = () => {
  const navigate = useNavigate();

  const handleOnboardingSubmit = async (data) => {
    console.log('Onboarding Profile Data:', data);
    const userId = localStorage.getItem('student_id');
    
    try {
      await fetch('http://localhost:3000/api/auth/complete-onboarding', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });
      
      localStorage.setItem('onboarding_completed', 'true');
      navigate('/student-dashboard');
    } catch (err) {
      console.error('Failed to complete onboarding:', err);
      // Still navigate for now to not block user, but ideally handle error
      navigate('/student-dashboard');
    }
  };

  const initialData = {
    fullName: localStorage.getItem('user_name') || '',
    email: localStorage.getItem('user_email') || '',
    mobile: localStorage.getItem('user_phone') || ''
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-gray-900">
      
      <header className="bg-white border-b border-gray-200 px-4 sm:px-8 h-12 flex items-center justify-between shadow-sm sticky top-0 z-20">
        <Link to="/" className="text-xl font-black text-indigo-600 tracking-tight">EduPortal</Link>
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest hidden sm:block">Student Onboarding</span>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-10 py-12">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Step 1 of 3</p>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Complete Your Profile</h1>
          </div>
          <div className="w-full sm:w-64 flex flex-col justify-end">
            <div className="flex justify-between items-center mb-2 w-full">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Strength</span>
              <span className="text-sm font-bold text-indigo-600">33%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden shrink-0 shadow-inner">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700 rounded-full" style={{ width: '33%' }}></div>
            </div>
          </div>
        </div>

        <StudentProfileForm 
          onSubmit={handleOnboardingSubmit} 
          submitLabel="Complete Profile"
          showCancel={false}
          initialData={initialData}
        />

      </main>
    </div>
  );
};

export default StudentOnboarding;
