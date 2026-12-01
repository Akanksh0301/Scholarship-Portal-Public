import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RoleSelection from './pages/RoleSelection';
import Signup from './pages/Signup';
import Login from './pages/Login';

import StudentOnboarding from './pages/StudentOnboarding';
import StudentProfile from './pages/StudentProfile';
import StudentDashboard from './pages/StudentDashboard';
import StudentRecommendations from './pages/StudentRecommendations';
import ProviderOnboarding from './pages/ProviderOnboarding';
import ProviderProfile from './pages/ProviderProfile';
import ProviderEditProfile from './pages/ProviderEditProfile';
import ProviderApplications from './pages/ProviderApplications';
import ProviderPostScholarship from './pages/ProviderPostScholarship';
import ProviderManageScholarships from './pages/ProviderManageScholarships';
import AdminDashboard from './pages/AdminDashboard';
import InstitutionAdminSignup from './pages/InstitutionAdminSignup';
import InstitutionAdminOnboarding from './pages/InstitutionAdminOnboarding';
import InstitutionAdminDashboard from './pages/InstitutionAdminDashboard';
import InstitutionApplications from './pages/InstitutionApplications';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<RoleSelection />} />
        <Route path="/signup/:role" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        
        {/* Direct Profile Routes */}
        <Route path="/student-onboarding" element={<StudentOnboarding />} />
        <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/student-recommendations" element={<StudentRecommendations />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/provider-registration" element={<ProviderOnboarding />} />
        <Route path="/provider-dashboard" element={<ProviderProfile />} />
        <Route path="/provider-profile" element={<ProviderProfile />} />
        <Route path="/provider-edit-profile" element={<ProviderEditProfile />} />
        <Route path="/provider-applications" element={<ProviderApplications />} />
        <Route path="/provider-post-scholarship" element={<ProviderPostScholarship />} />
        <Route path="/provider-manage-scholarships" element={<ProviderManageScholarships />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        
        {/* Institution Routes */}
        <Route path="/institution-signup" element={<InstitutionAdminSignup />} />
        <Route path="/institution-onboarding" element={<InstitutionAdminOnboarding />} />
        <Route path="/institution-dashboard" element={<InstitutionAdminDashboard />} />
        <Route path="/institution-applications" element={<InstitutionApplications />} />
        
        {/* Step 2 Form Routes for others */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
