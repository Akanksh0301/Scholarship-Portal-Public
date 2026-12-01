import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import RoleCard from '../components/RoleCard';

const rolesData = [
  {
    id: 'student',
    title: 'Student',
    description: 'Discover, track, and apply for scholarships tailored to your academic and financial profile.',
    icon: '🎓', // Can be replaced by SVG later if needed
  },
  {
    id: 'provider',
    title: 'Scholarship Provider',
    description: 'Create, manage, and award scholarships to deserving students using AI-powered insights.',
    icon: '💰',
  },
  {
    id: 'institution',
    title: 'Institution Admin',
    description: 'Manage student data, verify records, and support scholarship processes within your institution.',
    icon: '🏫',
  }
];

const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();

  const handleSelectRole = (roleId) => {
    setSelectedRole(roleId);
    
    // Add a small delay so the user can see the selected state outline/check icon 
    // before the page transitions.
    setTimeout(() => {
      if (roleId === 'institution') {
        navigate('/institution-signup');
      } else {
        navigate(`/signup/${roleId}`);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-100 py-4 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-10 hidden sm:flex">
        <div className="flex items-center gap-4">
          <Link to="/" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-900">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <span className="font-semibold text-gray-900 text-lg">Signup</span>
        </div>
        
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-gray-500">Step 1 of 3</span>
          <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-indigo-600 rounded-full"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20 flex flex-col">
        
        {/* Mobile Header elements */}
        <div className="sm:hidden mb-10 flex items-center justify-between">
           <Link to="/" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-600">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
           </Link>
           <span className="text-sm font-medium text-gray-500">Step 1 of 3</span>
        </div>

        <div className="text-center sm:text-left mb-12">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-4">Choose Your Role</h1>
          <p className="text-lg text-gray-600 max-w-xl">Select how you want to use the platform to get started.</p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {rolesData.map((role) => (
            <RoleCard
              key={role.id}
              title={role.title}
              description={role.description}
              icon={role.icon}
              isSelected={selectedRole === role.id}
              onSelect={() => handleSelectRole(role.id)}
            />
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center border-t border-gray-200/60 pt-8">
          <p className="text-sm text-gray-500">
            Already have an account? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Log in</Link>
          </p>
        </div>

      </main>
    </div>
  );
};

export default RoleSelection;
