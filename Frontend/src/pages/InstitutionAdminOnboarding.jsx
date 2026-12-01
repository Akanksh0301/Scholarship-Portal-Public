import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const InstitutionAdminOnboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    university: '',
    city: '',
    state: '',
    country: '',
    code: '',
    email_domain: '',
    type: 'Private',
    website: '',
    admin_name: localStorage.getItem('user_name') || '',
    designation: '',
    employee_id: '',
    official_email: '',
    address_line: '',
    pincode: ''
  });

  const [files, setFiles] = useState({
    idProof: null,
    authLetter: null
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const nextStep = () => {
    setError('');
    
    // Step Validation
    if (currentStep === 1) {
      if (!formData.name || !formData.university || !formData.city || !formData.state || !formData.country) {
        setError('Please fill all required college identity fields.');
        return;
      }
      if (!formData.code && !formData.email_domain) {
        setError('Please provide at least a College Code or an Official Email Domain.');
        return;
      }
    } else if (currentStep === 3) {
      if (!formData.admin_name || !formData.designation || !formData.official_email) {
        setError('Please fill all required admin details.');
        return;
      }
    } else if (currentStep === 4) {
      if (!formData.address_line || !formData.pincode) {
        setError('Please fill the complete address.');
        return;
      }
    }
    
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!files.idProof || !files.authLetter) {
        setError("Both ID Proof and Authorization Letter are required.");
        return;
    }
    
    setIsSubmitting(true);
    setError('');

    try {
      const studentId = localStorage.getItem('student_id');
      if (!studentId) {
          setError("Your session has expired. Please login again to continue onboarding.");
          setIsSubmitting(false);
          return;
      }

      const submitData = new FormData();
      submitData.append('student_id', studentId);

      // Append text fields
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });

      // Append files
      submitData.append('idProof', files.idProof);
      submitData.append('authLetter', files.authLetter);

      console.log('--- Submitting Onboarding Form ---');
      const response = await fetch('http://localhost:3000/api/institution_admin/onboarding', {
        method: 'POST',
        body: submitData,
      });

      const data = await response.json();
      if (!response.ok) {
          console.error('Submission Failed:', data);
          throw new Error(data.details || data.error || 'Submission failed');
      }

      // Update Local State for immediate sync
      localStorage.setItem('onboarding_completed', 'true');
      localStorage.setItem('approval_status', 'pending');

      console.log('✅ Onboarding Success:', data.message);
      setSuccess(true);
    } catch (err) {
      console.error('Caught Error:', err);
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
      return (
          <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
              <div className="bg-white max-w-lg w-full rounded-3xl p-10 text-center shadow-xl shadow-indigo-100/50 border border-gray-100 animate-fade-in-up">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">Application Submitted</h2>
                  <p className="text-gray-500 font-medium mb-8">
                     Your institution profile and documents have been submitted securely. Our team will verify the details and activate your portal access shortly.
                  </p>
                  <button onClick={() => navigate('/institution-dashboard')} className="px-8 py-3.5 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all">
                     Go to Dashboard
                  </button>
              </div>
          </div>
      );
  }

  return (
    <div className="min-h-screen border-t-4 border-indigo-600 bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 flex flex-col items-center">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight text-center">Institution Onboarding</h1>
            <p className="text-sm font-semibold text-gray-400 mt-2">Step {currentStep} of {totalSteps}</p>
            <div className="flex gap-2 mt-4 items-center">
                {[...Array(totalSteps)].map((_, i) => (
                    <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i + 1 <= currentStep ? 'bg-indigo-600 w-12' : 'bg-gray-200 w-4'}`} />
                ))}
            </div>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(8,_112,_184,_0.04)] border border-gray-100 p-8 sm:p-12">
            {error && (
              <div className="mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex items-center gap-3 animate-shake">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                <p className="text-sm text-red-700 font-bold">{error}</p>
              </div>
            )}

            <form className="space-y-8">
               {/* STEP 1: College Identity */}
               <div className={currentStep === 1 ? 'block animate-fade-in-up' : 'hidden'}>
                  <h3 className="text-xl font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">1. Institution Identity</h3>
                  <div className="space-y-5">
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Institution Name *</label>
                          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="e.g. Stanford University" />
                      </div>
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Affiliated University / Board *</label>
                          <input type="text" name="university" value={formData.university} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="e.g. State Board of Technical Education" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          <div>
                              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">City *</label>
                              <input type="text" name="city" value={formData.city} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all" />
                          </div>
                          <div>
                              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">State *</label>
                              <input type="text" name="state" value={formData.state} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all" />
                          </div>
                          <div>
                              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Country *</label>
                              <input type="text" name="country" value={formData.country} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all" />
                          </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100 mt-4">
                        <p className="text-xs font-bold text-indigo-500 mb-4 bg-indigo-50 p-3 rounded-xl border border-indigo-100">At least ONE unique identifier is required to prevent duplicate registrations.</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">College Code (UGC/AICTE)</label>
                                <input type="text" name="code" value={formData.code} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="e.g. AICTE-123456" />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Official Email Domain</label>
                                <input type="text" name="email_domain" value={formData.email_domain} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="e.g. stanford.edu" />
                            </div>
                        </div>
                      </div>
                  </div>
               </div>

               {/* STEP 2: College Details */}
               <div className={currentStep === 2 ? 'block animate-fade-in-up' : 'hidden'}>
                  <h3 className="text-xl font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">2. Institution Details</h3>
                  <div className="space-y-6">
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Institution Type *</label>
                          <div className="grid grid-cols-3 gap-4">
                              {['Government', 'Private', 'Autonomous'].map(t => (
                                <button type="button" key={t} onClick={() => setFormData({...formData, type: t})} className={`p-4 rounded-2xl border-2 text-sm font-black transition-all ${formData.type === t ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 bg-white text-gray-500 hover:bg-gray-50'}`}>
                                    {t}
                                </button>
                              ))}
                          </div>
                      </div>
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Website URL (Optional)</label>
                          <input type="url" name="website" value={formData.website} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="https://..." />
                      </div>
                  </div>
               </div>

               {/* STEP 3: Admin Details */}
               <div className={currentStep === 3 ? 'block animate-fade-in-up' : 'hidden'}>
                  <h3 className="text-xl font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">3. Admin Profile</h3>
                  <div className="space-y-5">
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Admin Full Name *</label>
                          <input type="text" name="admin_name" value={formData.admin_name} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div>
                              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Designation *</label>
                              <input type="text" name="designation" value={formData.designation} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="e.g. Principal / Dean" />
                          </div>
                          <div>
                              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Employee ID (Optional)</label>
                              <input type="text" name="employee_id" value={formData.employee_id} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="EMP-001" />
                          </div>
                      </div>
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Official Email *</label>
                          <input type="email" name="official_email" value={formData.official_email} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-300" placeholder="admin@college.edu" />
                      </div>
                  </div>
               </div>

               {/* STEP 4: Address */}
               <div className={currentStep === 4 ? 'block animate-fade-in-up' : 'hidden'}>
                  <h3 className="text-xl font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">4. Institution Address</h3>
                  <div className="space-y-5">
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Street Address *</label>
                          <textarea name="address_line" value={formData.address_line} onChange={handleChange} rows="3" className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all resize-none"></textarea>
                      </div>
                      <div>
                          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Pincode / Zip Code *</label>
                          <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl text-gray-900 font-semibold focus:ring-2 focus:ring-indigo-500 transition-all" />
                      </div>
                  </div>
               </div>

               {/* STEP 5: Verification Documents */}
               <div className={currentStep === 5 ? 'block animate-fade-in-up' : 'hidden'}>
                  <h3 className="text-xl font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">5. Upload Verification Documents</h3>
                  
                  <div className="space-y-6">
                      <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:bg-gray-100/50 hover:border-indigo-300 transition-colors relative">
                          <input type="file" name="idProof" accept=".jpg,.jpeg,.png,.pdf" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                          <div className="flex flex-col items-center">
                              <svg className="w-8 h-8 text-indigo-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                              <p className="text-sm font-bold text-gray-900">Upload Admin ID Proof *</p>
                              <p className="text-xs text-gray-500 font-medium mt-1">Aadhar, PAN, or College ID (PDF, JPG, PNG)</p>
                              {files.idProof && <span className="mt-3 px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest rounded-md">{files.idProof.name} uploaded</span>}
                          </div>
                      </div>

                      <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:bg-gray-100/50 hover:border-indigo-300 transition-colors relative">
                          <input type="file" name="authLetter" accept=".jpg,.jpeg,.png,.pdf" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                          <div className="flex flex-col items-center">
                              <svg className="w-8 h-8 text-indigo-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                              <p className="text-sm font-bold text-gray-900">Upload Authorization Letter *</p>
                              <p className="text-xs text-gray-500 font-medium mt-1">Letter from Principal/Director authorizing you to use this portal</p>
                              {files.authLetter && <span className="mt-3 px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest rounded-md">{files.authLetter.name} uploaded</span>}
                          </div>
                      </div>
                  </div>
               </div>

            </form>

            <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between">
                <button 
                  onClick={prevStep} 
                  disabled={currentStep === 1 || isSubmitting}
                  className={`px-6 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${currentStep === 1 ? 'opacity-0 cursor-default' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
                >
                  Back
                </button>
                
                {currentStep < totalSteps ? (
                   <button 
                     onClick={nextStep} 
                     className="px-8 py-3.5 bg-gray-900 border border-transparent text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-indigo-600 shadow-xl shadow-gray-200 transition-all hover:-translate-y-0.5"
                   >
                     Next Step →
                   </button>
                ) : (
                   <button 
                     onClick={handleSubmit} 
                     disabled={isSubmitting}
                     className="px-8 py-3.5 bg-indigo-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all hover:-translate-y-0.5 disabled:opacity-50 flex items-center gap-2"
                   >
                     {isSubmitting ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                          Submitting...
                        </>
                     ) : 'Complete Submission'}
                   </button>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default InstitutionAdminOnboarding;
