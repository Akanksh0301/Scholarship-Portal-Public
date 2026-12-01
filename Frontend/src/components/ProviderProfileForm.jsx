import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProviderProfileForm = ({ initialData = {}, onSubmit }) => {
  const [activeTab, setActiveTab] = useState('organization');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const providerId = localStorage.getItem('student_id'); // Reusing student_id key for simplicity or user consistency

  // 1. Organization Details State
  const [orgData, setOrgData] = useState({
    organization_name: '',
    organization_type: '',
    website_url: '',
    registration_number: '',
    description: '',
    ...initialData.organization
  });

  // 2. Contact Information State
  const [contactData, setContactData] = useState({
    contact_name: '',
    designation: '',
    email: '',
    phone: '',
    ...initialData.contact
  });

  // 3. Address State
  const [addressData, setAddressData] = useState({
    address_line: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'India',
    ...initialData.address
  });

  // 4. Documents State
  const [selectedFile, setSelectedFile] = useState(null);

  const handleOrgChange = (e) => setOrgData({ ...orgData, [e.target.name]: e.target.value });
  const handleContactChange = (e) => setContactData({ ...contactData, [e.target.name]: e.target.value });
  const handleAddressChange = (e) => setAddressData({ ...addressData, [e.target.name]: e.target.value });

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('student_id', providerId);
    formData.append('doc_type', 'provider_verification');
    formData.append('related_table', 'provider_profiles');
    formData.append('related_id', providerId); // Fallback to providerId

    try {
      const res = await fetch('http://localhost:3000/api/docs/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      return data.url;
    } catch (err) {
      console.error('Upload Error:', err);
      return null;
    }
  };

  const saveStep = async (endpoint, data) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`http://localhost:3000/api/provider/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: providerId, ...data }),
      });
      if (!res.ok) throw new Error(`Failed to save ${endpoint}`);
      return true;
    } catch (err) {
      alert(err.message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = async () => {
    if (activeTab === 'organization') {
      if (!orgData.organization_name) return alert('Organization Name is required');
      const success = await saveStep('profile', orgData);
      if (success) setActiveTab('contact');
    } else if (activeTab === 'contact') {
      if (!contactData.contact_name || !contactData.phone) return alert('Contact Name and Phone are required');
      const success = await saveStep('contact', contactData);
      if (success) setActiveTab('address');
    } else if (activeTab === 'address') {
      if (!addressData.city || !addressData.postal_code) return alert('City and Postal Code are required');
      const success = await saveStep('address', addressData);
      if (success) setActiveTab('documents');
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      if (selectedFile) {
        await uploadFile(selectedFile);
      }
      
      // Update onboarding status
      await fetch('http://localhost:3000/api/auth/complete-onboarding', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: providerId }),
      });
      
      localStorage.setItem('onboarding_completed', 'true');
      setSuccessMessage('🎉 Profile Submitted Successfully!');
      setTimeout(() => navigate('/provider-dashboard'), 2000);
    } catch (err) {
      alert('Final submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    { id: 'organization', label: 'Organization' },
    { id: 'contact', label: 'Contact Person' },
    { id: 'address', label: 'Office Address' },
    { id: 'documents', label: 'Verification' }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-10 px-4">
      {successMessage && (
        <div className="mb-6 bg-green-100 border border-green-200 text-green-700 px-6 py-4 rounded-2xl font-bold flex items-center gap-3 animate-bounce">
          <span>✅</span> {successMessage}
        </div>
      )}

      <div className="flex bg-gray-100 p-1 rounded-2xl mb-8">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        {activeTab === 'organization' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-black text-gray-900 mb-6">Organization Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Organization Name" name="organization_name" value={orgData.organization_name} onChange={handleOrgChange} placeholder="e.g. Reliance Foundation" />
              <Select label="Org Type" name="organization_type" value={orgData.organization_type} onChange={handleOrgChange} options={['NGO', 'Corporate CSR', 'Government', 'Trust', 'Other']} />
              <Input label="Website URL" name="website_url" value={orgData.website_url} onChange={handleOrgChange} placeholder="https://example.com" />
              <Input label="Registration Number" name="registration_number" value={orgData.registration_number} onChange={handleOrgChange} placeholder="REG-123456" />
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Short Description</label>
                <textarea 
                  name="description" 
                  value={orgData.description} 
                  onChange={handleOrgChange}
                  className="w-full bg-gray-50 border-0 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-32"
                  placeholder="Tell us about your organization..."
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-black text-gray-900 mb-6">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Contact Name" name="contact_name" value={contactData.contact_name} onChange={handleContactChange} />
              <Input label="Designation" name="designation" value={contactData.designation} onChange={handleContactChange} />
              <Input label="Direct Email" name="email" value={contactData.email} onChange={handleContactChange} />
              <Input label="Phone Number" name="phone" value={contactData.phone} onChange={handleContactChange} />
            </div>
          </div>
        )}

        {activeTab === 'address' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-black text-gray-900 mb-6">Office Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Input label="Street Address" name="address_line" value={addressData.address_line} onChange={handleAddressChange} />
              </div>
              <Input label="City" name="city" value={addressData.city} onChange={handleAddressChange} />
              <Input label="State" name="state" value={addressData.state} onChange={handleAddressChange} />
              <Input label="Pincode" name="postal_code" value={addressData.postal_code} onChange={handleAddressChange} />
              <Input label="Country" name="country" value={addressData.country} onChange={handleAddressChange} />
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-6 animate-fade-in text-center">
            <h2 className="text-xl font-black text-gray-900 mb-6 text-left">Organization Verification</h2>
            <div className="border-4 border-dashed border-gray-100 rounded-3xl p-12 hover:border-indigo-200 transition-all group cursor-pointer" onClick={() => document.getElementById('file-upload').click()}>
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
              </div>
              <p className="font-bold text-gray-600 mb-2">{selectedFile ? selectedFile.name : 'Upload Registration Certificate'}</p>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">PDF, JPG or PNG up to 10MB</p>
              <input 
                id="file-upload" 
                type="file" 
                className="hidden" 
                onChange={(e) => setSelectedFile(e.target.files[0])}
                accept=".pdf,.jpg,.jpeg,.png"
              />
            </div>
          </div>
        )}

        <div className="mt-10 flex justify-between items-center pt-8 border-t">
          {activeTab !== 'organization' && (
            <button 
              onClick={() => {
                const prevIndex = tabs.findIndex(t => t.id === activeTab) - 1;
                setActiveTab(tabs[prevIndex].id);
              }}
              className="px-6 py-3 text-gray-500 font-bold hover:text-gray-900 transition-colors"
            >
              Back
            </button>
          )}
          <div className="ml-auto">
            {activeTab !== 'documents' ? (
              <button 
                onClick={handleNext}
                disabled={isSubmitting}
                className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-indigo-100 hover:scale-[1.05] transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Saving...' : 'Save & Next'}
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-10 py-4 bg-green-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-green-100 hover:scale-[1.05] transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Profile'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div className="space-y-2">
    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest px-1">{label}</label>
    <input 
      {...props}
      className="w-full bg-gray-50 border-0 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-semibold text-gray-900 placeholder:text-gray-300"
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div className="space-y-2">
    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest px-1">{label}</label>
    <select 
      {...props}
      className="w-full bg-gray-50 border-0 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-semibold text-gray-900 cursor-pointer"
    >
      <option value="">Select {label}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export default ProviderProfileForm;
