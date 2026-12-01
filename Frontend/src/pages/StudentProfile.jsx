import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentProfileForm from '../components/StudentProfileForm';
import StudentDashboardLayout from '../components/StudentDashboardLayout';

const StudentProfile = () => {
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const onboarding = localStorage.getItem('onboarding_completed');
    if (onboarding !== 'true') {
      navigate('/student-onboarding');
      return;
    }

    const fetchProfile = async () => {
      const studentId = localStorage.getItem('student_id');
      if (!studentId) {
        setError('Student ID not found. Please log in again.');
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch(`http://localhost:3000/api/profile/${studentId}`);
        if (!response.ok) throw new Error('Failed to fetch profile data');
        const data = await response.json();
        setInitialData(data);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleProfileSubmit = (data) => {
    console.log('Profile Data Updated:', data);
    // Success message is handled within the form components usually, 
    // but we can add a global one here if needed.
  };

  if (isLoading) {
    return (
      <StudentDashboardLayout title="My Profile">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </StudentDashboardLayout>
    );
  }

  if (error) {
    return (
      <StudentDashboardLayout title="My Profile">
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
          <h2 className="font-bold">Error</h2>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </StudentDashboardLayout>
    );
  }

  return (
    <StudentDashboardLayout title="My Profile">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">My Profile</h1>
        <p className="text-gray-600 mt-1">Personalize your experience & scholarship matching</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sm:p-8">
        <StudentProfileForm 
          onSubmit={handleProfileSubmit} 
          submitLabel="Update Profile"
          initialData={initialData}
        />
      </div>
    </StudentDashboardLayout>
  );
};

export default StudentProfile;
