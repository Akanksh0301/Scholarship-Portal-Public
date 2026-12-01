import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProviderDashboardLayout from '../components/ProviderDashboardLayout';

const ProviderPostScholarship = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    title: '',
    type: '',
    description: '',
    tags: [],
    // Step 2: Financial Details
    amount: '',
    numStudents: '',
    disbursementType: 'One-time',
    // Step 3: Eligibility
    minGpa: '',
    maxBacklogs: '',
    courses: [],
    yearOfStudy: '',
    incomeLimit: '',
    feesPending: false,
    categories: [],
    gender: '',
    region: '',
    // Step 4: Documents
    requiredDocs: [],
    // Step 5: Timeline
    startDate: '',
    deadline: '',
    resultDate: '',
    // Step 6: Verification
    document: null,
    terms: '',
    isVerified: false
  });

  const steps = [
    'Basic Info', 'Financial Details', 'Eligibility Criteria', 
    'Required Documents', 'Timeline', 'Verification', 'Review & Submit'
  ];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleNext = () => {
    if (currentStep < steps.length) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const submitScholarship = async (status = 'pending') => {
    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    const providerId = localStorage.getItem('student_id');
    const formDataObj = new FormData();
    
    // Core fields
    formDataObj.append('provider_id', providerId);
    formDataObj.append('title', formData.title);
    formDataObj.append('type', formData.type);
    formDataObj.append('description', formData.description);
    formDataObj.append('amount', formData.amount);
    formDataObj.append('number_of_students', formData.numStudents);
    formDataObj.append('disbursement_type', formData.disbursementType);
    formDataObj.append('application_start', formData.startDate);
    formDataObj.append('application_deadline', formData.deadline);
    formDataObj.append('status', status);

    // JSON fields
    formDataObj.append('tags', JSON.stringify(formData.tags));
    formDataObj.append('eligibility', JSON.stringify({
      min_percentage: formData.minGpa,
      min_cgpa: formData.minGpa,
      max_backlogs: formData.maxBacklogs,
      gender: formData.gender,
      region: formData.region,
      income_limit: formData.incomeLimit
    }));
    formDataObj.append('required_documents', JSON.stringify(formData.requiredDocs));
    formDataObj.append('verification', JSON.stringify({
      terms: formData.terms,
      is_verified: formData.isVerified
    }));

    // File
    if (formData.document) {
      formDataObj.append('file', formData.document);
    }

    try {
      const response = await fetch('http://localhost:3000/api/scholarships/create', {
        method: 'POST',
        body: formDataObj,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to submit scholarship');

      setMessage({ type: 'success', text: data.message });
      setTimeout(() => navigate('/provider-manage-scholarships'), 2000);
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => submitScholarship('pending');
  const handleSaveDraft = () => submitScholarship('draft');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleMultiSelect = (field, value) => {
    setFormData(prev => {
      const current = prev[field];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter(item => item !== value) };
      } else {
        return { ...prev, [field]: [...current, value] };
      }
    });
  };

  // --- Render Step Content (Moved to functions to avoid focus loss bug) ---

  const renderStepIndicator = () => (
    <div className="mb-10 overflow-x-auto no-scrollbar pb-2">
      <div className="flex items-center justify-between min-w-[800px] px-2">
        {steps.map((step, index) => {
          const stepNum = index + 1;
          const isActive = currentStep === stepNum;
          const isCompleted = currentStep > stepNum;
          
          return (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center gap-2 relative z-10 group cursor-pointer" onClick={() => stepNum < currentStep && setCurrentStep(stepNum)}>
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold transition-all border-2 ${
                  isActive ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200 scale-110' : 
                  isCompleted ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-gray-200 text-gray-400 group-hover:border-indigo-300'
                }`}>
                  {isCompleted ? (
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  ) : stepNum}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-tight whitespace-nowrap px-1 ${
                  isActive ? 'text-indigo-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}>
                  {step}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 bg-gray-100 mx-2 -mt-6">
                  <div className={`h-full transition-all duration-500 bg-indigo-500 ${isCompleted ? 'w-full' : 'w-0'}`} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 animate-fade-in">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 text-left">Scholarship Title</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="e.g. Merit-Cum-Means Scholarship 2026"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all shadow-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 text-left">Scholarship Type</label>
              <select 
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all shadow-sm appearance-none cursor-pointer"
              >
                <option value="">Select Category</option>
                <option value="Merit-based">Merit-based</option>
                <option value="Need-based">Need-based</option>
                <option value="Category-based">Category-based</option>
                <option value="Talent-based">Talent-based</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 text-left">Description</label>
              <textarea 
                rows="5"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Detailed eligibility, benefits, and instructions..."
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all shadow-sm resize-none"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 text-left">Popular Tags</label>
              <div className="flex flex-wrap gap-2 justify-start">
                {['Engineering', 'Medicine', 'Minority', 'First Graduate', 'Women', 'Sports'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => toggleMultiSelect('tags', tag)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                      formData.tags.includes(tag) 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                        : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 text-left">Scholarship Amount (₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
                  <input 
                    type="number" 
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    placeholder="e.g. 50,000"
                    className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all shadow-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 text-left">Number of Students</label>
                <input 
                  type="number" 
                  value={formData.numStudents}
                  onChange={(e) => handleInputChange('numStudents', e.target.value)}
                  placeholder="e.g. 100"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all shadow-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-4 text-center">Disbursement Frequency</label>
              <div className="grid grid-cols-3 gap-4">
                {['One-time', 'Monthly', 'Yearly'].map(type => (
                  <button 
                    key={type}
                    onClick={() => handleInputChange('disbursementType', type)}
                    className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                      formData.disbursementType === type 
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-700' 
                        : 'bg-white border-gray-100 text-gray-500 hover:border-indigo-200'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      formData.disbursementType === type ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {formData.disbursementType === type && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest">{type}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-10 animate-fade-in text-left">
            <section>
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-1.5 h-6 bg-indigo-600 rounded-full" />
                   <h3 className="text-lg font-black text-gray-900 tracking-tight">Academic Criteria</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Min. GPA / %</label>
                    <input type="text" value={formData.minGpa} onChange={(e) => handleInputChange('minGpa', e.target.value)} placeholder="e.g. 7.5 CGPA" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Max. Backlogs</label>
                    <input type="number" value={formData.maxBacklogs} onChange={(e) => handleInputChange('maxBacklogs', e.target.value)} placeholder="0" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm" />
                  </div>
                </div>
            </section>
            <section>
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-1.5 h-6 bg-green-500 rounded-full" />
                   <h3 className="text-lg font-black text-gray-900 tracking-tight">Financial Eligibility</h3>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Annual Family Income Limit (₹)</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
                      <input 
                        type="number" 
                        value={formData.incomeLimit} 
                        onChange={(e) => handleInputChange('incomeLimit', e.target.value)} 
                        placeholder="e.g. 2,50,000" 
                        className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500/20 shadow-sm" 
                      />
                    </div>
                  </div>
                </div>
            </section>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4 animate-fade-in text-left">
            {['Income Certificate', 'Marksheet', 'College ID', 'Fee Receipt', 'Identity Proof'].map(doc => (
              <label key={doc} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:border-indigo-300 transition-all cursor-pointer group">
                <span className="text-sm font-bold text-gray-700 group-hover:text-indigo-700">{doc}</span>
                <input 
                  type="checkbox" 
                  checked={formData.requiredDocs.includes(doc)}
                  onChange={() => toggleMultiSelect('requiredDocs', doc)}
                  className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" 
                />
              </label>
            ))}
          </div>
        );
      case 5:
        return (
          <div className="space-y-8 animate-fade-in text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Application Opening Date</label>
                <input type="date" value={formData.startDate} onChange={(e) => handleInputChange('startDate', e.target.value)} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 font-black text-red-600">Application Deadline</label>
                <input type="date" value={formData.deadline} onChange={(e) => handleInputChange('deadline', e.target.value)} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500/20 border-red-100 text-red-600 font-black" />
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-8 animate-fade-in text-left">
             <div 
               className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50 hover:bg-indigo-50 transition-colors cursor-pointer"
               onClick={() => document.getElementById('scholarship-pdf').click()}
             >
                <p className="text-sm font-bold text-gray-500 mb-4">
                  {formData.document ? `📄 ${formData.document.name}` : 'Upload Official Program Document (PDF)'}
                </p>
                <button className="bg-white px-6 py-2 rounded-xl border border-gray-200 text-xs font-bold shadow-sm">
                  {formData.document ? 'Change File' : 'Select File'}
                </button>
                <input 
                  id="scholarship-pdf" 
                  type="file" 
                  className="hidden" 
                  accept=".pdf" 
                  onChange={(e) => handleInputChange('document', e.target.files[0])}
                />
             </div>
             <textarea 
               rows="3" 
               value={formData.terms}
               onChange={(e) => handleInputChange('terms', e.target.value)}
               className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500" 
               placeholder="Custom Terms & Conditions..."
             ></textarea>
             <label className="flex items-center gap-3">
                <input type="checkbox" checked={formData.isVerified} onChange={(e) => handleInputChange('isVerified', e.target.checked)} className="w-5 h-5 rounded border-gray-300 text-indigo-600" />
                <span className="text-sm font-bold text-gray-700">I confirm this scholarship is genuine and verified</span>
             </label>
          </div>
        );
      case 7:
        return (
          <div className="space-y-6 animate-fade-in text-left">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                   <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Scholarship</p>
                   <p className="text-lg font-black text-gray-900">{formData.title || 'Untitled'}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                   <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Financials</p>
                   <p className="text-lg font-black text-indigo-700">₹{formData.amount || '0'}</p>
                </div>
             </div>
             <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                   <h3 className="text-xl font-black mb-2">Ready to Launch?</h3>
                   <p className="text-xs text-indigo-100 font-medium">Your scholarship will be visible to students once approved by the admin.</p>
                </div>
                <svg className="absolute -right-4 -bottom-4 w-24 h-24 text-white/10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  const isApproved = localStorage.getItem('approval_status') === 'approved';

  if (!isApproved) {
    return (
      <ProviderDashboardLayout title="Post Scholarship">
        <div className="max-w-4xl mx-auto py-20 text-center animate-fade-in">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-400 shadow-inner">
             <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-4 uppercase italic italic italic">Access Locked</h2>
          <p className="text-gray-500 font-bold max-w-md mx-auto leading-relaxed mb-10 italic">
            Your provider profile is currently under review by our administrators. 
            You will be able to launch scholarship programs once your organization identity is verified.
          </p>
          <div className="flex justify-center gap-4">
             <button onClick={() => navigate('/provider-dashboard')} className="px-8 py-3 bg-white border border-gray-200 text-gray-600 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-gray-50 transition-all">Go to Dashboard</button>
             <button onClick={() => navigate('/provider-edit-profile')} className="px-8 py-3 bg-indigo-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-xl shadow-indigo-100 hover:scale-105 transition-all transition-all transition-all">View Profile Status</button>
          </div>
        </div>
      </ProviderDashboardLayout>
    );
  }

  return (
    <ProviderDashboardLayout title="Post Scholarship">
      <div className="max-w-4xl mx-auto py-4">
        
        <div className="mb-10 text-center md:text-left">
           <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Post New Scholarship</h2>
           <p className="text-gray-600 font-medium italic">Create a scholarship program to support deserving students</p>
        </div>

        {renderStepIndicator()}

        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/50 overflow-hidden relative text-left">
           <div className="px-8 sm:px-12 py-10 sm:py-14 text-left">
              {message.text && (
                <div className={`mb-6 p-4 rounded-2xl text-sm font-bold text-center ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {message.text}
                </div>
              )}
              {renderStepContent()}
           </div>

           <div className="border-t border-gray-50 bg-gray-50/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button 
                onClick={handleBack}
                disabled={currentStep === 1 || isSubmitting}
                className={`w-full sm:w-auto px-8 py-3 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                  currentStep === 1 ? 'opacity-0 pointer-events-none' : 'text-gray-400 hover:text-gray-900 hover:bg-white'
                }`}
              >
                Back
              </button>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <button 
                  onClick={handleSaveDraft}
                  disabled={isSubmitting}
                  className="px-8 py-3 rounded-2xl text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-widest disabled:opacity-50"
                >
                  {isSubmitting ? '...' : 'Save Draft'}
                </button>
                
                {currentStep < steps.length ? (
                  <button 
                    onClick={handleNext}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-10 py-3 bg-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-sm font-black uppercase tracking-widest disabled:opacity-50"
                  >
                    Next Step
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-indigo-600 to-blue-700 text-white rounded-2xl shadow-xl shadow-indigo-200 hover:scale-[1.05] transform transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Submitting...
                      </div>
                    ) : (
                      <>
                        Launch Program
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </>
                    )}
                  </button>
                )}
              </div>
           </div>
        </div>
      </div>
    </ProviderDashboardLayout>
  );
};

export default ProviderPostScholarship;
