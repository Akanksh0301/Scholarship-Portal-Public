import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentProfileForm = ({ initialData = {}, onSubmit, submitLabel = "Save Changes", showCancel = true }) => {
  const [activeTab, setActiveTab] = useState('personal');
  const [successMessage, setSuccessMessage] = useState('');

  // Personal Details State
  const [personalData, setPersonalData] = useState({
    fullName: initialData?.fullName || '',
    email: initialData?.email || '',
    mobile: initialData?.mobile || '',
    dob: initialData?.personal?.dob || '',
    age: initialData?.personal?.age || '',
    gender: initialData?.personal?.gender || '',
    parentMobile: initialData?.personal?.parentMobile || '',
    maritalStatus: initialData?.personal?.maritalStatus || '',
    address: initialData?.personal?.address || '',
    category: initialData?.personal?.category || 'General',
    subCategory: initialData?.personal?.subCategory || '',
    familyIncome: initialData?.personal?.familyIncome || '',
    incomeCertNo: initialData?.personal?.incomeCertNo || '',
    hasDomicile: initialData?.personal?.hasDomicile || 'No',
    domicileCertNo: initialData?.personal?.domicileCertNo || '',
    isSalaried: initialData?.personal?.isSalaried || 'No',
    isDisabled: initialData?.personal?.isDisabled || 'No',
  });

  // Other Information State
  const [otherData, setOtherData] = useState({
    fatherAlive: initialData?.other?.fatherAlive || 'Yes', 
    fatherName: initialData?.other?.fatherName || '', 
    fatherOccupation: initialData?.other?.fatherOccupation || '', 
    fatherSalaried: initialData?.other?.fatherSalaried || 'No',
    motherAlive: initialData?.other?.motherAlive || 'Yes', 
    motherName: initialData?.other?.motherName || '', 
    motherOccupation: initialData?.other?.motherOccupation || '', 
    motherSalaried: initialData?.other?.motherSalaried || 'No',
  });

  // Academic States
  const [currentCourse, setCurrentCourse] = useState({
    level: '', stream: '', college: '', year: '', status: '', 
    feesPaid: '', feeReceipt: null, percentage: '', resultStatus: '', document: null
  });
  const [currentCourseList, setCurrentCourseList] = useState(initialData?.currentCourseList || []);

  const [pastQualification, setPastQualification] = useState({ level: '', college: '', percentage: '', document: null });
  const [pastQualificationList, setPastQualificationList] = useState(initialData?.pastQualificationList || []);

  // Sync state only when initialData changes from the parent (e.g. after fetch)
  // We use a serialized version to avoid unnecessary resets if the object reference is unstable
  const dataKey = JSON.stringify(initialData || {});

  useEffect(() => {
    if (!initialData || Object.keys(initialData).length === 0) return;

    setPersonalData(prev => ({
      ...prev,
      fullName: initialData.fullName || prev.fullName,
      email: initialData.email || prev.email,
      mobile: initialData.mobile || prev.mobile,
      dob: initialData.personal?.dob || initialData.dob || prev.dob,
      age: initialData.personal?.age || initialData.age || prev.age,
      gender: initialData.personal?.gender || initialData.gender || prev.gender,
      parentMobile: initialData.personal?.parentMobile || initialData.parentMobile || prev.parentMobile,
      maritalStatus: initialData.personal?.maritalStatus || initialData.maritalStatus || prev.maritalStatus,
      address: initialData.personal?.address || initialData.address || prev.address,
      category: initialData.personal?.category || initialData.category || prev.category,
      subCategory: initialData.personal?.subCategory || initialData.subCategory || prev.subCategory,
      familyIncome: initialData.personal?.familyIncome || initialData.familyIncome || prev.familyIncome,
      incomeCertNo: initialData.personal?.incomeCertNo || initialData.incomeCertNo || prev.incomeCertNo,
      hasDomicile: initialData.personal?.hasDomicile || initialData.hasDomicile || prev.hasDomicile,
      domicileCertNo: initialData.personal?.domicileCertNo || initialData.domicileCertNo || prev.domicileCertNo,
      isSalaried: initialData.personal?.isSalaried || initialData.isSalaried || prev.isSalaried,
      isDisabled: initialData.personal?.isDisabled || initialData.isDisabled || prev.isDisabled,
    }));

    setOtherData(prev => ({
      ...prev,
      fatherAlive: initialData.other?.fatherAlive || prev.fatherAlive,
      fatherName: initialData.other?.fatherName || prev.fatherName,
      fatherOccupation: initialData.other?.fatherOccupation || prev.fatherOccupation,
      fatherSalaried: initialData.other?.fatherSalaried || prev.fatherSalaried,
      motherAlive: initialData.other?.motherAlive || prev.motherAlive,
      motherName: initialData.other?.motherName || prev.motherName,
      motherOccupation: initialData.other?.motherOccupation || prev.motherOccupation,
      motherSalaried: initialData.other?.motherSalaried || prev.motherSalaried,
    }));

    if (initialData.currentCourseList) setCurrentCourseList(initialData.currentCourseList);
    if (initialData.pastQualificationList) setPastQualificationList(initialData.pastQualificationList);

  }, [dataKey]);

  const calculateAge = (dob) => {
    if (!dob) return '';
    const birthDate = new Date(dob);
    if (isNaN(birthDate.getTime())) return '';
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const [studentId] = useState(localStorage.getItem('student_id') || initialData.studentId || '101');
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalData(prev => {
      const newData = { ...prev, [name]: value };
      if (name === 'dob') {
        newData.age = calculateAge(value);
      }
      return newData;
    });
  };

  const handleOtherChange = (e) => {
    const { name, value } = e.target;
    setOtherData(prev => ({ ...prev, [name]: value }));
  };

  const uploadFile = async (file, docType, relatedTable, relatedId) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('student_id', studentId);
    formData.append('doc_type', docType);
    formData.append('related_table', relatedTable);
    formData.append('related_id', relatedId);

    try {
      const res = await fetch('http://localhost:3000/api/docs/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      return data.url;
    } catch (err) {
      console.error('Upload error:', err);
      return null;
    }
  };

  const savePersonalDetails = async () => {
    if (!personalData.fullName || !personalData.mobile) {
      alert('Please fill required personal details');
      return false;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:3000/api/profile/personal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId, ...personalData }),
      });
      if (!res.ok) throw new Error('Failed to save personal details');

      if (personalData.incomeCertFile) {
        await uploadFile(personalData.incomeCertFile, 'income_certificate', 'student_profiles', studentId);
      }
      if (personalData.domicileCertFile) {
        await uploadFile(personalData.domicileCertFile, 'domicile_certificate', 'student_profiles', studentId);
      }

      setSuccessMessage('Step 1: Personal details saved!');
      setTimeout(() => setSuccessMessage(''), 3000);
      return true;
    } catch (err) {
      alert('Save failed: ' + err.message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const saveOtherDetails = async () => {
    setIsSubmitting(true);
    try {
      const familyRes = await fetch('http://localhost:3000/api/profile/family', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId, ...otherData }),
      });

      const incomeRes = await fetch('http://localhost:3000/api/profile/income', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId, ...personalData }),
      });

      if (!familyRes.ok || !incomeRes.ok) throw new Error('Failed to save other details');

      setSuccessMessage('Step 2: Other information saved!');
      setTimeout(() => setSuccessMessage(''), 3000);
      return true;
    } catch (err) {
      alert('Save failed: ' + err.message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCurrentCourseSave = (e) => {
    if (e) e.preventDefault();
    if (!currentCourse.level || !currentCourse.college || !currentCourse.year || !currentCourse.status) {
      alert("Please fill in the required course details");
      return;
    }

    // Add to local list only (User requirement)
    const newCourse = { ...currentCourse, id: Date.now() };
    setCurrentCourseList(prev => [...prev, newCourse]);

    // Clear form for next entry
    setCurrentCourse({
      level: '', stream: '', college: '', year: '', status: '',
      feesPaid: '', feeReceipt: null, percentage: '', resultStatus: '', document: null
    });
    setSuccessMessage('Course added to table below! Click Save & Next to finish.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handlePastQualificationSave = (e) => {
    if (e) e.preventDefault();
    if (!pastQualification.level || !pastQualification.college || !pastQualification.percentage) {
      alert("Please fill in past qualification details");
      return;
    }
    const newQual = { ...pastQualification, id: Date.now() };
    setPastQualificationList(prev => [...prev, newQual]);
    setPastQualification({ level: '', college: '', percentage: '', document: null });
    setSuccessMessage('Qualification added! Click Complete Profile to finish.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleNextStep = async () => {
    if (activeTab === 'personal') {
      const success = await savePersonalDetails();
      if (success) setActiveTab('other');
    }
    else if (activeTab === 'other') {
      const success = await saveOtherDetails();
      if (success) setActiveTab('current');
    }
    else if (activeTab === 'current') {
      if (currentCourseList.length === 0 && !currentCourse.level) {
        alert("Please add at least one course detail");
        return;
      }

      // If user has unsaved data in fields, add it to list
      let listToSave = [...currentCourseList];
      if (currentCourse.level && currentCourse.college) {
        const newCourse = { ...currentCourse, id: Date.now() };
        listToSave.push(newCourse);
        setCurrentCourseList(listToSave);
        setCurrentCourse({
          level: '', stream: '', college: '', year: '', status: '',
          feesPaid: '', feeReceipt: null, percentage: '', resultStatus: '', document: null
        });
      }
      
      await persistCourses(listToSave);
    }
  };

  const persistCourses = async (list) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:3000/api/profile/current-course-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId, courses: list }),
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to sync courses');
      }

      const result = await res.json();
      const savedRecords = result.data;

      // Handle file uploads for each course if they are new files
      for (let i = 0; i < list.length; i++) {
        const course = list[i];
        const savedId = savedRecords[i].id;
        if (course.document instanceof File) await uploadFile(course.document, 'marksheet', 'current_education', savedId);
        if (course.feeReceipt instanceof File) await uploadFile(course.feeReceipt, 'fee_receipt', 'current_education', savedId);
      }

      setActiveTab('past');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleCompleteProfile = async () => {
    if (pastQualificationList.length === 0 && !pastQualification.level) {
      alert("Please add at least one past qualification");
      return;
    }

    setIsSubmitting(true);
    try {
      const listToSave = pastQualification.level
        ? [...pastQualificationList, { ...pastQualification, id: Date.now() }]
        : pastQualificationList;

      const res = await fetch('http://localhost:3000/api/profile/past-education-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId, qualifications: listToSave }),
      });

      if (!res.ok) throw new Error('Failed to save past qualifications');
      const result = await res.json();
      const savedRecords = result.data;

      for (let i = 0; i < listToSave.length; i++) {
        const qual = listToSave[i];
        const savedId = savedRecords[i].id;
        if (qual.document instanceof File) await uploadFile(qual.document, 'marksheet', 'past_education', savedId);
      }

      await fetch('http://localhost:3000/api/profile/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId }),
      });

      setSuccessMessage('🎉 Profile Updated Successfully!');
      if (onSubmit) {
        await onSubmit(listToSave);
      } else {
        setTimeout(() => navigate('/student-dashboard'), 1500);
      }
    } catch (err) {
      alert('Finalization failed: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    { id: 'personal', label: 'Personal Details' },
    { id: 'other', label: 'Other Information' },
    { id: 'current', label: 'Current Course' },
    { id: 'past', label: 'Past Qualification' }
  ];


  return (
    <div className="w-full">
      {/* Success Message Banner */}
      {successMessage && (
        <div className="mb-6 bg-green-100 border border-green-200 text-green-700 px-4 py-2 rounded-xl text-sm font-bold animate-fade-in flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          {successMessage}
        </div>
      )}

      {/* Full-Width Tab Navigation */}
      <div className="mb-8 flex p-1.5 bg-gray-200/50 rounded-2xl w-full">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-3 rounded-xl text-sm font-bold tracking-tight transition-all truncate ${activeTab === tab.id
                ? 'bg-white text-indigo-600 shadow-md transform scale-[1.02]'
                : 'text-gray-500 hover:text-gray-700 hover:bg-white/30'
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {/* Tab 1: Personal Details */}
        {activeTab === 'personal' && (
          <div className="space-y-6 animate-fade-in">
            <Card title="Basic Information" icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input label="Full Name" name="fullName" value={personalData.fullName} onChange={handlePersonalChange} placeholder="John Doe" required />
                <Input label="Email ID" name="email" value={personalData.email} onChange={handlePersonalChange} placeholder="john@example.com" required readOnly className="bg-gray-50 text-gray-500 cursor-not-allowed" />
                <Input label="Mobile Number" name="mobile" value={personalData.mobile} onChange={handlePersonalChange} placeholder="9876543210" required />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Date of Birth" name="dob" type="date" value={personalData.dob} onChange={handlePersonalChange} required />
                  <Input label="Age" name="age" value={personalData.age} readOnly className="bg-gray-50 text-gray-500 cursor-not-allowed" />
                </div>
                <Select label="Gender" name="gender" value={personalData.gender} onChange={handlePersonalChange} options={['Male', 'Female', 'Other']} required />
                <Input label="Parent/Guardian Mobile" name="parentMobile" value={personalData.parentMobile} onChange={handlePersonalChange} placeholder="9876543210" required />
                <Select label="Marital Status" name="maritalStatus" value={personalData.maritalStatus} onChange={handlePersonalChange} options={['Unmarried', 'Married', 'Divorced', 'Widowed']} />
                <div className="md:col-span-2">
                  <Input label="Address" name="address" value={personalData.address} onChange={handlePersonalChange} placeholder="Full Address" required />
                </div>
              </div>
            </Card>

            <Card title="Caste Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Select label="Category" name="category" value={personalData.category} onChange={handlePersonalChange} options={['General', 'OBC', 'SC', 'ST']} required />
                <Input label="Sub-category (optional)" name="subCategory" value={personalData.subCategory} onChange={handlePersonalChange} />
              </div>
            </Card>

            <Card title="Income Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input label="Family Annual Income" name="familyIncome" type="number" value={personalData.familyIncome} onChange={handlePersonalChange} placeholder="e.g. 500000" required />
                <Input label="Income Certificate Number" name="incomeCertNo" value={personalData.incomeCertNo} onChange={handlePersonalChange} placeholder="CERT-12345" />
                <div className="md:col-span-2">
                  <FileUpload
                    label="Upload Income Certificate"
                    file={personalData.incomeCertFile}
                    onChange={(file) => setPersonalData(prev => ({ ...prev, incomeCertFile: file }))}
                  />
                </div>
              </div>
            </Card>

            <Card title="Domicile Details">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-700">Do you have domicile certificate?</span>
                  <Toggle
                    active={personalData.hasDomicile === 'Yes'}
                    onChange={(val) => setPersonalData(prev => ({ ...prev, hasDomicile: val ? 'Yes' : 'No' }))}
                  />
                </div>
                {personalData.hasDomicile === 'Yes' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 animate-fade-in">
                    <Input label="Certificate Number" name="domicileCertNo" value={personalData.domicileCertNo} onChange={handlePersonalChange} placeholder="DOM-12345" />
                    <div className="md:col-span-2">
                      <FileUpload
                        label="Upload Certificate"
                        file={personalData.domicileCertFile}
                        onChange={(file) => setPersonalData(prev => ({ ...prev, domicileCertFile: file }))}
                      />
                    </div>
                  </div>
                )}
              </div>
            </Card>

            <Card title="Eligibility Section">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-semibold text-gray-700">Are you salaried?</span>
                  <Toggle
                    active={personalData.isSalaried === 'Yes'}
                    onChange={(val) => setPersonalData(prev => ({ ...prev, isSalaried: val ? 'Yes' : 'No' }))}
                  />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-semibold text-gray-700">Disability status</span>
                  <Toggle
                    active={personalData.isDisabled === 'Yes'}
                    onChange={(val) => setPersonalData(prev => ({ ...prev, isDisabled: val ? 'Yes' : 'No' }))}
                  />
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Tab 2: Other Information */}
        {activeTab === 'other' && (
          <div className="space-y-6 animate-fade-in">
            <Card title="Details of Parents">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-5">
                  <h4 className="font-bold text-gray-800 border-b pb-2 text-xs uppercase tracking-widest text-indigo-500">Father's Information</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">Is Father Alive?</span>
                    <Toggle
                      active={otherData.fatherAlive === 'Yes'}
                      onChange={(val) => setOtherData(prev => ({ ...prev, fatherAlive: val ? 'Yes' : 'No' }))}
                    />
                  </div>
                  {otherData.fatherAlive === 'Yes' && (
                    <div className="space-y-4 animate-fade-in">
                      <Input label="Father Name" name="fatherName" value={otherData.fatherName} onChange={handleOtherChange} />
                      <Input label="Father Occupation" name="fatherOccupation" value={otherData.fatherOccupation} onChange={handleOtherChange} />
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm font-semibold text-gray-700">Is Salaried?</span>
                        <Toggle
                          active={otherData.fatherSalaried === 'Yes'}
                          onChange={(val) => setOtherData(prev => ({ ...prev, fatherSalaried: val ? 'Yes' : 'No' }))}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-5">
                  <h4 className="font-bold text-gray-800 border-b pb-2 text-xs uppercase tracking-widest text-pink-500">Mother's Information</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">Is Mother Alive?</span>
                    <Toggle
                      active={otherData.motherAlive === 'Yes'}
                      onChange={(val) => setOtherData(prev => ({ ...prev, motherAlive: val ? 'Yes' : 'No' }))}
                    />
                  </div>
                  {otherData.motherAlive === 'Yes' && (
                    <div className="space-y-4 animate-fade-in">
                      <Input label="Mother Name" name="motherName" value={otherData.motherName} onChange={handleOtherChange} />
                      <Input label="Mother Occupation" name="motherOccupation" value={otherData.motherOccupation} onChange={handleOtherChange} />
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm font-semibold text-gray-700">Is Salaried?</span>
                        <Toggle
                          active={otherData.motherSalaried === 'Yes'}
                          onChange={(val) => setOtherData(prev => ({ ...prev, motherSalaried: val ? 'Yes' : 'No' }))}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Tab 3: Current Course */}
        {activeTab === 'current' && (
          <div className="space-y-6 animate-fade-in">
            <Card title="Current Course Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Select label="Qualification Level" options={['Undergraduate', 'Postgraduate', 'PhD', 'Diploma']} value={currentCourse.level} onChange={(e) => setCurrentCourse({ ...currentCourse, level: e.target.value })} />
                <Input label="Stream" placeholder="e.g. Computer Science" value={currentCourse.stream} onChange={(e) => setCurrentCourse({ ...currentCourse, stream: e.target.value })} />
                <Input label="College Name" placeholder="e.g. IIT Delhi" value={currentCourse.college} onChange={(e) => setCurrentCourse({ ...currentCourse, college: e.target.value })} />
                <Select label="Year of Study" options={['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year']} value={currentCourse.year} onChange={(e) => setCurrentCourse({ ...currentCourse, year: e.target.value })} />

                {currentCourse.year && (
                  <Select
                    label="Status"
                    options={['Completed', 'Pursuing']}
                    value={currentCourse.status}
                    onChange={(e) => setCurrentCourse({ ...currentCourse, status: e.target.value })}
                  />
                )}

                {currentCourse.status === 'Pursuing' && (
                  <>
                    <Input
                      label="Fees Paid (₹)"
                      type="number"
                      placeholder="Enter amount"
                      value={currentCourse.feesPaid}
                      onChange={(e) => setCurrentCourse({ ...currentCourse, feesPaid: e.target.value })}
                    />
                    <FileUpload
                      label="Upload Fee Receipt"
                      file={currentCourse.feeReceipt}
                      onChange={(file) => setCurrentCourse({ ...currentCourse, feeReceipt: file })}
                    />
                  </>
                )}

                {currentCourse.status === 'Completed' && (
                  <>
                    <Input
                      label="Percentage/CGPA"
                      type="number"
                      step="0.01"
                      value={currentCourse.percentage}
                      onChange={(e) => setCurrentCourse({ ...currentCourse, percentage: e.target.value })}
                    />
                    <Select
                      label="Result"
                      options={['Passed', 'Passed with ATKT']}
                      value={currentCourse.resultStatus}
                      onChange={(e) => setCurrentCourse({ ...currentCourse, resultStatus: e.target.value })}
                    />
                    <div className="md:col-span-2">
                      <FileUpload
                        label="Upload Marksheet"
                        file={currentCourse.document}
                        onChange={(file) => setCurrentCourse({ ...currentCourse, document: file })}
                      />
                    </div>
                  </>
                )}

                <div className="md:col-span-2 flex justify-end pt-4">
                  <button onClick={handleCurrentCourseSave} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95 text-sm">Save Course Details</button>
                </div>
              </div>
            </Card>

            {currentCourseList.length > 0 && (
              <Card title="Saved Records">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-600 font-bold uppercase text-xs">
                      <tr>
                        <th className="px-4 py-3">Level</th>
                        <th className="px-4 py-3">Stream</th>
                        <th className="px-4 py-3">College</th>
                        <th className="px-4 py-3">Year / Status</th>
                        <th className="px-4 py-3 text-right">Score / Fees</th>
                        <th className="px-4 py-3 text-right">Document</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {currentCourseList.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50">
                          <td className="px-4 py-4 text-indigo-600">{item.level}</td>
                          <td className="px-4 py-4">{item.stream}</td>
                          <td className="px-4 py-4">{item.college}</td>
                          <td className="px-4 py-4">
                            <p className="font-bold text-gray-900">{item.year}</p>
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{item.status}</p>
                          </td>
                          <td className="px-4 py-4 text-right font-black">
                            {item.status === 'Completed' ? `${item.percentage}%` : `₹${item.feesPaid}`}
                            {item.resultStatus && <p className="text-[10px] text-gray-400 font-bold uppercase">{item.resultStatus}</p>}
                          </td>
                          <td className="px-4 py-4 text-right font-black">
                            {item.status === 'Completed' ? (
                              item.document ? (
                                <button
                                  onClick={() => window.open(URL.createObjectURL(item.document), '_blank')}
                                  className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 transition-colors ml-auto group"
                                >
                                  <svg className="w-4 h-4 bg-indigo-50 p-0.5 rounded group-hover:bg-indigo-100 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                  <span>Marksheet</span>
                                </button>
                              ) : <span className="text-gray-300 italic font-medium text-xs">No Marksheet</span>
                            ) : (
                              item.feeReceipt ? (
                                <button
                                  onClick={() => window.open(URL.createObjectURL(item.feeReceipt), '_blank')}
                                  className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 transition-colors ml-auto group"
                                >
                                  <svg className="w-4 h-4 bg-indigo-50 p-0.5 rounded group-hover:bg-indigo-100 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                  <span>Receipt</span>
                                </button>
                              ) : <span className="text-gray-300 italic font-medium text-xs">No Receipt</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Tab 4: Past Qualification */}
        {activeTab === 'past' && (
          <div className="space-y-6 animate-fade-in">
            <Card title="Past Qualification Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Select label="Qualification Level" options={['10th Std', '12th Std', 'Diploma', 'Bachelor\'s']} value={pastQualification.level} onChange={(e) => setPastQualification({ ...pastQualification, level: e.target.value })} />
                <Input label="College/School Name" value={pastQualification.college} onChange={(e) => setPastQualification({ ...pastQualification, college: e.target.value })} />
                <Input label="Percentage/CGPA" type="number" step="0.01" value={pastQualification.percentage} onChange={(e) => setPastQualification({ ...pastQualification, percentage: e.target.value })} />
                <FileUpload
                  label="Upload Marksheet"
                  file={pastQualification.document}
                  onChange={(file) => setPastQualification({ ...pastQualification, document: file })}
                />
                <div className="md:col-span-2 flex justify-end">
                  <button onClick={handlePastQualificationSave} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95 text-sm">Save Qualification</button>
                </div>
              </div>
            </Card>

            {pastQualificationList.length > 0 && (
              <Card title="Past Academic Records">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-600 font-bold uppercase text-xs">
                      <tr>
                        <th className="px-4 py-3">Level</th>
                        <th className="px-4 py-3">Institution</th>
                        <th className="px-4 py-3 text-right">Score</th>
                        <th className="px-4 py-3 text-right">Document</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {pastQualificationList.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50">
                          <td className="px-4 py-4 text-indigo-600">{item.level}</td>
                          <td className="px-4 py-4">{item.college}</td>
                          <td className="px-4 py-4 text-right font-black">{item.percentage}%</td>
                          <td className="px-4 py-4 text-right font-black">
                            {item.document ? (
                              <button
                                onClick={() => window.open(URL.createObjectURL(item.document), '_blank')}
                                className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 transition-colors ml-auto group"
                              >
                                <svg className="w-4 h-4 bg-indigo-50 p-0.5 rounded group-hover:bg-indigo-100 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                <span>View</span>
                              </button>
                            ) : (
                              <span className="text-gray-300 italic font-medium text-xs">No doc</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Final Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t gap-4">
          {showCancel && <button type="button" className="text-gray-400 hover:text-gray-800 transition-colors text-sm font-bold uppercase tracking-widest">Cancel changes</button>}
          <div className="w-full flex justify-end">
            {activeTab !== 'past' ? (
              <button
                onClick={handleNextStep}
                disabled={isSubmitting}
                className={`w-full sm:w-auto px-12 py-3.5 bg-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 font-black text-sm uppercase tracking-wider ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Saving...' : 'Save & Next'}
                {!isSubmitting && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
              </button>
            ) : (
              <button
                onClick={handleCompleteProfile}
                disabled={isSubmitting}
                className={`w-full sm:w-auto px-12 py-3.5 bg-green-600 text-white rounded-2xl shadow-xl shadow-green-200 hover:bg-green-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 font-black text-sm uppercase tracking-wider ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Completing...' : 'Complete Profile'}
                {!isSubmitting && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Sub-components (could be moved to separate files) ---

const Card = ({ title, icon, children }) => (
  <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden ring-1 ring-gray-100">
    {(title || icon) && (
      <div className="px-8 py-5 border-b border-gray-50 bg-gray-50/30 flex items-center gap-4">
        {icon && <span className="text-indigo-600 bg-indigo-50 p-2 rounded-xl">{icon}</span>}
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">{title}</h2>
      </div>
    )}
    <div className="p-8">{children}</div>
  </div>
);

const Input = ({ label, className = '', ...props }) => (
  <div className="space-y-2 flex-1">
    <label className="block text-sm font-semibold text-gray-700 ml-1">{label}</label>
    <input
      className={`w-full bg-white border border-gray-100 text-gray-900 rounded-2xl px-5 py-3.5 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all text-sm placeholder-gray-300 shadow-sm ${className}`}
      {...props}
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div className="space-y-2 flex-1">
    <label className="block text-sm font-semibold text-gray-700 ml-1">{label}</label>
    <div className="relative group">
      <select
        className="w-full bg-white border border-gray-100 text-gray-900 rounded-2xl px-5 py-3.5 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all text-sm appearance-none shadow-sm cursor-pointer"
        {...props}
      >
        <option value="">Select {label}</option>
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-indigo-500 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
      </div>
    </div>
  </div>
);

const Toggle = ({ active, onChange }) => (
  <button
    onClick={() => onChange(!active)}
    className={`w-14 h-7 rounded-full transition-all relative ring-4 ring-transparent ${active ? 'bg-indigo-600 ring-indigo-50' : 'bg-gray-200 ring-gray-50'}`}
  >
    <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${active ? 'translate-x-7' : ''}`} />
  </button>
);

const FileUpload = ({ label, onChange, file }) => {
  const fileInputRef = React.useRef(null);

  const handleClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && onChange) {
      onChange(selectedFile);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 ml-1">{label}</label>
      <div
        onClick={handleClick}
        className={`border-2 border-dashed rounded-3xl p-10 text-center transition-all cursor-pointer group bg-gray-50/30 ${file ? 'border-green-300 bg-green-50/10' : 'border-gray-100 hover:border-indigo-300 hover:bg-indigo-50/20'
          }`}
      >
        <div className="flex flex-col items-center">
          <div className={`w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${file ? 'text-green-600' : 'text-gray-400 group-hover:text-indigo-600'}`}>
            {file ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            )}
          </div>
          <span className={`text-sm font-bold tracking-tight ${file ? 'text-green-700' : 'text-gray-600'}`}>
            {file ? file.name : 'Choose file or drag here'}
          </span>
          <span className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">
            {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'PDF, JPG up to 10MB'}
          </span>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,.jpg,.jpeg,.png"
        />
      </div>
    </div>
  );
};

export default StudentProfileForm;
