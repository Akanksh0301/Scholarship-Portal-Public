import React from 'react';
import ProviderProfileForm from '../components/ProviderProfileForm';

const ProviderOnboarding = () => {
  const userName = localStorage.getItem('user_name');

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-4">
            Welcome, <span className="text-indigo-600">{userName}</span>!
          </h1>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto">
            Let's get your organization set up on the EduPortal Scholarship Platform. 
            Complete your profile to start listing scholarships and supporting students.
          </p>
        </div>

        <ProviderProfileForm />
      </div>
    </div>
  );
};

export default ProviderOnboarding;
